import { insertPalavra, updatePalavra, getPalavraById } from '../rotas/principal.js';
import { uploadVideoParaCloudinary } from './cloudnary.js';
import { mensagem } from './mensagem.js';

/**
 * Objeto responsável por agrupar métodos de criação e manipulação do DOM.
 */
export const criar = {
    ELEMENTO: function (tipo, classes, id) {
        const elemento = document.createElement(tipo);

        if (classes) {
            for (let i = 0; i < classes.length; i++) {
                if (classes[i]) {
                    elemento.classList.add(classes[i]);
                }
            }
        }

        if (id) {
            elemento.id = id;
        }

        return elemento;
    },

    MODAL: async function (modo, idPalavra) {
        document.body.classList.add('travar-fundo');
        let modalExistente = document.getElementById('modalFormulario');
        if (modalExistente) {
            modalExistente.remove();
        }

        let tituloTexto = "Adicionar Palavra";
        let textoBotaoAcao = "Criar";
        let valorNomeAtual = "";
        let valorVideoAtual = "";

        if (modo === 'editar') {
            tituloTexto = "Editar Palavra";
            textoBotaoAcao = "Editar";

            let dadosPalavra = await getPalavraById(idPalavra);

            if (dadosPalavra) {
                valorNomeAtual = dadosPalavra.nome;
                valorVideoAtual = dadosPalavra.video;
            }
        }

        let urlVideoFinal = valorVideoAtual;

        let overlay = this.ELEMENTO('div', ['modal-overlay'], 'modalFormulario');
        let modal = this.ELEMENTO('div', ['modal', 'vidro'], null);
        overlay.appendChild(modal);

        let header = this.ELEMENTO('div', ['modal-header'], null);
        let titulo = this.ELEMENTO('h2', [], 'modalTitulo');
        titulo.textContent = tituloTexto;

        let btnFechar = this.ELEMENTO('button', ['btn-fechar'], 'btnFecharModal');
        btnFechar.setAttribute('title', 'Fechar');

        let iconeFechar = this.ELEMENTO('i', ['fa-solid', 'fa-xmark'], null);
        btnFechar.appendChild(iconeFechar);

        header.appendChild(titulo);
        header.appendChild(btnFechar);
        modal.appendChild(header);

        let body = this.ELEMENTO('div', ['modal-body'], null);

        let groupNome = this.ELEMENTO('div', ['input-group'], null);
        let labelNome = this.ELEMENTO('p', ['input-titulo'], null);
        labelNome.textContent = 'Nome da Palavra';

        let inputNome = this.ELEMENTO('input', [], 'inputNome');
        inputNome.type = 'text';
        inputNome.setAttribute('placeholder', 'Escreva a palavra');
        inputNome.setAttribute('autocomplete', 'off');
        inputNome.value = valorNomeAtual;

        groupNome.appendChild(labelNome);
        groupNome.appendChild(inputNome);
        body.appendChild(groupNome);

        let groupVideo = this.ELEMENTO('div', ['input-group'], null);
        let labelVideo = this.ELEMENTO('p', ['input-titulo'], null);
        labelVideo.textContent = 'Escolha o vídeo com o sinal da palavra.';
        if (modo === 'editar') {
            labelVideo.textContent = 'Alterar o vídeo do sinal da palavra.';
        }

        let uploadArea = this.ELEMENTO('div', ['upload-area'], null);
        let iconeVideo = this.ELEMENTO('i', ['fa-solid', 'fa-file-video'], null);
        let textoUpload = this.ELEMENTO('p', [], null);
        textoUpload.textContent = 'Escolha um vídeo';

        let inputVideo = this.ELEMENTO('input', ['input-file-hidden'], 'inputVideo');
        inputVideo.type = 'file';
        inputVideo.setAttribute('accept', 'video/*');

        uploadArea.appendChild(iconeVideo);
        uploadArea.appendChild(textoUpload);
        uploadArea.appendChild(inputVideo);

        groupVideo.appendChild(labelVideo);
        groupVideo.appendChild(uploadArea);
        body.appendChild(groupVideo);

        modal.appendChild(body);

        let footer = this.ELEMENTO('div', ['modal-footer'], null);
        let btnCancelar = this.ELEMENTO('button', ['btn-secundario'], 'btnCancelarModal');
        btnCancelar.textContent = 'Cancelar';

        let btnAcao = this.ELEMENTO('button', ['btn-primario'], 'btnSalvarModal');
        btnAcao.textContent = textoBotaoAcao;

        footer.appendChild(btnCancelar);
        footer.appendChild(btnAcao);
        modal.appendChild(footer);

        document.body.appendChild(overlay);

        uploadArea.addEventListener('click', function () {
            inputVideo.click();
        });

        inputVideo.addEventListener('change', function () {
            if (inputVideo.files.length > 0) {
                textoUpload.textContent = `Vídeo selecionado: ${inputVideo.files[0].name}`;
                textoUpload.classList.add('status-info');
                iconeVideo.className = 'fa-solid fa-check-circle';
                iconeVideo.classList.add('status-info');
            } else {
                textoUpload.textContent = 'Clique aqui para escolher um vídeo';
                textoUpload.classList.remove('status-info');
                iconeVideo.className = 'fa-solid fa-file-video';
                iconeVideo.classList.remove('status-info');
            }
        });

        function fecharModal() {
            overlay.classList.add('oculta');
            
            setTimeout(() => {
                overlay.remove();
                document.body.classList.remove('travar-fundo');
            }, 350);
        }

        btnFechar.addEventListener('click', fecharModal);
        btnCancelar.addEventListener('click', fecharModal);

        overlay.addEventListener('click', function (evento) {
            if (evento.target === overlay) {
                fecharModal();
            }
        });

        btnAcao.addEventListener('click', async function () {
            btnAcao.classList.add('btn-desativado');

            let nomeDigitado = inputNome.value.trim();
            
            if (nomeDigitado === "") {
                mensagem.CRIAR('erro', 'Por favor digite uma palavra.');
                btnAcao.classList.remove('btn-desativado');
                return;
            }

            let arquivo = inputVideo.files[0];

            if (arquivo) {
                mensagem.CRIAR('alerta', 'Enviando...');

                let urlGerada = await uploadVideoParaCloudinary(arquivo);

                if (urlGerada) {
                    urlVideoFinal = urlGerada;
                }

                if (!urlGerada) {
                    mensagem.CRIAR('erro', 'Erro ao enviar o vídeo');
                    btnAcao.classList.remove('btn-desativado');
                    return;
                }
            }

            if (modo === 'criar') {
                if (urlVideoFinal === "") {
                    mensagem.CRIAR('erro', 'Por favor selecione um vídeo');
                    btnAcao.classList.remove('btn-desativado');
                    return;
                }
            }

            let palavraObj = {
                nome: nomeDigitado,
                video: urlVideoFinal
            };

            if (modo === 'criar') {
                let sucesso = await insertPalavra(palavraObj);
                if (sucesso) {
                    fecharModal();
                    mensagem.CRIAR('sucesso', 'Palavra adicionada!');
                    setTimeout(() => window.location.reload(), 1500);
                }
                if (!sucesso) {
                    mensagem.CRIAR('erro', 'Erro ao salvar');
                    btnAcao.classList.remove('btn-desativado');
                }
            }

            if (modo === 'editar') {
                palavraObj.id = idPalavra;
                let sucesso = await updatePalavra(palavraObj);
                if (sucesso) {
                    fecharModal();
                    mensagem.CRIAR('sucesso', 'Palavra atualizada!');
                    setTimeout(() => window.location.reload(), 1500);
                }
                if (!sucesso) {
                    btnAcao.classList.remove('btn-desativado');
                }
            }
        });
    },
    MODAL_INFO: function () {
        document.body.classList.add('travar-fundo');

        let modalExistente = document.getElementById('modalInfoApp');
        if (modalExistente) {
            modalExistente.remove();
        }

        let overlay = this.ELEMENTO('div', ['modal-overlay'], 'modalInfoApp');
        let modal = this.ELEMENTO('div', ['modal', 'vidro'], null);
        overlay.appendChild(modal);

        let header = this.ELEMENTO('div', ['modal-header'], null);
        let titulo = this.ELEMENTO('h2', [], null);
        titulo.textContent = 'Sobre o Projeto';

        let btnFechar = this.ELEMENTO('button', ['btn-fechar'], null);
        btnFechar.setAttribute('title', 'Fechar');
        let iconeFechar = this.ELEMENTO('i', ['fa-solid', 'fa-xmark'], null);
        btnFechar.appendChild(iconeFechar);

        header.appendChild(titulo);
        header.appendChild(btnFechar);
        modal.appendChild(header);

        let body = this.ELEMENTO('div', ['modal-body'], null);
        let pInfo = this.ELEMENTO('p', ['texto-creditos'], null);
        pInfo.innerHTML = `Desenvolvedor: <span>Gabriel</span><br>Versão: <span>1.0.0</span>`;
        
        body.appendChild(pInfo);
        modal.appendChild(body);

        let footer = this.ELEMENTO('div', ['modal-footer'], null);
        let btnOk = this.ELEMENTO('button', ['btn-primario'], null);
        btnOk.textContent = 'Fechar';
        
        footer.appendChild(btnOk);
        modal.appendChild(footer);

        document.body.appendChild(overlay);

        function fecharModal() {
            overlay.classList.add('oculta');
            setTimeout(() => {
                overlay.remove();
                if (!document.querySelector('.modal-overlay')) {
                    document.body.classList.remove('travar-fundo');
                }
            }, 350);
        }

        btnFechar.addEventListener('click', fecharModal);
        btnOk.addEventListener('click', fecharModal);
        overlay.addEventListener('click', function (evento) {
            if (evento.target === overlay) {
                fecharModal();
            }
        });
    }
};