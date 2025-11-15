// const tasks=["Apple","orange","banana"];
// const displayTask=()=>{
//     const taskContainer=document.getElementById("task_container");
//     for(let task of tasks){
//      taskContainer.innerHTML+=`<div class="alert alert-light d-flex justify-content-between mb-2" role="alert">
//               <span>Task 1</span>
//               <button class="btn btn-danger btn-sm">Delete</button>
//             </div>`;   
//     }
// }
// Selecting HTML elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const deleteAllBtn = document.getElementById("deleteAllBtn");
const taskList = document.getElementById("taskList");

// Add Task Event
addBtn.addEventListener("click", () => {
    if (taskInput.value.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    // Create li element
    let li = document.createElement("li");
    li.className = "list-group-item";

    // Create task text span
    let span = document.createElement("span");
    span.textContent = taskInput.value;

    // Toggle completed task
    span.addEventListener("click", () => {
        span.classList.toggle("completed");
    });

    // Edit button
    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "btn btn-warning btn-sm mx-2";

    editBtn.addEventListener("click", () => {
        let newText = prompt("Edit your task:", span.textContent);
        if (newText !== null && newText.trim() !== "") {
            span.textContent = newText;
        }
    });

    // Delete button
    let delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "btn btn-danger btn-sm";

    delBtn.addEventListener("click", () => {
        li.remove();
    });

    // Adding elements inside li
    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(delBtn);

    // Adding li to ul
    taskList.appendChild(li);

    // Clear input box
    taskInput.value = "";
});

// Delete All Button
deleteAllBtn.addEventListener("click", () => {
    taskList.innerHTML = "";
});
