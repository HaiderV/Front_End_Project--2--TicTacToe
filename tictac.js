let btn = document.querySelectorAll(".but");
let userx = true; 
let congs = document.querySelector(".cong"); 
let mess = document.querySelector(".congtext");
let newbtn = document.querySelector(".congbutton");
let rebtn = document.querySelector(".B2");
const buttonStates = new Map(); 

btn.forEach((but) => {
   
    if (!buttonStates.has(but)) {
        buttonStates.set(but, {
            currentText: but.innerText,
            currentColor: window.getComputedStyle(but).color 
        });
    }

    but.addEventListener("mouseover", () => {
        const currentState = buttonStates.get(but);
        currentState.currentText = but.innerText;
        currentState.currentColor = window.getComputedStyle(but).color;

        if (userx) { 
            but.innerText = "x";
             but.style.color = "rgba(133, 189, 133, 0.30)"; 
        } else {
            but.innerText = "o"; 
             but.style.color = "rgba(134, 90, 90, 0.30)";
        }
    });

    but.addEventListener("mouseout", () => {
        const savedState = buttonStates.get(but);
        but.innerText = savedState.currentText;
        but.style.color = savedState.currentColor;
    });

    but.addEventListener("click", () => {
        if (userx) {
            but.innerText = "x";
            but.style.color = "rgb(63, 208, 63)"; // Solid green
            userx = false;
        } else {
            but.innerText = "o";
            but.style.color = "rgb(195, 53, 53)"; // Solid red
            userx = true;
        }
        but.disabled = true;
        checkwinner();
        const currentState = buttonStates.get(but);
        currentState.currentText = but.innerText;
        currentState.currentColor = but.style.color; // Use the explicitly set color
    });
});
const winpattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
]
const checkwinner = () => {
    for(pattern of winpattern){
        let pos1val = btn[pattern[0]].innerText;
        let pos2val = btn[pattern[1]].innerText;
        let pos3val = btn[pattern[2]].innerText;
        if(pos1val != "" && pos2val != "" && pos3val != ""){
            if(pos1val === pos2val && pos2val === pos3val){
                showwinner(pos1val);
            }
        }
    }
}
let winner;
const showwinner = (winner) => {
    mess.innerText = `Congratulations, winner is ${winner}`;
    congs.classList.remove("hide");
    disablebtn();
}
const buttonrestart = () => {
    turnx = true;
    enablebtn();
    congs.classList.add("hide");
}
let disablebtn = () => {
    for(let but of btn){
        but.disabled = true;
    }
};
let enablebtn = () => {
    for(let but of btn){
        but.disabled = false;
        but.innerText = "";
    }
};
newbtn.addEventListener("click",buttonrestart);
rebtn.addEventListener("click",buttonrestart);
