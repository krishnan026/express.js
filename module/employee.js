const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
    name: String,
    age: Number,
    DoB: String,
    address: String,
    email: String,
    salary: Number,
    pf: Number,
    desgination: String,
    company: String,
    workinghours: Number
})
module.exports = mongoose.model("employee", employeeSchema);