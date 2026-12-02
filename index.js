const form = document.querySelector("#bmi-form");
const heightInput = document.querySelector("#height");
const weightInput = document.querySelector("#weight");
const bmiResult = document.querySelector("#bmi-result");
const weightCondition = document.querySelector("#weight-condition");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const height = Number(heightInput.value) / 100;
  const weight = Number(weightInput.value);
  const bmi = weight / (height * height);

  bmiResult.value = bmi.toFixed(2);

  if (bmi < 18.5) {
    weightCondition.textContent = "Under weight";
  } else if (bmi < 25) {
    weightCondition.textContent = "Normal weight";
  } else if (bmi < 30) {
    weightCondition.textContent = "Overweight";
  } else {
    weightCondition.textContent = "Obesity";
  }
});
