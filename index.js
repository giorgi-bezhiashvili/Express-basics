const express = require('express')
const app = express()

const user = {
    name: 'John Doe',
    age: 30,
    email: 'johnathandoeshvili',
    id: 1,
}
const projects = [
    {
        name: 'Project 1'
    },
    {
        name: 'Project 2'
    }
]
app.get("/user",(req,res)=>{
    res.status(200).send(user)
})
app.get("/projects",(req,res)=>{
    res.status(200).send(projects)
})

app.post("/user",(req,res)=>{
    user.push(req.body)
    res.status(201).send(user)
})

app.put("/user/:id",(req,res)=>{
    const id = req.params.id
    user[id] = req.body
    res.status(200).send(user)
})

app.delete("/user/:id",(req,res)=>{
    const id = req.params.id
    user.splice(id,1)
    res.status(200).send(user)
})

app.listen(3000,()=>{
    console.log("Server is running on port 3000")
})