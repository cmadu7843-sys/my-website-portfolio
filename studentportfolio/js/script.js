// =========================
// Academic Planner
// =========================

function addTask() {

    let taskInput = document.getElementById("taskInput");

    if (!taskInput) return;

    let taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task.");
        return;
    }

    let taskList = document.getElementById("taskList");

    let li = document.createElement("li");

    let span = document.createElement("span");
    span.textContent = taskText;

    let buttonDiv = document.createElement("div");
    buttonDiv.className = "task-buttons";

    let completeBtn = document.createElement("button");
    completeBtn.innerHTML = "✓";

    completeBtn.onclick = function () {
        span.classList.toggle("completed");
    };

    let deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "Delete";

    deleteBtn.onclick = function () {
        li.remove();
    };

    buttonDiv.appendChild(completeBtn);
    buttonDiv.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(buttonDiv);

    taskList.appendChild(li);

    taskInput.value = "";
}

// =========================
// Contact Form Validation
// =========================

function validateForm() {

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || phone === "" || message === "") {
        alert("Please fill in all fields.");
        return false;
    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!email.match(emailPattern)) {
        alert("Please enter a valid email address.");
        return false;
    }

    let phonePattern = /^[0-9]+$/;

    if (!phone.match(phonePattern)) {
        alert("Phone number should contain only digits.");
        return false;
    }

    alert("Message sent successfully!");

    return true;
}