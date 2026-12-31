const button = document.querySelector("#health-check");
const status = document.querySelector("#status");

button.addEventListener("click", async () => {
  status.textContent = "Checking API…";
  try {
    const response = await fetch("http://localhost:4000/health");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    status.textContent = `API status: ${data.status}`;
  } catch {
    status.textContent = "API could not be reached. Start the server and try again.";
  }
});
