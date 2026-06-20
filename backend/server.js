import express from "express";
const app = express();

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
app.get("/api/tasks", (req, res) => {
  res.status(200).send("You have a task!!");
});

app.post("/api/tasks", (req, res) => {
  res.status(200).json({
    message: "New Task Created!",
  });
});

app.put("/api/tasks", (req, res) => {
  res.status(200).json({
    message: "Task Updated!",
  });
});
