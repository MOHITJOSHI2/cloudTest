const button = document.getElementById("test-button");
const result = document.getElementById("result");

let runs = 0;

button.addEventListener("click", () => {
  runs += 1;
  const time = new Date().toLocaleTimeString();
  result.textContent = `Test passed at ${time}. Runs so far: ${runs}`;
});
