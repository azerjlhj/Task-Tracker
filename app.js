const input = document.querySelector("input")
const addButton = document.querySelector("#addButton");
const ul = document.querySelector("ul");

const incompletedTasks = [];
const completedTasks = [];

addButton.addEventListener('click', () => {
    if ((input.value).trim() !== "") {
        incompletedTasks.push(input.value);
        console.log(incompletedTasks);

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
        deleteButton.innerHTML = "<i class='fa-solid fa-trash-can'></i>";
        newLI.append(deleteButton);
        
    }

    const lis = document.querySelectorAll('li');
    for (let li of lis) {
        const checkbox = li.children[0];
        const label = li.children[1];
        checkbox.addEventListener('change', (event) => {
            if (event.target.checked) {
                label.style.textDecoration = "line-through";
                console.log(`${label.textContent} is checked!`);
                let selectedIndex = incompletedTasks.indexOf(label.textContent);
                incompletedTasks.splice(selectedIndex, 1);
                completedTasks.push(label.textContent);
                console.log(incompletedTasks);
                console.log(completedTasks);
            } else {
                label.style.textDecoration = "none";
                console.log(`${label.textContent} is unchecked!`);
                let selectedIndex = completedTasks.indexOf(label.textContent);
                completedTasks.splice(selectedIndex, 1);
                incompletedTasks.push(label.textContent);
                console.log(incompletedTasks);
                console.log(completedTasks);
            }
        });

        const deleteButton = li.children[2];
        deleteButton.addEventListener('click', () => {
            li.parentElement.removeChild(li);
        });
    }
});

