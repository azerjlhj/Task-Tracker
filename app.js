const input = document.querySelector("input")
const addButton = document.querySelector("#addButton");
const ul = document.querySelector("ul");

const incompletedTasks = [];
const completedTasks = [];
const totalTasks = [...incompletedTasks, ...completedTasks];

addButton.addEventListener('click', () => {
    addNewTask();
});

function addNewTask() {
    if ((input.value).trim() !== "") {
        incompletedTasks.push(input.value);

        const newLI = document.createElement('li');
        ul.appendChild(newLI);

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        newLI.append(checkbox);

        const label = document.createElement('label');
        label.innerText = input.value;
        newLI.append(label);

        const deleteButton = document.createElement('button');
        deleteButton.innerHTML = "<i class='fa-solid fa-trash-can'></i>";
        newLI.append(deleteButton);

        input.value = "";

        checkbox.addEventListener('change', () => {
            if (checkbox.checked) {
                label.style.textDecoration = "line-through";
                incompletedTasks.splice(incompletedTasks.indexOf(label.textContent), 1);
                if (!completedTasks.includes(label.textContent)) {
                    completedTasks.push(label.textContent);
                }
                ul.appendChild(newLI);
            } else {
                label.style.textDecoration = "none";
                completedTasks.splice(completedTasks.indexOf(label.textContent), 1);
                if (!incompletedTasks.includes(label.textContent)) {
                    incompletedTasks.push(label.textContent);
                }
            }
            console.log("Incomplete Tasks:", incompletedTasks);
            console.log("Completed Tasks:", completedTasks);
        });

        deleteButton.addEventListener('click', () => {
            newLI.remove();
            // also clean up arrays
            incompletedTasks.splice(incompletedTasks.indexOf(label.textContent), 1);
            completedTasks.splice(completedTasks.indexOf(label.textContent), 1);
        });
    } else {
        alert('The text input field is empty. Please type the task to do!');
    }
}


