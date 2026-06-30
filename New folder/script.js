const inputTarea = document.getElementById("input-busqueda");
const taskContenedor = document.getElementById("tasks-container");
const leftTasksContainer = document.getElementById("left-tasks-container");

const todasBtn = document.getElementById("todas-btn");
const pendientesBtn = document.getElementById("pendientes-btn");
const completadasBtn = document.getElementById("completadas-btn");
const cleanTasksBtn = document.getElementById("clean-tasks-btn");

const CompletedTasksContainer = document.getElementById(
  "completed-tasks-container",
);
let taskCounterLeft = document.getElementById("task-counter-left");
let taskCounterAll = document.getElementById("task-counter-all");

let array = [];
let idCreator = 1;

function addNewTask() {
  if (inputTarea.value === "") {
  } else {
    array.push({
      id: idCreator++,
      text: inputTarea.value,
      completed: false,
    });
    displayTasks();
    displayLeftTasks();
    displayCompletedTasks();
  }
}

function displayTasks() {
  taskContenedor.innerHTML = "";
  array.forEach((task) => {
    let completedTask = "";

    if (task.completed) {
      completedTask = "bx-check";
    } else {
      completedTask = "bx-circle";
    }
    taskContenedor.innerHTML += `
          <li class="tarea">
            <div>
              <a class="bx checkbox ${completedTask} " onclick="checkTask(${task.id})"></a>
              <p>${task.text}</p>
            </div>

            <a class="bx bx-trash " onclick="removeTask(${task.id})"></a>
          </li>`;
  });

  inputTarea.value = "";
  countTasks();
}

//HEREEEEEEEEEEEEEEEEEEEEEEEEEE!

function displayLeftTasks() {
  leftTasksContainer.innerHTML = "";

  let leftTasks = array.filter((task) => !task.completed);

  leftTasks.forEach((task) => {
    leftTasksContainer.innerHTML += `         
    <li class="tarea">
            <div>
              <a class="bx checkbox bx-circle " onclick="checkTask(${task.id})"></a>
              <p>${task.text}</p>
            </div>

            <a class="bx bx-trash " onclick="removeTask(${task.id})"></a>
          </li>`;
  });
  inputTarea.value = "";
  countTasks();
}

function displayCompletedTasks() {
  CompletedTasksContainer.innerHTML = "";

  let completedTasks = array.filter((task) => task.completed);

  completedTasks.forEach((task) => {
    CompletedTasksContainer.innerHTML += `         
    <li class="tarea">
            <div>
              <a class="bx checkbox bx-check " onclick="checkTask(${task.id})"></a>
              <p>${task.text}</p>
            </div>

            <a class="bx bx-trash " onclick="removeTask(${task.id})"></a>
          </li>`;
  });
  inputTarea.value = "";
  countTasks();
}

//Marcar tarea

function checkTask(id) {
  const task = array.find((task) => task.id === id);
  if (task.completed) {
    task.completed = false;
  } else {
    task.completed = true;
  }

  displayTasks();
  displayLeftTasks();
  displayCompletedTasks();
}

//Tareas totales

function countTasks() {
  let tasksDone = 0;
  let allTasks = 0;
  array.forEach((task) => {
    allTasks++;
    if (task.completed) {
      tasksDone++;
    }
  });

  taskCounterAll.innerHTML = allTasks;
  taskCounterLeft.innerHTML = allTasks - tasksDone;
}

//Eliminar tarea

function removeTask(id) {
  array = array.filter((task) => task.id !== id);
  displayTasks();
  displayLeftTasks();
  displayCompletedTasks();
}

cleanTasksBtn.addEventListener("click", () => {
  array.forEach((task) => {
    array = array.filter((task) => task.completed != true);
  });
  displayTasks();
  displayLeftTasks();
  displayCompletedTasks();
});

//Displayer

function displayElementPendientes() {
  let oldDisplayerBtn = document.querySelector(".displayed-btn");
  let oldDisplayer = document.querySelector(".display-container");

  oldDisplayerBtn.classList.remove("displayed-btn");
  oldDisplayer.classList.remove("display-container");

  leftTasksContainer.classList.add("display-container");
  pendientesBtn.classList.add("displayed-btn");
}

function displayElementTodas() {
  let oldDisplayerBtn = document.querySelector(".displayed-btn");

  let oldDisplayer = document.querySelector(".display-container");

  oldDisplayerBtn.classList.remove("displayed-btn");
  oldDisplayer.classList.remove("display-container");

  taskContenedor.classList.add("display-container");
  todasBtn.classList.add("displayed-btn");
}

function displayElementCompletadas() {
  let oldDisplayerBtn = document.querySelector(".displayed-btn");
  let oldDisplayer = document.querySelector(".display-container");

  oldDisplayerBtn.classList.remove("displayed-btn");
  oldDisplayer.classList.remove("display-container");

  CompletedTasksContainer.classList.add("display-container");
  completadasBtn.classList.add("displayed-btn");
}
