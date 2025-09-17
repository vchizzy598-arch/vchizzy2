
const express = require("express");
const app = express();
const port = 3000;

// app.get("/", (req, res)=>{
//     res.send("<h1>Hello World.</h1>");
// });


// middleware
// app.use(express.json());

// Server.js
app.listen(port,()=>{
    console.log(`server runing on port ${3000}`);
}); 


// routes

app.get("/", (req, res)=>{
    res.send("<h1>Hello World.</h1>");
});

// post
app.post("/user", (req, res)=>{
    const userData = req.body;
    res.json(userData);
});

// delete
app.delete("/user/:id", (req, res)=>{
    const userId = req.params.id;
    res.json("User with ID $ {user id} deleted");
});


// put
app.put("/user/:id", (req, res)=>{
    const userId = req.params.id;
    const updateUserData = req.body;
    
    res.json(updateUserData);
});

