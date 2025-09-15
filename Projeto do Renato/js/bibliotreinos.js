// -------------------- Banco de Treinos com Pausas --------------------
const treinos = {
  "Treino Peito e Tríceps": [
    { nome: "Supino Reto", repeticoes: "4x10", pausa: "60s" },
    { nome: "Supino Inclinado", repeticoes: "3x12", pausa: "60s" },
    { nome: "Tríceps Corda", repeticoes: "3x15", pausa: "45s" }
  ],
  "Treino de Pernas": [
    { nome: "Agachamento Livre", repeticoes: "4x10", pausa: "90s" },
    { nome: "Leg Press", repeticoes: "3x12", pausa: "60s" },
    { nome: "Cadeira Extensora", repeticoes: "3x15", pausa: "45s" }
  ],
  "Treino Funcional": [
    { nome: "Burpee", repeticoes: "3x12", pausa: "30s" },
    { nome: "Corrida Estacionária", repeticoes: "4x1min", pausa: "30s" },
    { nome: "Prancha", repeticoes: "3x45s", pausa: "30s" }
  ],
  "Treino costas e bíceps": [
    { nome: "Puxada Frontal", repeticoes: "4x10", pausa: "60s" },
    { nome: "Remada Curvada", repeticoes: "3x12", pausa: "60s" },
    { nome: "Rosca Direta", repeticoes: "3x15", pausa: "45s" }
  ],
  "Treino Ombros e Abdômen": [
    { nome: "Desenvolvimento com Halteres", repeticoes: "4x10", pausa: "60s" },
    { nome: "Elevação Lateral", repeticoes: "3x12", pausa: "45s" },
    { nome: "Encollhimento de Ombros ", repeticoes: "3x20", pausa: "30s" }
  ],
  "Treino Cardio HIIT": [
    { nome: "Sprints", repeticoes: "6x30s", pausa: "30s" },
    { nome: "Polichinelos", repeticoes: "3x1min", pausa: "30s" },
    { nome: "Mountain Climbers", repeticoes: "4x40s", pausa: "30s" }
  ],
  "Treino core / Abdominais": [
    { nome: "Abdominal Infra", repeticoes: "3x20", pausa: "30s" },
    { nome: "Elevação de Pernas", repeticoes: "3x15", pausa: "30s" },
    { nome: "Prancha Lateral", repeticoes: "3x30s cada lado", pausa: "30s" }
  ],
  "Treino Mobilidade e Alongamento": [
    { nome: "Alongamento Posterior de coxa", repeticoes: "3x30s cada perna", pausa: "15s" },
    { nome: "Alongamento de ombros", repeticoes: "3x30", pausa: "15s" },
    { nome: "Mobilidade de quadril", repeticoes: "3x30s cada perna", pausa: "15s" }
  ]
 
};

// -------------------- Seleção de Elementos --------------------
const modal = document.getElementById('modal');
const modalTitulo = document.getElementById('modal-titulo');
const modalExercicios = document.getElementById('modal-exercicios');
const btnWhatsapp = document.getElementById('btn-whatsapp');
const closeBtn = document.querySelector('.close');
const buttons = document.querySelectorAll('.card .btn');

// -------------------- Evento dos Botões --------------------
buttons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();

    const card = btn.parentElement;
    const treinoNome = card.querySelector('h2').textContent;

    // Busca treino no banco
    const treino = treinos[treinoNome];
    if (!treino) {
      modalTitulo.textContent = treinoNome;
      modalExercicios.textContent = "❌ Treino não encontrado no banco!";
      modal.style.display = 'block';
      return;
    }

    // Monta lista formatada
    const exerciciosTexto = treino.map(e =>
      `🏋️ ${e.nome} – ${e.repeticoes} | ⏱ Pausa: ${e.pausa}`
    ).join('\n');

    modalTitulo.textContent = treinoNome;
    modalExercicios.textContent = exerciciosTexto;

    // Link do WhatsApp
    const whatsappMessage = `💪 ${treinoNome}\n\n${exerciciosTexto}`;
    btnWhatsapp.href = `https://wa.me/?text=${encodeURIComponent(whatsappMessage)}`;

    // Abre modal
    modal.style.display = 'block';
  });
});

// -------------------- Fechar Modal --------------------
closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
  if (e.target === modal) modal.style.display = 'none';
});
