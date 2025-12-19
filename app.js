let todoBtn = document.getElementById("addTodoBtn");
let input = document.getElementById("todoInput");
let todoUL = document.getElementById("todoList");
let remainingItems = document.getElementById("remaining-item");
let clearCompleted=document.getElementById("clearCompletedBtn");
let activeTask=document.getElementById("activeBtn")
let completedTask=document.getElementById("completeBtn");
let allTask=document.getElementById("allBtn");

let todos = [];
let todosString = localStorage.getItem("todos");
if (todosString) {
  todos = JSON.parse(todosString);
  remainingItems.innerHTML=todos.filter((item)=>{return item.isCompleted!=true}).length
}

const showTodoList = () => {
  let todoString = "";

  for (let todo of todos) {
    todoString += `
      <li id="${todo.id}" class="todo-item ${todo.isCompleted ? "completed" : ""}">
        <input type="checkbox" class="todo-checkbox" ${todo.isCompleted ? "checked" : ""}/>
        <span class="todo-text">${todo.title}</span>
        <button class="delete-btn">×</button>
      </li>`;
  }remainingItems.innerHTML=todos.filter((item)=>{return item.isCompleted!=true}).length

  todoUL.innerHTML = todoString;

  attachCheckboxEvents();
  attachDeleteEvents();
};
//-----CLEARE COMPLETED TASK------
clearCompleted.addEventListener("click",()=>{
  todos=todos.filter((todo)=>todo.isCompleted==false)
  console.log(todos)
  showTodoList();
  localStorage.setItem("todos", JSON.stringify(todos));


})

// -----------ACTIVE--------------
let activeTodos=[];
let showActiveTodoList=()=>{
   let todoString = "";

  for (let todo of activeTodos) {
    todoString += `
      <li id="${todo.id}" class="todo-item ${todo.isCompleted ? "completed" : ""}">
        <input type="checkbox" class="todo-checkbox" disabled/>
        <span class="todo-text">${todo.title}</span>
       
      </li>`;
  }

  todoUL.innerHTML = todoString;

}
activeTask.addEventListener("click",(e)=>{
  
  activeTask.classList.add("active");
completedTask.classList.remove("active");
  allTask.classList.remove("active");
  
activeTodos=todos.filter((todo)=>todo.isCompleted==false)
 remainingItems.innerHTML=activeTodos.length+" remaining"
 showActiveTodoList();
})


//----COMPLETED-----------
let completedTodos=[];
let showCompletedTodoList=()=>{
   let todoString = "";

  for (let todo of completedTodos) {
    todoString += `
      <li id="${todo.id}" class="todo-item ${todo.isCompleted ? "completed" : ""}">
        <input type="checkbox" class="todo-checkbox"  disabled checked/>
        <span class="todo-text">${todo.title}</span>
       
      </li>`;
  }

  todoUL.innerHTML = todoString;

}
completedTask.addEventListener("click",(e)=>{
  completedTask.classList.add("active");
  allTask.classList.remove("active");
  activeTask.classList.remove("active");
completedTodos=todos.filter((todo)=>todo.isCompleted==true)
remainingItems.innerHTML=completedTodos.length+" completed"
 showCompletedTodoList();
})


//-----ALL--------

allTask.addEventListener("click",(e)=>{
  allTask.classList.add("active");
  completedTask.classList.remove("active");
  
  activeTask.classList.remove("active");
showTodoList();
})
/* ---------- ADD TODO ---------- */
todoBtn.addEventListener("click", () => {
  let inputText = input.value.trim();
  input.value = "";

  if (inputText === "") {
    alert("Please enter some tasks!!");
    return;
  }

  todos.push({
    id:todos.length,
    title: inputText,
    isCompleted: false
  });

  localStorage.setItem("todos", JSON.stringify(todos));
  showTodoList();
});

/* ---------- CHECKBOX ---------- */
function attachCheckboxEvents() {
  let checkBox = document.querySelectorAll(".todo-checkbox");

  checkBox.forEach((element) => {
    element.addEventListener("click", (e) => {
      let id = element.parentNode.getAttribute("id");
      let checked = e.target.checked;     
      element.parentNode.classList.toggle("completed", checked);
       todos[id].isCompleted = checked;
       remainingItems.innerHTML=todos.filter((item)=>{return item.isCompleted!=true}).length
      localStorage.setItem("todos", JSON.stringify(todos));
      
    });
  });
}

/* ---------- DELETE ---------- */
function attachDeleteEvents() {
  let cancelBtn = document.querySelectorAll(".delete-btn");

  cancelBtn.forEach((element) => {
    element.addEventListener("click", () => {
      if (!confirm("Are you sure want to delete?")) return;

      let id = Number(element.parentNode.getAttribute("id"));

      todos.splice(id, 1);
      todos.forEach((todo, index) => {
  todo.id = index;
});

      localStorage.setItem("todos", JSON.stringify(todos));

      showTodoList();
    });
  });
}


showTodoList();
