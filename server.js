const express = require('express');

const app = express();
// const port = 3000;
const port = process.env.PORT || 5000;


app.use(express.json());
app.use(express.static("frontend"));
// app.get('/',(req,res)=>{
//     res.send("<h1>Hello welcome</h1>");
// })

let users =[
    {
        id:1,
        name: 'John Doe',
        gender:'Male',
        image: 'john.png'
    },
    {
        id:2,
        name: 'Jane Doe',
        gender:'Female',
        image: 'jane.png'
    }
]
let nextId = 3;

function findIndex(id)
{
    for(let i=0;i<users.length;i++)
    {
        if(users[i].id===id)
        {
            return i;
        }
    }
    return -1;
}

app.get("/api/users/randomuser",(req,res)=>{

    let l = users.length;

    if(l===0)
    {
        res.status(404).json({message:"users not found"});
    }

    let randIndex = Math.floor(Math.random()*l);
    res.status(200).json(users[randIndex]);
})


app.get("/api/users",(req,res)=>{
    return res.status(200).json(users);
})

app.get("/api/users/:id",(req,res)=>{
    let id = Number(req.params.id);

    let index = findIndex(id);

    if(index!=-1)
    {
        return res.json(users[index]);

    }
    else
    {
        // res.status(404).send("<h1>User not found</h1>");
        return res.status(404).json({message:"user not found with id "+id});
    }
})

app.post("/api/users",(req,res)=>{
    if(!req.body.name || !req.body.gender)
    {
        return res.status(400).json({message:"name and gender are mandatory to make user"});
    }
    else
    {
        let newUser = {
            id:nextId++,
            name: req.body.name,
            gender:req.body.gender,
            image : req.body.image
        }
        users.push(newUser);

        return res.status(201).json({message:"new user has been created",createdUser: newUser});
    }

})

app.patch("/api/users/:id",(req,res)=>{
    let id = Number(req.params.id);

    let index = findIndex(id);

    if(index!=-1)
    {
        
        // if(!req.body.name || !req.body.gender)
        // {
        //     return res.json({message:"fill up the required fields to update"});
        // }
        // else
        // {
        //     users[index].name=req.body.name;
        //     users[index].gender= req.body.gender;
        //     return res.status(200).json(users[index]);
        // } 
        if(req.body.name)
        {
            users[index].name=req.body.name;
        }
        if(req.body.gender)
        {
            users[index].gender=req.body.gender;
        }
        if(req.body.image)
        {
            users[index].image=req.body.image;
        }
        return res.status(200).json({message:"user updated successfully with id "+id,details:users[index]});
    }
    else
    {
        return res.status(404).json({message:"user not found"});
    }
})

app.delete("/api/users/:id",(req,res)=>{
    let id = Number(req.params.id);

    let index = findIndex(id);

    if(index!=-1)
    {
        users.splice(index,1);

        res.status(200).json({message:"user deleted with id "+id});

    }
    else
    {
        res.status(404).json({message:"user not found with id "+id});
    }
})



app.listen(port,()=>{
    console.log(`server running on ${port}, follow link: http://localhost:${port}`);
})