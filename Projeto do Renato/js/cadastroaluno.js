// Recuperar aluno logado
    const alunoLogado = localStorage.getItem("alunoLogado");

    if (alunoLogado) {
      document.getElementById("boasVindas").textContent = "Bem-vindo, " + alunoLogado + "!";
    } else {
      // Se não tiver ninguém logado, volta pro cadastro
      window.location.href = "cadastroaluno.html"; // ajuste para o nome correto do seu cadastro
    }

    // Função de logout
    function sair() {
      localStorage.removeItem("alunoLogado");
      window.location.href = "cadastroaluno.html"; // volta pro cadastro
    }