const express = require('express')
const fs = require('fs')
const path = require('path')

const app = express()

// this line is required to parse the request body
app.use(express.json())

// serve frontend from public folder
app.use(express.static(path.join(__dirname, 'public')))

/* Create - POST method */
app.post('/user/add', (req, res) => {
    const existUsers = getUserData()
    const userData = req.body

    //check if the userData fields are missing
    if (userData.fullname == null || userData.age == null || userData.username == null || userData.password == null) {
        return res.status(401).send({error: true, msg: 'User data missing'})
    }
    
    //check if the username exist already
    const findExist = existUsers.find(user => user.username === userData.username)
    if (findExist) {
        return res.status(409).send({error: true, msg: 'username already exist'})
    }

    //append the user data
    existUsers.push(userData)

    //save the new user data
    saveUserData(existUsers)
    res.send({success: true, msg: 'User data added successfully'})
})

/* Read - GET method */
app.get('/user/list', (req, res) => {
    const users = getUserData()
    res.send(users)
})

/* Update - Patch method */
app.patch('/user/update/:username', (req, res) => {
    const username = req.params.username
    const userData = req.body
    const existUsers = getUserData()

    const findExist = existUsers.find(user => user.username === username)
    if (!findExist) {
        return res.status(409).send({error: true, msg: 'username not exist'})
    }

    const updateUser = existUsers.filter(user => user.username !== username)
    updateUser.push(userData)

    saveUserData(updateUser)
    res.send({success: true, msg: 'User data updated successfully'})
})

/* Delete - Delete method */
app.delete('/user/delete/:username', (req, res) => {
    const username = req.params.username
    const existUsers = getUserData()

    const filterUser = existUsers.filter(user => user.username !== username)

    if (existUsers.length === filterUser.length) {
        return res.status(409).send({error: true, msg: 'username does not exist'})
    }

    saveUserData(filterUser)
    res.send({success: true, msg: 'User removed successfully'})
})

/* util functions */
const saveUserData = (data) => {
    const stringifyData = JSON.stringify(data, null, 2)
    fs.writeFileSync('users.json', stringifyData)
}

const getUserData = () => {
    const jsonData = fs.readFileSync('users.json')
    return JSON.parse(jsonData)    
}
/* util functions ends */

// configure the server port
app.listen(3000, () => {
    console.log('Server runs on http://localhost:3000')
})
