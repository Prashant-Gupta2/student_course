const express = require("express")
const stuentRoutes = require("./students")
const courseRoutes = require("./courses")
const app = express()

app.use("/courses",courseRoutes);
app.use("/students",stuentRoutes)
app.get("/",(req,res)=>{
 res.send("Welcome to student and course page")
})
app.use((req,res)=>{
 res.status(404).send("Page Not Found!");
})
app.listen(4000,()=>{
 console.log("server is running!")
})