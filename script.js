// Kindly do not modify the prewritten code.
// Your task is to implement the functions below to make the calculator work.

// let display = document.getElementById('display');
// let currentInput = '';

// function clearDisplay() {
//     // TODO: Implement the clearDisplay function
//     // This function should reset the currentInput and update the display
// }

// function deleteLast() {
//     // TODO: Implement the deleteLast function
//     // This function should remove the last character from currentInput and update the display
// }

// function appendNumber(number) {
//     // TODO: Implement the appendNumber function
//     // This function should add the given number to currentInput and update the display
// }

// function appendOperator(operator) {
//     // TODO: Implement the appendOperator function
//     // This function should add the given operator to currentInput and update the display
// }

// function calculateResult() {
//     // TODO: Implement the calculateResult function
//     // This function should evaluate the currentInput, display the result, and handle errors
// }



const display = document.getElementById('display');
let currentInput = ''

function clearDisplay(){
    currentInput = '';
    display.textContent = "0";
}

function deleteLast(){
    currentInput = currentInput.slice(0,-1);
    display.textContent = currentInput || "0";
}

function appendOperator(x){
    if (currentInput === "") return;
    const lastChar = currentInput.slice(-1);
    if ("+-*/%".includes(lastChar)) return;
    
    currentInput += x;
    display.textContent = currentInput;
}

function appendNumber(x){
    currentInput += x;
    display.textContent = currentInput;
}

function calculateResult(){
    const expression = currentInput.replace(/(\d+)%/g, "($1/100)");
    const result = eval(expression);
    display.textContent = result;
    currentInput = result.toString();
}


// const btn = document.querySelectorAll('button');
// btn.forEach(element => {
//     element.addEventListener('click' , (e)=>{
        // let num = parseInt(e.target.textContent);
        // appendNumber(num);
//     })
// });

