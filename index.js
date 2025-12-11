let i = 1;

const addTaskBtn = document.getElementById("addTaskBtn");
addTaskBtn.onclick = function () {
  const inputValue = document.querySelector("input").value;

  if (inputValue === "") {
    return alert("Please insert text");
  } else {
    const taskList = document.getElementById("taskList");

    const ul = taskList.querySelector("ul");

    const li = document.createElement("li");
    li.id = `listElement-${i}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.name = `task-${i}`;

    const textValue = document.createTextNode(" " + inputValue + " ");

    const removeTaskBtn = document.createElement("button");
    removeTaskBtn.innerText = "Cancella";

    checkbox.addEventListener("change", function () {
      if (this.checked) {
        li.style.textDecoration = "line-through";
        li.style.opacity = "0.6";
        removeTaskBtn.style.display = "none";
      } else {
        li.style.textDecoration = "none";
        li.style.opacity = "1";
        removeTaskBtn.style.display = "block";
      }
    });

    removeTaskBtn.addEventListener("click", function () {
      li.remove();
    });

    li.appendChild(checkbox);
    li.appendChild(textValue);
    li.appendChild(removeTaskBtn);
    ul.appendChild(li);

    //document.querySelector("input").value = "";

    document.getElementById("removeAllBtn").style.display = "block";
  }
};
