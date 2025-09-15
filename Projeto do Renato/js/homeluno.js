// Simulação de dados do aluno
const aluno = {
  nome: "Lucas",
  mensalidadePaga: false
};

// Preenche nome do aluno
document.getElementById("nomeAluno").textContent = aluno.nome;

// Preenche status da mensalidade
const statusMensalidade = document.getElementById("statusMensalidade");
statusMensalidade.textContent = aluno.mensalidadePaga ? "Paga ✅" : "Pendente ❌";

// Botão de pagamento
document.getElementById("btnPagar").addEventListener("click", () => {
  alert("Redirecionando para pagamento...");
  // Aqui você poderia integrar com PIX, MercadoPago, PayPal, etc.
  aluno.mensalidadePaga = true;
  statusMensalidade.textContent = "Paga ✅";
});
