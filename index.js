const btn = document.getElementById("addTaskButton");
const taskInput = document.getElementById("taskInput");
const tl = document.getElementById("taskList");

const totalTask = document.getElementById("totalcount");
const pendingTask = document.getElementById("pendingcount");
const completeTask = document.getElementById("completedcount");


function updateCounts() {

    const tasks = tl.querySelectorAll("li");

    const total = tasks.length;

    const completed = tl.querySelectorAll("li.completed").length;

    const pending = total - completed;

    totalTask.innerText = total;
    completeTask.innerText = completed;
    pendingTask.innerText = pending;
}


btn.addEventListener("click", () => {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task.");
        return;
    }

    const li = document.createElement("li");
    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = taskText;

    const btnGroup = document.createElement("div");
    btnGroup.className = "task-buttons";

    


    

    const deleteButton = document.createElement("button");

    deleteButton.innerText = "Delete";
    deleteButton.style.backgroundColor = "red";

    deleteButton.addEventListener("click", () => {

        tl.removeChild(li);

        updateCounts();

    });


    

    const completeButton = document.createElement("button");

    completeButton.innerText = "Complete";
    completeButton.style.backgroundColor = "grey";

    completeButton.addEventListener("click", () => {

        if (completeButton.disabled) {
            return;
        }

        li.style.textDecoration = "line-through";

        li.classList.add("completed");

        completeButton.disabled = true;

        updateCounts();

    });
    btnGroup.appendChild(deleteButton);
    btnGroup.appendChild(completeButton);



    li.appendChild(span);
    li.appendChild(btnGroup);

    tl.appendChild(li);

    taskInput.value = "";

    updateCounts();

});
