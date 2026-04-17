
let newBtn = document.querySelector('.newButton');
let notePanel = document.querySelector('.notePanel');
let loadingBar = document.querySelector('#loadingBar');
let winPanel = document.querySelector('#winPanel');

let boxes = document.querySelectorAll('.boxes');

let timeCount = 0;
let loadingBarWidth = 0;

for(let i=0; i<boxes.length; i++){
    boxes[i].addEventListener('click', ()=>{
        let tempText = boxes[i].innerText;
        if(tempText === ""){
            boxes[i].style.cssText = 'background-color: #003699; color: #ffff00;'; // pointer-events: none;
            boxes[i].innerText = 'X';
        }
    });
}

let intervalObject = setInterval(()=>{
    timeCount += 0.1;
    loadingBarWidth += 13;
    loadingBar.style = 'width: '+ loadingBarWidth + 'px';
    console.log('sssssss');
    if(timeCount >= 2){
        clearInterval(intervalObject);
    }
}, 100);