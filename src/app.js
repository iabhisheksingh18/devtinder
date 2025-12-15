const express = require("express");

const app = express();

app.use("/",(req,res)=>{
  res.send("Hello  Abhishek!");
});


app.use("/test",(req,res)=>{
  res.send("Hello World");
});

app.use("/hello",(req,res)=>{
  res.send("Hello john");
});

console.log("App file started");

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
