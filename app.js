const express = require("express");
const app = express();

app.use(express.json());
let students = [];


app.post("/students", async (req, res) => {
    const student = await Student.create(req.body);
    res.status(201).json(student);

});


app.get("/students", (req, res) =>{
    res.json(students);
});


app.get("/students/:id", (req, res) =>{
   const student = students.find(s => s.id == req.params.id);
   if(!student){
    return res.status(404).send("Student NNot found");
   }
   res.json(student);
});


app.put("/students/:id", (req, res) =>{
    const student = students.find(s => s.id == req.params.id);
    if(!student){
        return res.status(404).send("Student not found");
    }
    student.name= req.body.name;
    res.status(200).send("Student updated");
    res.send("student updated");
});


app.delete("/students/:id", (req, res) =>{
     const student = students.find(s => s.id != req.params.id);
    if(!student){
        return res.status(404).send("student not found");
    }
    students= students.filter(s => s.id != req.params.id);
    res.status(200).send("Student deleted");
});
app.listen(3000, () =>{
    console.log("server is running");
});