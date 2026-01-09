const task = document.getElementById("task");
const addTaskBtn = document.getElementById("add-task-btn");
const taskContainer = document.getElementById("tasks-container");
const counter = document.getElementById("counter");

let total = 0;
let completed = 0;

function updateCounter(){
  counter.textContent = `${total} tasks | ${completed} completed`;
}

addTaskBtn.addEventListener("click", addTask);
task.addEventListener("keypress", e=>{
  if(e.key === "Enter") addTask();
});

function addTask(){
  if(task.value.trim()==="") return;

  total++;
  updateCounter();

  const todo = document.createElement("div");
  todo.classList.add("todo-container");

  const text = document.createElement("p");
  text.textContent = task.value;

  const actions = document.createElement("div");
  actions.classList.add("actions");

  const completeBtn = document.createElement("button");
  completeBtn.textContent = "✔";
  completeBtn.classList.add("complete-btn");

  const editBtn = document.createElement("button");
  editBtn.textContent = "✎";
  editBtn.classList.add("edit-btn");

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "✖";
  deleteBtn.classList.add("delete-btn");

  actions.append(completeBtn, editBtn, deleteBtn);
  todo.append(text, actions);
  taskContainer.append(todo);

  completeBtn.onclick = ()=>{
    if(!todo.classList.contains("completed")){
      todo.classList.add("completed");
      completed++;
    } else {
      todo.classList.remove("completed");
      completed--;
    }
    updateCounter();
  };

  editBtn.onclick = ()=>{
    const newText = prompt("Edit your task:", text.textContent);
    if(newText) text.textContent = newText;
  };

  deleteBtn.onclick = ()=>{
    if(todo.classList.contains("completed")) completed--;
    total--;
    todo.remove();
    updateCounter();
  };

  task.value="";
}
