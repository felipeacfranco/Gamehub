const JOGOS_INICIAIS = [
    { id: 1, titulo: "Elden Ring", genero: "RPG de Ação", ano: 2022, plataformas: "PC, PS5, Xbox Series", descricao: "Um RPG épico de fantasia com vastos cenários e encontros com criaturas complexas. Vencedor de Jogo do Ano." },
    { id: 2, titulo: "The Witcher 3", genero: "RPG de Fantasia", ano: 2015, plataformas: "PC, PS4, Xbox One, Switch", descricao: "A saga de Geralt de Rívia, um caçador de monstros profissional." },
    { id: 3, titulo: "Minecraft", genero: "Sandbox", ano: 2011, plataformas: "Todas", descricao: "Um jogo sobre quebrar e colocar blocos. Construa, explore e sobreviva." },
    { id: 4, titulo: "Stardew Valley", genero: "Simulação/RPG", ano: 2016, plataformas: "PC, Consoles, Mobile", descricao: "Herde a velha fazenda do seu avô em Stardew Valley. Restaure-a e torne-se parte da comunidade." }
];

let jogos = [];

const modalCadastro = document.getElementById('modalCadastro');
const btnNovoJogo = document.getElementById('btnNovoJogo');
const btnNovoJogoHome = document.getElementById('btnNovoJogoHome');
const listaCatalogo = document.getElementById('listaCatalogo');
const contadorJogosEl = document.getElementById('contadorJogos');
const detalhesJogoEl = document.getElementById('detalhesJogo');
let jogoEmEdicaoId = null;

const formCadastroHTML = `
    <div class="modal-content">
        <h3>Cadastrar Novo Jogo</h3>
        <form id="formCadastro">
            <div class="campo"><label for="titulo">Título do Jogo</label><input type="text" id="titulo" name="titulo" placeholder="Ex: Cyberpunk 2077" required></div>
            <div class="campo"><label for="genero">Gênero</label><input type="text" id="genero" name="genero" placeholder="Ex: RPG de Ação" required></div>
            <div class="campo"><label for="ano">Ano de Lançamento</label><input type="text" id="ano" name="ano" placeholder="Ex: 2020" required></div>
            <div class="campo"><label for="plataformas">Plataformas</label><input type="text" id="plataformas" name="plataformas" placeholder="Ex: PC, PS5, Xbox Series" required></div>
            <div class="campo"><label for="descricao">Descrição</label><textarea id="descricao" name="descricao" placeholder="Breve resumo sobre o jogo..."></textarea></div>
            <div class="botoes-modal"><button type="button" class="btn-modal btn-cancelar" id="btnCancelar">Cancelar</button><button type="submit" class="btn-modal btn-cadastrar" id="btnAcao">Cadastrar</button></div>
        </form>
    </div>
`;

const salvarJogos = () => localStorage.setItem('gameHubJogos', JSON.stringify(jogos));

const carregarJogos = () => {
    const jogosSalvos = localStorage.getItem('gameHubJogos');
    jogos = jogosSalvos ? JSON.parse(jogosSalvos) : JOGOS_INICIAIS;
    if (!jogosSalvos) salvarJogos();
};

const fecharModal = () => {
    modalCadastro.style.display = 'none';
    jogoEmEdicaoId = null;
    if (detalhesJogoEl) detalhesJogoEl.style.display = 'none';
};

const abrirModal = (jogo = null) => {
    modalCadastro.innerHTML = formCadastroHTML;
    modalCadastro.querySelector('h3').textContent = jogo ? 'Editar Jogo' : 'Cadastrar Novo Jogo';
    document.getElementById('btnAcao').textContent = jogo ? 'Salvar Edição' : 'Cadastrar';
    
    const form = document.getElementById('formCadastro');

    if (jogo) {
        jogoEmEdicaoId = jogo.id;
        form.titulo.value = jogo.titulo;
        form.genero.value = jogo.genero;
        form.ano.value = jogo.ano;
        form.plataformas.value = jogo.plataformas;
        form.descricao.value = jogo.descricao;
    } else {
        jogoEmEdicaoId = null;
    }

    modalCadastro.style.display = 'block';

    document.getElementById('btnCancelar').onclick = fecharModal;

    form.onsubmit = (e) => {
        e.preventDefault();
        const novoJogo = {
            titulo: form.titulo.value, genero: form.genero.value, ano: parseInt(form.ano.value),
            plataformas: form.plataformas.value, descricao: form.descricao.value,
        };

        if (jogoEmEdicaoId !== null) {
            const index = jogos.findIndex(j => j.id === jogoEmEdicaoId);
            if (index !== -1) jogos[index] = { ...jogos[index], ...novoJogo };
        } else {
            novoJogo.id = Date.now();
            jogos.push(novoJogo);
        }

        salvarJogos();
        fecharModal();
        if (listaCatalogo) renderizarCatalogo();
    };
};

const excluirJogo = (id) => {
    if (confirm("Tem certeza que deseja excluir este jogo?")) {
        jogos = jogos.filter(jogo => jogo.id !== id);
        salvarJogos();
        renderizarCatalogo();
        if (detalhesJogoEl && detalhesJogoEl.dataset.id == id) detalhesJogoEl.style.display = 'none';
    }
};

const mostrarDetalhes = (id) => {
    const jogo = jogos.find(j => j.id === id);
    if (!jogo) return;

    detalhesJogoEl.innerHTML = `
        <h3>${jogo.titulo}</h3>
        <p><strong>Gênero:</strong> ${jogo.genero}</p>
        <p><strong>Plataformas:</strong> ${jogo.plataformas}</p>
        <p><strong>Ano de Lançamento:</strong> ${jogo.ano}</p>
        <p><strong>Descrição:</strong> ${jogo.descricao}</p>
        <div class="jogo-acoes"><button class="btn-editar" data-id="${jogo.id}">Editar Jogo</button></div>
    `;
    detalhesJogoEl.style.display = 'block';
    detalhesJogoEl.querySelector('.btn-editar').onclick = () => abrirModal(jogo);
};

const renderizarCatalogo = () => {
    if (!listaCatalogo) return;

    const tabelaJogos = listaCatalogo.querySelector('.tabela-jogos');
    tabelaJogos.innerHTML = '';
    contadorJogosEl.textContent = jogos.length;

    jogos.forEach(jogo => {
        const row = document.createElement('div');
        row.className = 'jogo-row';
        row.dataset.id = jogo.id;
        
        row.innerHTML = `
            <div class="jogo-info"><h4>${jogo.titulo}</h4><span>${jogo.genero} | ${jogo.ano}</span></div>
            <div class="jogo-acoes">
                <button class="btn-detalhes" data-id="${jogo.id}">Detalhes</button>
                <button class="btn-editar" data-id="${jogo.id}">Editar</button>
                <button class="btn-excluir" data-id="${jogo.id}">Excluir</button>
            </div>
        `;

        tabelaJogos.appendChild(row);
    });

    tabelaJogos.querySelectorAll('.btn-detalhes').forEach(button => button.onclick = (e) => mostrarDetalhes(parseInt(e.target.dataset.id)));
    tabelaJogos.querySelectorAll('.btn-editar').forEach(button => button.onclick = (e) => abrirModal(jogos.find(j => j.id === parseInt(e.target.dataset.id))));
    tabelaJogos.querySelectorAll('.btn-excluir').forEach(button => button.onclick = (e) => excluirJogo(parseInt(e.target.dataset.id)));
};

if (btnNovoJogo) btnNovoJogo.onclick = () => abrirModal(null);
if (btnNovoJogoHome) btnNovoJogoHome.onclick = () => abrirModal(null);
window.onclick = (event) => { if (event.target == modalCadastro) fecharModal(); };

document.addEventListener('DOMContentLoaded', () => {
    carregarJogos();
    if (listaCatalogo) renderizarCatalogo();
});