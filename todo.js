const todoTasks = ['Первая задача'];

function addTask(task) {
    todoTasks.push(task);
    console.log(`Задача "${task}" добавлена`);
    return todoTasks;
}

function removeTask(index) {
    if (index >= 0 && index < todoTasks.length) {
        const removed = todoTasks.splice(index, 1);
        console.log(`Задача "${removed}" удалена`);
    } else {
        console.log("Неверный индекс");
    }
    return todoTasks;
}