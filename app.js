const input = document.querySelector("input")
const addButton = document.querySelector("#addButton");
const ul = document.querySelector("ul");

// const listOfTasks = [];

addButton.addEventListener('click', () => {
    if ((input.value).trim() !== "") {
        // listOfTasks.push(input.value);
        const newLI = document.createElement('li');
        ul.appendChild(newLI);

        const checkbox = document.createElement('input');
        checkbox.setAttribute('type', 'checkbox');
        newLI.append(checkbox);

        const label = document.createElement('label');
        newLI.append(label);
        label.innerText = input.value;
        input.value = "";

        const deleteButton = document.createElement('button');
        deleteButton.innerText = "Delete";
        newLI.append(deleteButton);
        
    }

    const lis = document.querySelectorAll('li');
    for (let li of lis) {
        const checkbox = li.children[0];
        const label = li.children[1];
        checkbox.addEventListener('change', () => {
            if (event.target.checked) {
                label.style.textDecoration = "line-through";
            } else {
                label.style.textDecoration = "none";
            }
        });

        const deleteButton = li.children[2];
        deleteButton.addEventListener('click', () => {
            li.parentElement.removeChild(li);
        });
    }
});

