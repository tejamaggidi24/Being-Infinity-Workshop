const express = require('express');
const app = express();

const port = process.env.PORT || 5000;
app.use(express.static("Frontend"));
app.use(express.json())

var users = [
    {
        "id" : 1,
        "name" : "Jane Peter",
        "Gender" : "Female",
        "image" : "Jane.png"
    }
    ,
     {
        "id" : 2,
        "name" : "John Doe",
        "Gender" : "Male",
        "image" : "John.png"
    }
]

var nextId = 3;

function findIndex(id) {
    for(var i=0;  i<users.length; i++){
        if(users[i].id === id)
        {
            return i;
        }
        return -1;
    }
}

app.get("/api/users", function(req,res){
    return res.status(200).json(users);
})
app.get("/api/users/:id", function(req,res){
    var id = Number(req.params.id);
    var index = findIndex(id);
    if(index === -1)
        return res.status(404).json({
    "message":"User not found with id:" +id
});
return res.json(users[index]);
})
app.post("/api/users",function(req,res){
    if(!req.body.name || !req.body.gender){
        return res.status(400).json({
            "message":"Name and gender are mandatory to create a new user"
        });
    }
    var newUser = {
        "id" : nextId++ ,
        "name" : req.body.name,
        "gender" : req.body.gender,
        "image" : req.body.image,
}
users.push(newUser);
return res.status(201).json({
    "message" : "new user is created",
    "CreatedUser" : newUser
});

})

app.patch("/api/users/:id",function(req,res) {
    var id = Number(req.params.id);
    var index = findIndex(id);
    if(index === -1)
        return res.status(404).json({
    "message":"User not found with id:" +id
    });

    if(req.body.name){
    users[index].name = req.body.name;
    }
    if(req.body.gender){
        users[index].gender = req.body.gender;

    }
    if(req.body.image) {
        users[index].image = req.body.image;
    }
    return res.status(200).json({"message":"User updated successfully with id:"+id,details:users[index]});


});





app.listen(port, function(){
    console.log("My Server is running on: http://localhost:" +port)
})