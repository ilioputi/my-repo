function safeOutput() {
  const inputValue = document.getElementById('user-input').value;
  const safeDiv = document.getElementById('safe-output');
  safeDiv.textContent = inputValue;
}

function unsafeOutput() {
  const inputValue = document.getElementById('user-input').value;
  const unsafeDiv = document.getElementById('unsafe-output');
  unsafeDiv.innerHTML = inputValue;
}