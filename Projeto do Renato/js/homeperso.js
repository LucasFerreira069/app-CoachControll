// -------------------- Funções --------------------

// Obter email do usuário logado
function obterUsuarioLogado() {
    return localStorage.getItem("usuarioLogado");
}

// Logout
function sairUsuario() {
    localStorage.removeItem("usuarioLogado");
    window.location.href = "cadastroperso.html"; // redireciona para login
}

// -------------------- Inicialização da página --------------------

document.addEventListener("DOMContentLoaded", () => {

    // Pegar o usuário logado
    const usuarioLogado = obterUsuarioLogado();

    if (!usuarioLogado) {
        // Se não estiver logado, redireciona para login
        window.location.href = "cadastroperso.html";
        return;
    }

    // Buscar usuário no localStorage
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    const usuario = usuarios.find(u => u.email === usuarioLogado);

    // Atualizar o nome na página
    const nomeEl = document.getElementById("nomeUsuario");
    if (usuario && nomeEl) {
        nomeEl.textContent = `Olá, ${usuario.nome}`;
    }

    // Configurar botão de logout
    const btnLogout = document.getElementById("btnLogout");
    if (btnLogout) {
        btnLogout.addEventListener("click", sairUsuario);
    }
});

 document.getElementById("btnLogout").addEventListener("click", function () {
    window.location.href = "loginpersonal.html";
  });