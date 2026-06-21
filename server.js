const express = require("express");
const mongoose = require("mongoose");
const errorHandler = require("./middleware/errorHandler");
const studentRoutes = require("./routes/studentRoutes");
const authRoutes = require("./routes/authRoutes");
const protect = require("./middleware/authMiddleware");
const swaggerDocument = require("./swagger.json");
const app = express();
require("dotenv").config();
app.use(express.json());
app.use(studentRoutes);
app.use(authRoutes);
app.use(errorHandler);
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log(err);
});


app.get("/profile", protect, (req, res) => {

    res.json({
        message: "Welcome User",
        user: req.user
    });

});
const swaggerUi =
    require("swagger-ui-express");

app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerDocument)
);
app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});