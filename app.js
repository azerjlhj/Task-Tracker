input = document.querySelector("input")
addButton = document.querySelector("#addButton");

const listOfTasks = [];

addButton.addEventListener('click', () => {
    listOfTasks.push(input.value);
    input.value = "";
});