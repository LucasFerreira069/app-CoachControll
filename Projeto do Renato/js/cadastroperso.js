// Captura submit do formulário
document.getElementById("cadastroForm").addEventListener("submit", function(event) {
    event.preventDefault(); // impede reload da página

    const nome = document.getElementById("nomeInput").value.trim();
    const email = document.getElementById("emailInput").value.trim();
    const senha = document.getElementById("senhaInput").value;

    // Regex de validação
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const senhaRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;

    // Validar email
    if (!emailRegex.test(email)) {
        alert("Por favor, insira um e-mail válido.");
        return;
    }

    // Validar senha
    if (!senhaRegex.test(senha)) {
        alert("A senha deve conter no mínimo 8 caracteres, incluindo uma letra maiúscula, um número e um caractere especial.");
        return;
    }

    // Tentar registrar usuário
    if (registrarUsuario(nome, email, senha)) {
        salvarUsuarioLogado(email);
        alert("Cadastro realizado com sucesso!");
        window.location.href = "homepersonal.html";
    }
});

// -------------------- Funções auxiliares --------------------

// Registrar novo usuário
function registrarUsuario(nome, email, senha) {
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    // Verificar se e-mail já existe
    if (usuarios.some(u => u.email === email)) {
        alert("Este e-mail já está cadastrado!");
        return false;
    }

    usuarios.push({ nome, email, senha });
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    return true;
}

// Autenticar usuário (login)
function autenticarUsuario(email, senha) {
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    return usuarios.some(usuario => usuario.email === email && usuario.senha === senha);
}

// Salvar usuário logado
function salvarUsuarioLogado(email) {
    localStorage.setItem("usuarioLogado", email);
}

// Obter usuário logado
function obterUsuarioLogado() {
    return localStorage.getItem("usuarioLogado");
}

// Sair do usuário logado
function sairUsuario() {
    localStorage.removeItem("usuarioLogado");
    window.location.href = "cadastroperso.html";
}

 document.getElementById("btnVoltar").addEventListener("click", function () {
    window.location.href = "loginpersonal.html";
  });
