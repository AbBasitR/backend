// import express from "express"
const express = require('express')
const app = express()
require("dotenv").config();
const port = process.env.PORT;


app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/twitter', (req,res)=>{
    res.send("Hello from Twitter")
})

app.get("/breakfast" , (req,res)=>{
    res.send("breakfast")
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
