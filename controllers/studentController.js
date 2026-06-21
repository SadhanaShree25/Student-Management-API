const Student = require("../models/Student");

// CREATE
const createStudent = async (req, res, next) => {

    try {

        const student = await Student.create(req.body);

        res.status(201).json(student);

    } catch(err) {

        next(err);

    }
};

// GET ALL
const getStudents = async (req, res) => {

    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;

    const skip = (page - 1) * limit;

    let query = {};

    if (req.query.name) {
        query.name = req.query.name;
    }

    if (req.query.department) {
        query.department = req.query.department;
    }

    const students = await Student.find(query)
        .skip(skip)
        .limit(limit);

    const total = await Student.countDocuments(query);

    res.json({
        total,
        page,
        limit,
        students
    });

};

// GET BY ID
const getStudentById = async (req, res) => {
    const student = await Student.findById(req.params.id);

    if (!student) {
        return res.status(404).send("Student Not Found");
    }

    res.status(200).json(student);
};

// UPDATE
const updateStudent = async (req, res) => {
    const student = await Student.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    if (!student) {
        return res.status(404).send("Student Not Found");
    }

    res.status(200).json(student);
};

// DELETE
const deleteStudent = async (req, res) => {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
        return res.status(404).send("Student Not Found");
    }

    res.status(200).send("Student Deleted");
};

module.exports = {
    createStudent,
    getStudents,
    getStudentById,
    updateStudent,
    deleteStudent
};