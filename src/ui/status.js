export function displayLoader(message, elementId) {
  document.getElementById(elementId).innerHTML =
    `<div class="loading-message">${message}</div>`;
}

export function displayError(message, elementId) {
  document.getElementById(elementId).innerHTML =
    `<div class="error-message">Error: ${message}</div>`;
}
