const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");


function addTask() {
    if (inputBox.value.trim() === '') {
        alert("You must write something");
        return;
    }

    let li = document.createElement("li");
    li.innerHTML = inputBox.value;

    let span = document.createElement("span");
    span.innerHTML = "\u00d7";

    li.appendChild(span);
    listContainer.appendChild(li);

    inputBox.value = "";
    saveData();
}

inputBox.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// CLICK HANDLING (CHECK + DELETE)
listContainer.addEventListener("click", function (e) {

    let target = e.target;

    // DELETE TASK
    if (target.tagName === "SPAN") {
        target.parentElement.remove();
        saveData();
    }

    // MARK AS CHECKED
    else if (target.tagName === "LI") {
        target.classList.toggle("checked");
        saveData();
    }

}, false);

// SAVE DATA
function saveData() {
    localStorage.setItem("data", listContainer.innerHTML);
}

// LOAD DATA ON RELOAD
function showTask() {
    listContainer.innerHTML = localStorage.getItem("data") || "";
}

showTask();