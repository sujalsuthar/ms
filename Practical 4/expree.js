/*const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
const port = 8000;
app.get('/hello', (req, res) => { res.send('Hello World, from express'); });
app.listen(port, () => console.log(`Hello world app listening on port ${port}!`))
*/
const express = require('express');
const app = express();
const port = 8000;

const cors = require('cors');
app.use(express.json());
app.use(cors());
// In-memory storage for posts
let posts = [
  { id: 1, userId: 'u101', title: 'First Post', body: 'This is the first post' },
  { id: 2, userId: 'u102', title: 'Second Post', body: 'This is the second post' }
];

// GET all posts
app.get('/posts', (req, res) => {
  res.json(posts);
});

// POST a new post
app.post('/posts', (req, res) => {
  const { userId, title, body } = req.body;

  if (!userId || !title || !body) {
    return res.status(400).json({ message: 'All fields are required: userId, title, body' });
  }

  const newPost = {
    id: posts.length ? posts[posts.length - 1].id + 1 : 1, // Auto-increment id
    userId,
    title,
    body
  };

  posts.push(newPost);
  res.status(201).json(newPost);
});

// Server listen
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
