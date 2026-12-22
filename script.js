const formulario = document.querySelector("#form-tarefa");
const campoMateria = document.querySelector("#materia");
const campoTarefa = document.querySelector("#tarefa");
const listaTarefas = document.querySelector("#lista-tarefas");
const mensagemVazia = document.querySelector("#mensagem-vazia");
const textoProgresso = document.querySelector("#texto-progresso");
const barraProgresso = document.querySelector("#barra-progresso");
const barraPreenchida = document.querySelector("#barra-preenchida");
const botoesFiltro = document.querySelectorAll(".filtro");
let filtroAtual = "todas";

function atualizar() {
  const itens = [...listaTarefas.children];
  const concluidas = itens.filter(i => i.querySelector("input[type=checkbox]").checked).length;
  textoProgresso.textContent = `${concluidas} de ${itens.length} tarefas concluídas`;
  const porcentagem = itens.length ? Math.round((concluidas / itens.length) * 100) : 0;
  barraPreenchida.style.width = `${porcentagem}%`;
  barraProgresso.setAttribute("aria-valuenow", porcentagem);
  let visiveis = 0;
  itens.forEach(item => {
    const feita = item.querySelector("input[type=checkbox]").checked;
    const mostrar = filtroAtual === "todas" || (filtroAtual === "concluidas" ? feita : !feita);
    item.hidden = !mostrar;
    if (mostrar) visiveis++;
  });
  mensagemVazia.hidden = visiveis > 0;
  mensagemVazia.textContent = itens.length === 0
    ? "Nenhuma tarefa por aqui ainda. Adicione a primeira para começar."
    : filtroAtual === "concluidas" ? "Nenhuma tarefa concluída ainda."
    : filtroAtual === "pendentes" ? "Tudo concluído por aqui. 🎉"
    : "Nenhuma tarefa por aqui ainda.";
}

botoesFiltro.forEach(botao => botao.addEventListener("click", () => {
  filtroAtual = botao.dataset.filtro;
  botoesFiltro.forEach(b => { b.classList.toggle("ativo", b === botao); b.setAttribute("aria-pressed", b === botao); });
  atualizar();
}));

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const materia = campoMateria.value.trim();
  const tarefa = campoTarefa.value.trim();
  if (!materia) { campoMateria.focus(); return; }
  if (!tarefa) { campoTarefa.focus(); return; }

  const item = document.createElement("li");
  item.className = "tarefa";
  const rotulo = document.createElement("label");
  rotulo.className = "tarefa-texto";
  const caixa = document.createElement("input");
  caixa.type = "checkbox";
  caixa.setAttribute("aria-label", `Marcar como concluída: ${materia} — ${tarefa}`);
  const texto = document.createElement("span");
  const titulo = document.createElement("strong");
  titulo.textContent = materia;
  texto.append(titulo, ` — ${tarefa}`);
  rotulo.append(caixa, texto);

  const apagar = document.createElement("button");
  apagar.type = "button";
  apagar.className = "apagar";
  apagar.textContent = "Apagar";
  apagar.setAttribute("aria-label", `Apagar tarefa: ${materia} — ${tarefa}`);

  caixa.addEventListener("change", () => { item.classList.toggle("concluida", caixa.checked); atualizar(); });
  apagar.addEventListener("click", () => { item.remove(); atualizar(); campoTarefa.focus(); });

  item.append(rotulo, apagar);
  listaTarefas.append(item);
  atualizar();
  campoTarefa.value = "";
  campoTarefa.focus();
});
atualizar();
