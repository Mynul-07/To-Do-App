// let itemUL = document.getElementById('items');
// let items = itemUL.getElementsByClassName('item');
// for (let i = 0; i < items.length; i++) {
//     items[i].style.color = 'red';
// }
// const grandparent = document.querySelector('.todo-list');
// const parent = grandparent.children;
// const children = parent[1].children;


// const grandparent = document.querySelector('.todo-list');
// // const parent = grandparent.children;
// const children = grandparent.querySelectorAll('.item')
// console.log(children);

// // console.log(children[0]);
// console.log(children[0].innerText);

// const children = document.querySelector('.item');
// const parent = children.parentElement;
// console.log(parent);


// const children = document.querySelector('.item');
// const grandparent = children.closest('.todo-list');
// console.log(grandparent);

// const childrenOne = document.querySelector('.item');
// const childrenTwo = childrenOne.nextElementSibling.nextElementSibling; // third item

// console.log(childrenTwo); // prints third item

// const childrenTwo = document.querySelector('.item').nextElementSibling;
// console.log(childrenTwo); // prints second item
// const childrenOne = childrenTwo.previousElementSibling; // first item

// console.log(childrenOne); // prints first item


// DOM Eventlisteners (Lesson 06)
// const inputElement = document.querySelector('input[type = "text"]');

// inputElement.addEventListener('blur', (event) => {
//     console.log(event);
// })

// const formElement = document.querySelector('form');

// formElement.addEventListener('submit', (event) => {
//     event.preventDefault();
//     console.log(event.target);
// })


// selecting elements
let newTask = document.querySelector('#new-task');
let form = document.querySelector('form');
let todoUl = document.querySelector('#items');
let completeUl = document.querySelector('.complete-list ul');

// functions

let createTask = function(task) {
    let listItem = document.createElement('li');
    let checkBox = document.createElement('input');
    let label = document.createElement('label');

    label.innerText = task;
    checkBox.type = 'checkbox';

    listItem.appendChild(checkBox);
    listItem.appendChild(label);

    return listItem;

}

let addTask = function(event) {
    event.preventDefault();
    let listItem = createTask(newTask.value);
    todoUl.appendChild(listItem);
    newTask.value = '';
    // bind the new list item to the incomplete list
}



