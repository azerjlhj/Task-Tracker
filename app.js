const input = document.querySelector("input")
const addButton = document.querySelector("#addButton");
const ul = document.querySelector("ul");

// const listOfTasks = [];

addButton.addEventListener('click', () => {
    if ((input.value).trim() !== "") {
        // listOfTasks.push(input.value);
        const newLI = document.createElement('li');
        ul.appendChild(newLI);
        newLI.innerText = input.value;
        const deleteButton = document.createElement('button');
        deleteButton.innerText = "Delete";
        newLI.append(deleteButton);
        input.value = "";
    }

    const lis = document.querySelectorAll('li');
    for (let li of lis) {
        const deleteButton = li.children[0];
        deleteButton.addEventListener('click', () => {
            li.parentElement.removeChild(li);
        });
    }
});

