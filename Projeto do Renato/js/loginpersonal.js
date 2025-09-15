document.getElementById("btnEntrar").addEventListener("click", function (event) {
    const email = document.getElementById("emailInput").value.trim();
    const senha = document.getElementById("senhaInput").value;


    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    const senhaRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;

    if (!emailRegex.test(email)) {
        alert("Por favor, insira um e-mail válido.");
        event.preventDefault(); // Impede o redirecionamento
        return;
    }

    if (!senhaRegex.test(senha)) {
        alert("A senha deve conter no mínimo 8 caracteres, incluindo uma letra maiúscula, um número e um caractere especial.");
        event.preventDefault(); // Impede o redirecionamento
        return;
    }

    // Se tudo estiver válido, o link pode seguir normalmente
});