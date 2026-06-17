// Array that stores all tasks
let tasks = [];

/*
Load saved tasks from localStorage
when page opens
*/
const savedTasks = localStorage.getItem("tasks");

if(savedTasks){

    tasks = JSON.parse(savedTasks);

    displayTasks();
}

/*
Add new task
*/
function addTask(){

    const taskInput = document.getElementById("taskInput");

    const taskText = taskInput.value.trim();

    if(taskText === ""){

        alert("Please enter a task!");

        return;
    }

    const task = {
        text: taskText,
        completed: false
    };

    tasks.push(task);

    saveTasks();

    displayTasks();

    taskInput.value = "";
}

/*
Show tasks on screen
*/
function displayTasks(){

    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach((task,index)=>{

        const li = document.createElement("li");

        if(task.completed){
            li.classList.add("completed");
        }

        li.innerHTML = `
            <span>${task.text}</span>

            <div class="actions">

                <span
                    class="icon"
                    onclick="toggleTask(${index})">
                    ✅
                </span>

                <span
                    class="icon"
                    onclick="deleteTask(${index})">
                    🗑️
                </span>

            </div>
        `;

        taskList.appendChild(li);

    });

}

/*
Mark task complete
*/
function toggleTask(index){

    tasks[index].completed =
    !tasks[index].completed;

    saveTasks();

    displayTasks();
}

/*
Delete task
*/
function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();

    displayTasks();
}

/*
Save tasks in browser
*/
function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}