const mongoose = require("mongoose");

//it define the structure of a student document
const studentSchema = new mongoose.Schema({
   name:{
    type: String,
    required: true
   },
   department:{
    type: String,
    required: true
   }
});

const Student = mongoose.model(
    "Student",
    studentSchema
);

module.exports = Student;