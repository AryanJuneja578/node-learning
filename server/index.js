// const http = require("http")
const express = require("express")
const app = express();

app.get("/",(req,res)=>{
    return res.send("Hello from Home Page");
})
app.get("/about",(req,res)=>{
    return res.send("Hello from About Page " + " Hey " + req.query.name + " age : " + req.query.age);
})


const myserver = http.createServer(app);

myserver.listen(5000,()=>console.log("Server Started"));
