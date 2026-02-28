const express = require('express')

const app=express();

//body parsing middleware
app.use(express.json());

let todos=[
    {id:1, task: "learn nodemon.js", completed:false},
    {id:2, task: "Build a CRUD API", completed:false}
]

app.get('/todos',(req,res)=>{
    res.status(200).json(todos); // send array as JSON
})

    //POST create todo (WITH VALIDATION)
    const createTodo = (req, res) => {
  const { task } = req.body;

  if (!task) {
    return res.status(400).json({ error: "Task field is required" });
  }

  const newTodo = {
    id: todos.length + 1,
    task,
    completed: false
  };

  todos.push(newTodo);
  res.status(201).json(newTodo);
};

// Connect POST route
// POST route
app.post("/todos", createTodo);

// GET active todos — must be above /todos/:id
app.get("/todos/active", (req, res) => {
  const activeTodos = todos.filter(t => !t.completed);
  res.status(200).json(activeTodos);
});

// GET single todo by ID
app.get("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const todo = todos.find(t => t.id === id);

  if (!todo) {
    return res.status(404).json({ message: "Todo not found" });
  }

  res.status(200).json(todo);
});

app.patch("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const todo = todos.find(t => t.id === id);

  if (!todo) {
    return res.status(404).json({ message: "Todo not found" });
  }

  if (req.body.task !== undefined) todo.task = req.body.task;
  if (req.body.completed !== undefined) todo.completed = req.body.completed;

  res.status(200).json(todo);
});
app.delete("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = todos.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Todo not found" });
  }

  todos.splice(index, 1);
  res.status(200).json({ message: "Todo deleted successfully" });
});
app.get("/todos/active", (req, res) => {
  const activeTodos = todos.filter(t => !t.completed);
  res.status(200).json(activeTodos);
});
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
    
