const formulario = document.querySelector("#form-tarefa");
const campoMateria = document.querySelector("#materia");
const campoTarefa = document.querySelector("#tarefa");
const listaTarefas = document.querySelector("#lista-tarefas");
const mensagemVazia = document.querySelector("#mensagem-vazia");
const textoProgresso = document.querySelector("#texto-progresso");

let totalTarefas = 0;

function atualizarProgresso() {
  textoProgresso.textContent = `0 de ${totalTarefas} tarefas concluídas`;
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const materia = campoMateria.value.trim();
  const tarefa = campoTarefa.value.trim();

  if (!materia) {
    campoMateria.focus();
    return;
  }

  if (!tarefa) {
    campoTarefa.focus();
    return;
  }

  const item = document.createElement("li");
  const titulo = document.createElement("strong");
  const descricao = document.createElement("span");

  titulo.textContent = materia;
  descricao.textContent = ` — ${tarefa}`;
  item.append(titulo, descricao);
  listaTarefas.append(item);

  totalTarefas += 1;
  mensagemVazia.hidden = true;
  atualizarProgresso();

  campoTarefa.value = "";
  campoTarefa.focus();
});
