//Import
import express from "express";
import tasksRoute from "./src/routes/tasksRoute.js";

//Initialize server
const app = express();
const PORT = 3000;

//Middleware
app.use("api/tasks", tasksRoute);
//Run server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
