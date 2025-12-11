let height = document.querySelector(".inp-height");
let weight = document.querySelector(".inp-weight");
let ageInput = document.querySelector(".inp-age");
let state = document.querySelector(".res-text p");
let finalValue = document.querySelector(".res-text h1");
let resultState = document.querySelector(".result-state");
let male = document.querySelector(".gender .male");
let female = document.querySelector(".gender .female");

male.addEventListener("click", function () {
    male.classList.add("clicked");
    female.classList.remove("clicked");
})

female.addEventListener("click", function () {
    female.classList.add("clicked");
    male.classList.remove("clicked");
})



function calculatBMI() {

    let heightinMtr = height.value / 100;
    let BMI = (weight.value / (heightinMtr * heightinMtr)).toFixed(2);



    function BMIGrading() {
        if (BMI < 18.5) {
            state.innerText = "Under Weight";
            state.style.color = "#BCE9FF";
            finalValue.textContent = BMI;
            resultState.textContent = "Your BMI falls in the underweight range; this indicates insufficient body mass and requires focused improvement";
        }
        else if (18.5 <= BMI && BMI < 25) {
            state.innerText = "Normal";
            state.style.color = "#B0FF9F"
            finalValue.textContent = BMI;
            resultState.textContent = "You have a healthy BMI, indicating balanced body weight relative to your height";
        }
        else if (25 <= BMI && BMI < 30) {
            state.innerText = "Overweight";
            state.style.color = "#FFF68D";
            finalValue.textContent = BMI;
            resultState.textContent = "Your BMI is above the ideal range, suggesting increased body weight that may require lifestyle adjustments.";
        }
        else {
            state.innerText = "Obese";
            state.style.color = "#FF9F9F";
            finalValue.textContent = BMI;
            resultState.textContent = "Your BMI indicates Obesity, reflecting excess weight that carries measurable health risks.";
        }
    }
    BMIGrading();

}

let main = document.querySelector(".main");
let result = document.querySelector(".result");
function calculate() {
    main.style.display = "none";
    result.style.display = "block";
}



let reCalculateBtn = document.querySelector(".re-calculate-btn");
let inpts = document.querySelectorAll("input");
reCalculateBtn.addEventListener("click", () => {
    result.style.display = "none";
    main.style.display = "block";

    inpts.forEach(inp => inp.value = "");
});

let calculateBtn = document.querySelector(".calculate-btn");
calculateBtn.addEventListener("click", () => {


    let flag = false
    for (let inpt of inpts) {
        if (inpt.value.trim() === "") {
            flag = true;
        }
    }
    if (flag === true) {
        alert("Please Enter the Required data");
    }
    else {
        calculatBMI();
        calculate();
    }

});

let weightIncrement = document.querySelector(".weight .increment");
let weightDecrement = document.querySelector(".weight .decrement");



weightIncrement.addEventListener("click", () => {
    weight.value = Number(weight.value || 0) + 1;
});



weightDecrement.addEventListener("click", () => {
    if (weight.value > 0) {
        weight.value = Number(weight.value) - 1;
    }
});


let ageIncrement = document.querySelector(".age .increment");
let ageDecrement = document.querySelector(".age .decrement");

ageIncrement.addEventListener("click", () => {
    ageInput.value = Number(ageInput.value || 0) + 1;

});

ageDecrement.addEventListener("click", () => {
    if (ageInput.value > 0) {
        ageInput.value = Number(ageInput.value) - 1;
    }
});