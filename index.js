const express = require("express");
const db = require("./db/db");
const Employee = require("./module/employee");
const employee = require("./module/employee");
const app = express();
app.use(express.json());


app.post("/", (req, res) => {
    const emp = new Employee(req.body);
    const saved = emp.save();
    if (saved) {
        return res.status(200).send({ message: "data saved" })
    }
    else {
        return res.status(200).send({ message: "error" })
    }
});

app.put("/", async (req, res) => {

    const user = req.body;
    if (user.length > 1) {
        let upd
        for (let emp of user) {
            upd = await Employee.findByIdAndUpdate({ _id: Object(emp._id) }, { name: emp.name, age: emp.age, DoB: emp.DoB, address: emp.address, email: emp.email, salary: emp.salary, pf: emp.pf, desgination: emp.desgination, company: emp.company, workinghours: emp.workinghours }, { new: true });
        }
        if (upd) {
            res.status(200).send({ message: "data updated" })
        }
        else {
            res.status(400).send({ message: "error" })
        }
    }
    else {
        const updated = await Employee.findByIdAndUpdate({ _id: Object(req.body._id) }, { name: req.body.name, age: req.body.age, DoB: req.body.DoB, address: req.body.address, email: req.body.email, salary: req.body.salary, pf: req.body.pf, desgination: req.body.desgination, company: req.body.company, workinghours: req.body.workinghours }, { new: true });
        if (updated) {
            res.status(200).send({ message: "data updated" })
        }
        else {
            res.status(400).send({ message: "error" })
        }
    }

})

app.delete("/", async (req, res) => {
    const user = req.body;

    if (user) {
        const del = await Employee.deleteOne({ _id: Object(user.id) });
        if (del) {
            res.status(200).send({ message: "data deleted" })
        }
        else {
            res.status(400).send({ message: "error" })
        }

    }
    else{
        res.status(400).send({ message: "error" })
    }
})

app.get("/", async (req, res) => {

    const employee = await Employee.find();
 
    if(employee){
       return res.status(200).send({message:"data fetched", data:employee})
    }           
    else{
      return   res.status(200).send({message:"error"})
    }   
 })

 app.get ("/:id", async (req, res) => {

    const id = req.params.id;
    const employee = await Employee.findById(id);   
    if(employee){
       return res.status(200).send({message:"data fetched", data:employee})
    }       
    else{
      return   res.status(200).send({message:"error"})
    }
 })

   

app.listen(3000, () => {
    console.log("server is running at port 3000")
});
