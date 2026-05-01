const form = document.getElementById("sumForm");
const result = document.getElementById("result");

form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const a = document.getElementById("a").value;
    const b = document.getElementById("b").value;

    result.classList.remove("hidden", "error");
    result.textContent = "Виконується запит до web service...";

    try {
        const response = await fetch(`/sum?a=${encodeURIComponent(a)}&b=${encodeURIComponent(b)}`);
        const data = await response.json();

        if (!response.ok) {
            result.classList.add("error");
            result.textContent = data.error || "Помилка запиту";
            return;
        }

        result.textContent = `Результат: ${data.a} + ${data.b} = ${data.sum}`;
    } catch (error) {
        result.classList.add("error");
        result.textContent = "Не вдалося отримати відповідь від сервера.";
    }
});