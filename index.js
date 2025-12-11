const taskInput = document.querySelector("input");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const removeAllBtn = document.getElementById("removeAllBtn");
const ul = taskList.querySelector("ul");

let taskCounter = 1;

function updateRemoveAllButton() {
  const hasTasks = ul.querySelectorAll("li").length > 0;
  removeAllBtn.style.display = hasTasks ? "block" : "none";
}

addTaskBtn.onclick = function () {
  const inputValue = taskInput.value;

  if (inputValue === "") {
    return alert("Prego inserire una atività");
  } else {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const textValue = document.createElement("p");
    textValue.innerText = " " + inputValue + " ";
    textValue.style.display = "inline-block";
    textValue.style.width = "70%";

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
        removeTaskBtn.style.display = "";
      }
    });

    removeTaskBtn.addEventListener("click", function () {
      li.remove();
      updateRemoveAllButton();
    });

    li.appendChild(checkbox);
    li.appendChild(textValue);
    li.appendChild(removeTaskBtn);
    ul.appendChild(li);

    document.querySelector("input").value = "";

    document.getElementById("removeAllBtn").style.display = "block";
  }
};

removeAllBtn.onclick = function () {
  document.querySelectorAll("li").forEach((li) => li.remove());
  updateRemoveAllButton();
};
