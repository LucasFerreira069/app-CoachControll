document.getElementById("btnEntrar").addEventListener("click", function (event) {
    const email = document.getElementById("emailInput").value.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        alert("Por favor, insira um e-mail válido.");
        event.preventDefault(); // Impede o redirecionamento
        return;
    }
});
