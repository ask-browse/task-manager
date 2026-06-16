const express = require("express");
const mongoose = require("mongoose");
const Task = require("./models/Task");
const app = express();


app.use(express.json());

// MongoDB connection FIRST
mongoose.connect("mongodb://127.0.0.1:27017/taskdb")
.then(() => {
    console.log("MongoDB Connected ✅");

    // Server start AFTER DB connect
    app.listen(5000, () => {
        console.log("Server running successfully 🚀");
    });
})
.catch(err => console.log(err));

// test route
app.get("/", (req, res) => {
  res.send("Server Running Successfully 🚀");
});
// create task
app.post("/add", async (req, res) => {
  try {
    const newTask = new Task(req.body);
    await newTask.save();
    res.json(newTask);
  } catch (err) {
    res.status(500).json(err);
  }
});

app.get("/tasks", async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (err) {
    res.status(500).json(err);
  }
});
// delete task
app.delete("/delete/:id", async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Task deleted successfully ✅" });
  } catch (err) {
    res.status(500).json(err);
  }
});
// update task
app.put("/update/:id", async (req, res) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true } // updated data return aagum
    );
    res.json(updatedTask);
  } catch (err) {
    res.status(500).json(err);
  }
});