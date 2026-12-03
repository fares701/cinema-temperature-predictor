const form = document.getElementById("prediction-form");
const resultContent = document.getElementById("result-content");
const errorMessage = document.getElementById("form-error");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  errorMessage.textContent = "";

  const roomTemp = Number(document.getElementById("room-temp").value);
  const previousTemp = Number(document.getElementById("previous-temp").value);
  const outsideTemp = Number(document.getElementById("outside-temp").value);
  const occupation = Number(document.getElementById("occupation").value);
  const acStatus = Number(form.querySelector('input[name="ac"]:checked').value);

  const values = [roomTemp, previousTemp, outsideTemp, occupation, acStatus];
  if (values.some(value => !Number.isFinite(value)) ||
      document.getElementById("occupation").value === "") {
    errorMessage.textContent = "Please enter all five inputs using valid numbers.";
    return;
  }

  // Coefficients from the trained five-input Linear Regression model.
  // Keep these values synchronized with ai_model.c.
  const predictedTemp =
      0.0735745464
    + 1.12088293 * roomTemp
    - 0.13013662 * previousTemp
    + 0.00694513 * outsideTemp
    + 0.00557778 * occupation
    + 0.01886841 * acStatus;

  resultContent.innerHTML = `
    <div class="result-icon" aria-hidden="true">✓</div>
    <p class="result-caption">PREDICTED ROOM TEMPERATURE</p>
    <div class="result-number">${predictedTemp.toFixed(2)}</div>
    <div class="result-unit">degrees Celsius (°C)</div>
    <p class="result-caption">Estimated temperature after 10 minutes</p>
  `;
});

form.addEventListener("reset", function () {
  errorMessage.textContent = "";
  resultContent.innerHTML = `
    <div class="placeholder-graphic">
      <div class="orbit orbit-one"></div>
      <div class="orbit orbit-two"></div>
      <div class="thermo">°</div>
    </div>
    <p class="result-placeholder-title">Your prediction<br>will appear here</p>
    <p class="result-placeholder-copy">Complete the five inputs and run the model.</p>
  `;
});
