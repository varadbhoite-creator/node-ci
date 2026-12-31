const express = require('express')

const app = express()

app.get("/",(req,res)=>{
    res.send("home api health api")
})

app.get("/home-api",(req,res)=>{
    res.send("home api for students")
})

app.get("/health",(req,res)=>{
    res.send("server api")
})
app.listen(3000,"0.0.0.0",()=>{
    console.log("server started")
})
