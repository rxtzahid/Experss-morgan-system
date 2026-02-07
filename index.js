const express= require("express");
const morgan = require("morgan");
const app= express();
app.use(morgan("dev"));

 app.listen(3000,(req,res)=>{
    console.log(`Server is running at http://localhost:3000`)
 })
 app.get("/zahid",(req,res)=>{
    res.send("zahid is run way")
    
 })
  app.post("/zahid",(req,res)=>{
    res.status(201).send("create a way")
 })