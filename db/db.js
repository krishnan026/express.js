const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/employee")
  .then((res)=>{
  console.log("connected to db")    
  })
   .catch((err)=>{
    console.log(err)
})