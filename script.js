

let display = document.getElementById("display");
let resultBox = document.getElementById("result");

function appendValue(value) {
    display.innerText += value;
    autoCalculate(); 
}

function clearDisplay() {
    display.innerText = "";
    resultBox.innerText = "";
}

function deleteOne() {
    display.innerText = display.value.slice(0, -1);
    autoCalculate();
}

function autoCalculate() {
    try {
        let exp = display.innerText;
        if (exp === "") {
            resultBox.innerText = "0";
            return;
        }
        let formatexp =exp.replace(/%/g,'/100').replace(/x/g,'x');
        let result =eval(exp.replace(/%/g,'/100'));
        resultBox.innerText =result;
    } catch{

    }
}

function calculate() {
    try {
        let finalResult = eval(display.value.replace(/%/g, '/100'));
        display.innerText = finalResult;
        resultBox.innerText = ""; 
    } catch {
        display.innerText = "Error";
    }
}




