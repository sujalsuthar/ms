var mysql=require('mysql');
var con =mysql.createConnection(
    {
        host:"localhost",
        user:"root",
        password:"password",
        database:"usersmanagement"
    }
);
con.connect(function(err)
{
    if(err) throw err;
    console.log("Connected");
    con.query("select * from customers order by order_id;" ,function (err,result )
    {
        if(err) throw err;
        console.log(result);

});
});