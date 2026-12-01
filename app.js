
const addTodoBtn = document.getElementById("addTodoBtn");
const inputTag = document.getElementById("todoInput");
const todoListUl = document.getElementById("todoList");
const remaining = document.getElementById("remaining-count");
const clearCompleted = document.getElementById("clearCompletedBtn");
const filterBtns = document.querySelectorAll(".filter-btn");

let todos = [];
let currentFilter = "all";

let todosString = localStorage.getItem("todos");

if (todosString) {
  todos = JSON.parse(todosString);
}

const populateTodos = () => {
  let string = "";

  const filteredTodos = todos.filter((todo) => {
    if (currentFilter === "active") {
      return todo.isCompleted === false;
    } else if (currentFilter === "completed") {
      return todo.isCompleted === true;
    } else {
      return true;
    }
  });

  for (const todo of filteredTodos) {
    string += `
      <li id="${todo.id}" class="todo-item ${todo.isCompleted ? "completed" : ""}">
        <input type="checkbox" class="todo-checkbox" ${todo.isCompleted ? "checked" : ""}>
        <span class="todo-text">${todo.title}</span>
        <button class="delete-btn">×</button>
      </li>`;
  }

  todoListUl.innerHTML = string;

  const todoCheckboxes = document.querySelectorAll(".todo-checkbox");

  todoCheckboxes.forEach((element) => {
    element.addEventListener("change", (e) => {
      if (e.target.checked) {
        element.parentNode.classList.add("completed");
      } else {
        element.parentNode.classList.remove("completed");
      }

      todos = todos.map((todo) => {
        if (todo.id == element.parentNode.id) {
          return { ...todo, isCompleted: e.target.checked };
        } else {
          return todo;
        }
      });

      localStorage.setItem("todos", JSON.stringify(todos));

      remaining.innerHTML = todos.filter((item) => {
        return item.isCompleted === false;
      }).length;

      populateTodos();
    });
  });

  let deleteBtns = document.querySelectorAll(".delete-btn");

  deleteBtns.forEach((element) => {
    element.addEventListener("click", (e) => {
      const confirmation = confirm("Do you want to delete this todo");

      if (confirmation) {
        todos = todos.filter((todo) => {
          return todo.id !== e.target.parentNode.id;
        });

        localStorage.setItem("todos", JSON.stringify(todos));

        populateTodos();
      }
    });
  });

  remaining.innerHTML = todos.filter((item) => {
    return item.isCompleted === false;
  }).length;
};

// Clear Completed
clearCompleted.addEventListener("click", () => {
  todos = todos.filter((todo) => todo.isCompleted === false);

  localStorage.setItem("todos", JSON.stringify(todos));

  populateTodos();
});

// Filter Buttons
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;

    filterBtns.forEach((button) => {
      button.classList.remove("active");
    });

    btn.classList.add("active");

    populateTodos();
  });
});

// Add Todo
addTodoBtn.addEventListener("click", () => {
  const todoText = inputTag.value.trim();

  if (!todoText) return;

  inputTag.value = "";

  let todo = {
    id: "todo-" + Date.now(),
    title: todoText,
    isCompleted: false,
  };

  todos.push(todo);

  localStorage.setItem("todos", JSON.stringify(todos));

  populateTodos();
});

populateTodos();
