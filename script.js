// getElementById
const change = document.getElementById('changes');

const btn = document.getElementById('btnText');

// Add event listener

btn.addEventListener('click', () => {
    if (change.innerText === 'I love you Jesus') {
        change.innerText = 'Who are you ?'
    } else if (change.innerText === 'Who are you ?') {
        change.innerText = "Don't you know ?"
    } else {
        change.innerText = 'I love you Jesus';
    }
})