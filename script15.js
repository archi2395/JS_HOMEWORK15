const form = document.querySelector(".js--form");
const input = document.querySelector(".js--form__input");
const list = document.querySelector(".js--todos-wrapper");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

renderTodos();

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const text = input.value.trim();

    if (text === "") {
        return;
    }

    const todo = {
        text: text,
        done: false
    };

    todos.push(todo);

    saveTodos();
    renderTodos();

    input.value = "";
});

function renderTodos() {
    list.innerHTML = "";

    todos.forEach(function (todo, index) {
        const li = document.createElement("li");
        li.classList.add("todo-item");

        if (todo.done) {
            li.classList.add("todo-item--checked");
        }

        li.innerHTML = `
            <input type="checkbox" ${todo.done ? "checked" : ""}>
            <span class="todo-item__description">${todo.text}</span>
            <button class="todo-item__delete">Видалити</button>
        `;

        const checkbox = li.querySelector("input");
        const deleteButton = li.querySelector(".todo-item__delete");

        checkbox.addEventListener("change", function () {
            todos[index].done = checkbox.checked;

            saveTodos();
            renderTodos();
        });

        deleteButton.addEventListener("click", function () {
            todos.splice(index, 1);

            saveTodos();
            renderTodos();
        });

        list.appendChild(li);
    });
}

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}