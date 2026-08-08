/**
 * Objeto responsável por gerenciar as mensagens flutuantes do sistema.
 */
export const mensagem = {
    
    /**
     * Cria e exibe uma nova mensagem (Toast) no canto da tela.
     * @param {('sucesso'|'alerta'|'erro')} tipo - Define o tipo da mensagem.
     * @param {string} texto - O texto principal que será exibido.
     */
    CRIAR: function(tipo, texto) {
        let container = document.querySelector('.containerMensagens');

        if (!container) {
            container = document.createElement('div');
            container.classList.add('containerMensagens');
            document.body.appendChild(container);
        }

        let quantidadeMensagens = container.querySelectorAll('.mensagem').length;

        let divMensagem = document.createElement('div');
        divMensagem.classList.add('mensagem');

        let icone = document.createElement('i');
        icone.classList.add('fa-solid');

        if (tipo === 'sucesso') {
            divMensagem.classList.add('borda-sucesso');
            icone.classList.add('fa-circle-check', 'cor-sucesso');
        } 
        
        if (tipo === 'alerta') {
            divMensagem.classList.add('borda-alerta');
            icone.classList.add('fa-triangle-exclamation', 'cor-alerta');
        } 
        
        if (tipo === 'erro') {
            divMensagem.classList.add('borda-erro');
            icone.classList.add('fa-circle-xmark', 'cor-erro');
        }

        let pTexto = document.createElement('p');
        pTexto.textContent = texto;

        divMensagem.appendChild(icone);
        divMensagem.appendChild(pTexto);
        container.appendChild(divMensagem);

        setTimeout(function() {
            divMensagem.classList.add('mostrar');
        }, 10);

        let tempoParaSumir = 4000;

        if (quantidadeMensagens > 0) {
            tempoParaSumir = tempoParaSumir + (quantidadeMensagens * 1500);
        }

        setTimeout(function() {
            divMensagem.classList.remove('mostrar');
            divMensagem.classList.add('esconder');

            setTimeout(function() {
                divMensagem.remove();
            }, 400);
            
        }, tempoParaSumir);
    },

    ESCONDER_TODAS: function() {
        let container = document.querySelector('.containerMensagens');
        
        if (container) {
            let todasMensagens = container.querySelectorAll('.mensagem');
            
            if (todasMensagens.length > 0) {
                for (let i = 0; i < todasMensagens.length; i++) {
                    let divAtual = todasMensagens[i];
                    
                    divAtual.classList.remove('mostrar');
                    divAtual.classList.add('esconder');

                    setTimeout(function() {
                        divAtual.remove();
                    }, 400);
                }
            }
        }
    },

    /**
     * Cria e exibe uma pergunta flutuante com botões de escolha no canto da tela.
     * @param {string} texto - A pergunta ou descrição.
     * @param {Array} opcoes - Array de objetos com {texto, classe, acao}.
     */
    PERGUNTA: function(texto, opcoes) {
        document.body.classList.add('travar-fundo');
        let container = document.querySelector('.containerMensagens');

        if (!container) {
            container = document.createElement('div');
            container.classList.add('containerMensagens');
            document.body.appendChild(container);
        }

        let divMensagem = document.createElement('div');
        divMensagem.classList.add('mensagem', 'caixaPergunta');

        let divCabecalho = document.createElement('div');
        divCabecalho.classList.add('cabecalhoPergunta');

        let icone = document.createElement('i');
        icone.classList.add('fa-solid', 'fa-circle-question');

        let spanTitulo = document.createElement('span');
        spanTitulo.textContent = 'Confirmação';

        divCabecalho.appendChild(icone);
        divCabecalho.appendChild(spanTitulo);
        divMensagem.appendChild(divCabecalho);
        let pTexto = document.createElement('p');
        pTexto.classList.add('textoPergunta');
        pTexto.textContent = texto;
        divMensagem.appendChild(pTexto);
        let divBotoes = document.createElement('div');
        divBotoes.classList.add('botoesMensagemColuna');

        if (opcoes) {
            if (opcoes.length > 0) {
                for (let i = 0; i < opcoes.length; i++) {
                    let opcao = opcoes[i];
                    
                    let btn = document.createElement('button');
                    btn.textContent = opcao.texto;
                    btn.classList.add('btnMensagemOpcao');
                    
                    if (opcao.classe) {
                        btn.classList.add(opcao.classe);
                    }

                    btn.addEventListener('click', function() {
                        if (typeof opcao.acao === 'function') {
                            opcao.acao();
                        }

                        divMensagem.classList.remove('mostrar');
                        divMensagem.classList.add('esconder');
                        
                        setTimeout(function() {
                            divMensagem.remove();
                            
                            if (!document.querySelector('.modal-overlay')) {
                                document.body.classList.remove('travar-fundo');
                            }
                        }, 400);
                    });

                    divBotoes.appendChild(btn);
                }
            }
        }

        divMensagem.appendChild(divBotoes);
        container.appendChild(divMensagem);

        setTimeout(function() {
            divMensagem.classList.add('mostrar');
        }, 10);
    }
};