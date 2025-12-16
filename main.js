const display = document.getElementById("display");
const inputv  = document.getElementById("input");
const submitBtn = document.getElementById("submit");
const clearBtn = document.getElementById("clear");

let targetNumber;
let isGameworn = false;

function resetGame(){
targetNumber = Math.floor(Math.random() * 100) + 1;
isGameworn = false;
console.log("Cheat Code: The number is", targetNumber);
inputv.value = "";
display.innerHTML = "Enter a Number between 1-100";
display.style.color = "black";
display.style.fontStyle = "italic";
}

function checkGuess(){

    let userGuess = Number(inputv.value);

    if (inputv.value === "" || isNaN(userGuess)) {
        display.innerHTML = "Please enter a valid number!";
        display.style.color = "purple";
        return; // Stop the function here
    }

    
    if(userGuess === targetNumber)
    {
        isGameworn = true;
        display.innerHTML = " 🎉 Number is correct";
        display.style.color = "rgb(9, 162, 40)";
        display.style.fontWeight = "bold";
        document.querySelector('.container').style.boxShadow =" 1px 0px 20px rgba(22, 190, 56, 0.7)";
        setTimeout(()=>{
            resetGame();
            inputv.innerHTML ="";
        },9000);
    }
    else if(userGuess<targetNumber)
    {
        display.innerHTML = "number is less";
        display.style.color = "red";
        display.style.fontStyle = "bold";
        document.querySelector('.container').style.boxShadow =" 1px 0px 20px rgba(234, 46, 22, 0.7)";

    }
    else if(userGuess>targetNumber){
        display.innerHTML = "Number is higher";
        display.style.color = "rgba(23, 20, 190, 1)";
        display.style.fontStyle = "bold";
        document.querySelector('.container').style.boxShadow =" 1px 0px 20px rgba(17, 83, 159, 1)";
    }
}

resetGame();

submitBtn.addEventListener("click", checkGuess);
if (clearBtn) {
    clearBtn.addEventListener("click", () => {
        if (isGameworn) {
            resetGame();
        } else {
            inputv.value = "";
            inputv.focus();
        }
    });
}

inputv.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        checkGuess();
    }
    
});