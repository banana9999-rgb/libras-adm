import { getAllPalavras, getPalavraByNome, deletePalavra } from './rotas/principal.js';
import { criar } from './utils/geradores.js';
import { mensagem } from './utils/mensagem.js';

document.addEventListener('DOMContentLoaded', async () => {
    const btnAdicionar = document.querySelector('.btn-adicionar');
    if (btnAdicionar) {
        btnAdicionar.addEventListener('click', () => {
            criar.MODAL('criar');
        });
    }

    await carregarListaPalavras();

    const inputPesquisa = document.getElementById('inputPesquisa');
    if (inputPesquisa) {
        let tempoEspera;

        inputPesquisa.addEventListener('input', (evento) => {
            clearTimeout(tempoEspera);
            let termoBusca = evento.target.value.trim();

            tempoEspera = setTimeout(async () => {
                if (termoBusca === '') {
                    await carregarListaPalavras();
                } else {
                    await pesquisarPalavras(termoBusca);
                }
            }, 400);
        });
    }
});

async function carregarListaPalavras() {
    let palavras = await getAllPalavras();
    renderizarLista(palavras);
}

async function pesquisarPalavras(nome) {
    const listaContainer = document.querySelector('.lista-palavras');

    while (listaContainer.firstChild) {
        listaContainer.removeChild(listaContainer.firstChild);
    }

    let palavrasEncontradas = await getPalavraByNome(nome);

    if (palavrasEncontradas && palavrasEncontradas.length > 0) {
        renderizarLista(palavrasEncontradas);
    } else {
        let msgVazia = criar.ELEMENTO('p', ['mensagem-vazia'], null);
        msgVazia.textContent = 'Nenhuma palavra encontrada.';
        listaContainer.appendChild(msgVazia);
    }
}

function renderizarLista(palavras) {
    const listaContainer = document.querySelector('.lista-palavras');

    while (listaContainer.firstChild) {
        listaContainer.removeChild(listaContainer.firstChild);
    }

    if (palavras) {
        palavras.forEach((palavra, index) => {
            let numeroSequencial = index + 1;
            const elementoDOM = criarItemPalavra(palavra, numeroSequencial);
            listaContainer.appendChild(elementoDOM);
        });
    }
}

function criarItemPalavra(dadosPalavra, numeroSequencial) {
    const divPalavra = criar.ELEMENTO('div', ['palavra', 'vidro'], null);

    const divVideoInfos = criar.ELEMENTO('div', ['videoInfos'], null);

    const divInfoTexto = criar.ELEMENTO('div', ['infoTexto'], null);
    const h3Id = criar.ELEMENTO('h3', [], null);
    h3Id.textContent = numeroSequencial;

    const h2Nome = criar.ELEMENTO('h2', [], null);
    h2Nome.textContent = dadosPalavra.nome;

    divInfoTexto.appendChild(h3Id);
    divInfoTexto.appendChild(h2Nome);

    const divControles = criar.ELEMENTO('div', ['controlesItem'], null);

    const btnEditar = criar.ELEMENTO('button', ['btn-acao', 'btn-editar'], null);
    btnEditar.setAttribute('title', 'Editar');
    const iconeEditar = criar.ELEMENTO('i', ['fa-solid', 'fa-pen'], null);
    btnEditar.appendChild(iconeEditar);

    const btnExcluir = criar.ELEMENTO('button', ['btn-acao', 'btn-excluir'], null);
    btnExcluir.setAttribute('title', 'Excluir');
    const iconeExcluir = criar.ELEMENTO('i', ['fa-solid', 'fa-trash'], null);
    btnExcluir.appendChild(iconeExcluir);

    const iconeExpansao = criar.ELEMENTO('i', ['fa-solid', 'fa-chevron-down', 'icone-expansao'], null);

    divControles.appendChild(btnEditar);
    divControles.appendChild(btnExcluir);
    divControles.appendChild(iconeExpansao);

    divVideoInfos.appendChild(divInfoTexto);
    divVideoInfos.appendChild(divControles);
    divPalavra.appendChild(divVideoInfos);

    const divContainerVideo = criar.ELEMENTO('div', ['containerVideo'], null);
    const divVideoWrapper = criar.ELEMENTO('div', ['videoWrapper'], null);
    const iframe = criar.ELEMENTO('iframe', [], null);
    iframe.setAttribute('frameborder', '0');
    iframe.setAttribute('allowfullscreen', 'true');
    iframe.src = dadosPalavra.video;

    divVideoWrapper.appendChild(iframe);
    divContainerVideo.appendChild(divVideoWrapper);
    divPalavra.appendChild(divContainerVideo);

    divPalavra.addEventListener('click', () => {
        const estaAtiva = divPalavra.classList.toggle('ativa');

        if (!estaAtiva) {
            const urlAtual = iframe.src;
            iframe.src = urlAtual;
        }
    });

    btnEditar.addEventListener('click', (evento) => {
        evento.stopPropagation();
        criar.MODAL('editar', dadosPalavra.id);
    });

    btnExcluir.addEventListener('click', async (evento) => {
        evento.stopPropagation();

        mensagem.PERGUNTA(`Tem certeza que deseja excluir a palavra "${dadosPalavra.nome}"? Essa ação não pode ser desfeita.`, [
            {
                texto: 'Cancelar',
                acao: () => { }
            },
            {
                texto: 'Sim, excluir!',
                classe: 'btnConfirmarExclusao',
                acao: async () => {
                    let sucesso = await deletePalavra(dadosPalavra.id);
                    if (sucesso) {
                        divPalavra.remove();
                        mensagem.CRIAR('sucesso', 'Palavra excluida.');
                        carregarListaPalavras();
                    } else {
                        mensagem.CRIAR('erro', 'Falha ao excluir.');
                    }
                }
            }
        ]);
    });

    return divPalavra;
}

document.addEventListener('fullscreenchange', function () {
    
    if (document.fullscreenElement) {
        if (screen.orientation && screen.orientation.lock) {
            screen.orientation.lock('landscape').catch(function (erro) {
                console.warn(erro);
            });
        }
    } 

    if (!document.fullscreenElement) {
        if (screen.orientation && screen.orientation.unlock) {
            screen.orientation.unlock();
        }
    }
});

const btnInfo = document.getElementById('btnInfo');
if (btnInfo) {
    btnInfo.addEventListener('click', () => {
        criar.MODAL_INFO();
    });
}