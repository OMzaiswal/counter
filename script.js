document.addEventListener('DOMContentLoaded', () => {
    let count = 0;

const counter = document.querySelector('p');
const addBtn = document.querySelector('#addBtn');
const subtractBtn = document.querySelector('#subtractBtn')

addBtn.addEventListener('click', () => {
    count += 1;
    counter.innerText = `Count: ${count}`;
} );

subtractBtn.addEventListener('click', () => {
    count -= 1
    counter.innerText = `Count: ${count}`
})
})



