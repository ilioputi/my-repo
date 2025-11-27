const originalText = "Исходный текст этого параграфа";

    // Получаем ссылку на элемент
const textElement = document.getElementById('text-element');

function changeText() {
    textElement.textContent = "Текст был изменен!";
}

function addText() {
    textElement.textContent += " (дополнено)";
}

function resetText() {
    textElement.textContent = originalText;
}