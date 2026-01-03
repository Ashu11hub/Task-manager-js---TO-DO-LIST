let input = document.getElementById("taskInput");
let timeInput = document.getElementById("taskTime");
let dateInput = document.getElementById("taskDate");
let colorInput = document.getElementById("taskColor");
let button = document.getElementById("addBtn");
let list = document.getElementById("taskList");

// Load tasks
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
renderTasks();

// Add task
button.onclick = function () {
    if (input.value === "") {
        alert("Please enter a task");
        return;
    }

    let task = {
        text: input.value,
        date: dateInput.value,
        time: timeInput.value,
        color: colorInput.value,
        done: false,
        timerId: null
    };

    tasks.push(task);
    saveTasks();
    setReminder(task);
    renderTasks();

    input.value = "";
    dateInput.value = "";
    timeInput.value = "";
};

// Render tasks
function renderTasks() {
    list.innerHTML = "";

    for (let i = 0; i < tasks.length; i++) {
        let li = document.createElement("li");

        /* LEFT SIDE */
        let left = document.createElement("div");
        left.className = "task-left";

        let circle = document.createElement("div");
        circle.className = tasks[i].done
            ? "circle done"
            : "circle " + tasks[i].color;

        circle.onclick = function () {
            tasks[i].done = !tasks[i].done;

            if (tasks[i].done && tasks[i].timerId) {
                clearTimeout(tasks[i].timerId);
                tasks[i].timerId = null;
            }

            saveTasks();
            renderTasks();
        };

        let span = document.createElement("span");
        span.innerText = tasks[i].text;

        left.appendChild(circle);
        left.appendChild(span);

        /* RIGHT SIDE */
        let right = document.createElement("div");
        right.className = "task-right";

        let time = document.createElement("small");
        if (tasks[i].date || tasks[i].time) {
            time.innerText = `${tasks[i].date} ${tasks[i].time}`;
        }

        let delBtn = document.createElement("button");
        delBtn.innerText = "❌";

        delBtn.onclick = function () {
            if (tasks[i].timerId) {
                clearTimeout(tasks[i].timerId);
            }
            tasks.splice(i, 1);
            saveTasks();
            renderTasks();
        };

        right.appendChild(time);
        right.appendChild(delBtn);

        li.appendChild(left);
        li.appendChild(right);
        list.appendChild(li);
    }
}

// Save
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Reminder
function setReminder(task) {
    if (!task.date || !task.time || task.done) return;

    let reminderTime = new Date(task.date + "T" + task.time).getTime();
    let now = Date.now();
    let diff = reminderTime - now;

    if (diff > 0) {
        task.timerId = setTimeout(function () {
            alert("⏰ Reminder: " + task.text);
            task.timerId = null;
        }, diff);
    }
}
