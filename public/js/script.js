const API_URL = "http://localhost:3000/api/ordens";
let idEdicao = null;

// --- FUNÇÕES CRUD ---

async function carregarOrdens() {
  // Coleta valores dos filtros
  const titulo = document.getElementById("filtroTitulo").value;
  const status = document.getElementById("filtroStatus").value;
  const prioridade = document.getElementById("filtroPrioridade").value;

  // Monta a Query String (ex: ?titulo=Manutencao&status=aberta)
  const params = new URLSearchParams();
  if (titulo) params.append("titulo", titulo);
  if (status) params.append("status", status);
  if (prioridade) params.append("prioridade", prioridade);

  const res = await fetch(`${API_URL}?${params.toString()}`);
  const ordens = await res.json();
  renderizarLista(ordens);
}

async function salvarOS() {
  const os = {
    titulo: document.getElementById("titulo").value,
    descricao: document.getElementById("descricao").value,
    setor: document.getElementById("setor").value,
    valor: Number(document.getElementById("valor").value),
    prioridade: document.getElementById("prioridade").value,
    status: document.getElementById("status").value,
    responsavel: document.getElementById("responsavel").value,
    prazoEstimado: document.getElementById("prazoEstimado").value || null,
  };

  if (!os.titulo || !os.descricao || !os.setor || !os.valor) {
    return alert("Preencha os campos obrigatórios!");
  }

  const method = idEdicao ? "PUT" : "POST";
  const url = idEdicao ? `${API_URL}/${idEdicao}` : API_URL;

  const res = await fetch(url, {
    method: method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(os),
  });

  if (res.ok) {
    alert("Salvo com sucesso!");
    limparFormulario();
    carregarOrdens();
  } else {
    alert("Erro ao salvar.");
  }
}

async function excluirOS(id) {
  if (confirm("Deseja realmente excluir esta Ordem de Serviço?")) {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    carregarOrdens();
  }
}

// --- AUXILIARES ---

function renderizarLista(ordens) {
  const divLista = document.getElementById("listaOS");
  divLista.innerHTML = "";

  if (ordens.length === 0) {
    divLista.innerHTML =
      '<p style="text-align:center; color:#777;">Nenhuma ordem encontrada.</p>';
    return;
  }

  ordens.forEach((os) => {
    // Define classe CSS baseada no status
    let statusClass = "";
    if (os.status === "aberta") statusClass = "status-aberta";
    else if (os.status === "em andamento") statusClass = "status-andamento";
    else statusClass = "status-concluida";

    // Define classe da prioridade
    let prioClass = "";
    if (os.prioridade === "alta") prioClass = "prio-alta";
    else if (os.prioridade === "média") prioClass = "prio-media";
    else prioClass = "prio-baixa";

    // Formatação de Datas e Moeda
    const dataAbertura = new Date(os.dataAbertura).toLocaleDateString("pt-BR");
    const prazo = os.prazoEstimado
      ? new Date(os.prazoEstimado).toLocaleDateString("pt-BR")
      : "Sem prazo";
    const valor = new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(os.valor);

    divLista.innerHTML += `
            <div class="os-card ${statusClass}">
                <div class="os-info">
                    <h3>${
                      os.titulo
                    } <span style="font-size:0.7em; color:#999;">#${
      os.setor
    }</span></h3>
                    <p style="margin:5px 0; color:#555;">${os.descricao}</p>
                    <div class="os-meta">
                        <strong>Prioridade:</strong> <span class="${prioClass}">${os.prioridade.toUpperCase()}</span> | 
                        <strong>Status:</strong> ${os.status.toUpperCase()} | 
                        <strong>Valor:</strong> ${valor}
                        <br>
                        <strong>Abertura:</strong> ${dataAbertura} | 
                        <strong>Prazo:</strong> ${prazo} | 
                        <strong>Resp:</strong> ${
                          os.responsavel || "Não atribuído"
                        }
                    </div>
                </div>
                <div class="actions">
                    <button class="btn-edit" onclick='prepararEdicao(${JSON.stringify(
                      os
                    )})'>Editar</button>
                    <button class="btn-delete" onclick="excluirOS('${
                      os._id
                    }')">Excluir</button>
                </div>
            </div>
        `;
  });
}

function prepararEdicao(os) {
  idEdicao = os._id;
  document.getElementById("titulo").value = os.titulo;
  document.getElementById("descricao").value = os.descricao;
  document.getElementById("setor").value = os.setor;
  document.getElementById("valor").value = os.valor;
  document.getElementById("prioridade").value = os.prioridade;
  document.getElementById("status").value = os.status;
  document.getElementById("responsavel").value = os.responsavel || "";

  if (os.prazoEstimado) {
    document.getElementById("prazoEstimado").value =
      os.prazoEstimado.split("T")[0];
  }

  document.getElementById("formTitle").innerText = "Editar Ordem de Serviço";
  document.getElementById("btnSalvar").innerText = "Atualizar";
  document.getElementById("btnCancelar").style.display = "block";
  window.scrollTo(0, 0);
}

function limparFormulario() {
  idEdicao = null;
  document.querySelectorAll("input, textarea, select").forEach((el) => {
    if (
      el.id !== "filtroTitulo" &&
      el.id !== "filtroStatus" &&
      el.id !== "filtroPrioridade"
    )
      el.value = "";
  });

  // Reseta selects para valores padrão
  document.getElementById("prioridade").value = "baixa";
  document.getElementById("status").value = "aberta";

  document.getElementById("formTitle").innerText = "Nova Ordem de Serviço";
  document.getElementById("btnSalvar").innerText = "Salvar Ordem de Serviço";
  document.getElementById("btnCancelar").style.display = "none";
}

// Carregar inicial
carregarOrdens();
