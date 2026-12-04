const form = document.getElementById("todoForm");
const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const task = input.value.trim();
  if (!task) return;

  const item = document.createElement("li");

  const taskText = document.createElement("span");
  taskText.textContent = task;

  taskText.addEventListener("click", function () {
    item.classList.toggle("done");
  });

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.className = "delete";

  deleteButton.addEventListener("click", function () {
    item.remove();
  });

  item.append(taskText, deleteButton);
  list.appendChild(item);

  input.value = "";
});