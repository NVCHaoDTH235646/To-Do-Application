export const getTasks = (req, res) => {
  res.status(200).send("You have a task!!");
};

export const createTasks = (req, res) => {
  res.status(200).json({
    message: "New Task Created!",
  });
};

export const updateTasks = (req, res) => {
  res.status(200).json({
    message: "Task Updated!",
  });
};

export const deleteTasks = (req, res) => {
  res.status(200).json({
    message: "Task Deleted!",
  });
};
