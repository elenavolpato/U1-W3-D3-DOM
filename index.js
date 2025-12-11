let i = 0;

const addTask = function () {
  const taskList = document.getElementById("taskList");
  const ul = taskList.querySelector("ul");
  const li = document.createElement("li");
  li.id = `listElement${i}`;
  const inputValue = document.querySelector("input").value;
  const addedElement = `${inputValue} <button type=""button onClick="removeTask(listElement${i})"> Cancella </button> `;
  li.innerHTML = addedElement;
  ul.appendChild(li);
  i++;
};

const removeTask = function (id) {
  const selectedElement = document.getElementById(id);
  selectedElement.remove();
};

const addTaskBtn = document.getElementById("addTaskBtn");
addTaskBtn.onclick = addTask;
