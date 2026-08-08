
const rotaBase = "https://api-libras-kappa.vercel.app";

export async function getAllPalavras() {
    let url = `${rotaBase}/v1/dicionario/palavra/`;

    try {
        let response = await fetch(url);
        if (response.ok) {
            let respostaAPI = await response.json();

            if (respostaAPI.response && respostaAPI.response.palavra) {
                if (respostaAPI.response.palavra.length > 0) {
                    return respostaAPI.response.palavra;
                } else {
                    console.warn("A API não retornou nada.");
                    return false;
                }
            }

        } else {
            console.error("Ops algo aconteceu.");
            return false;
        }
    } catch (error) {
        console.error("Ops algo aconteceu.");
        return false;
    }
}

export async function getPalavraById(id) {
    let url = `${rotaBase}/v1/dicionario/palavra/${id}`;

    try {
        let response = await fetch(url);
        if (response.ok) {
            let respostaAPI = await response.json();

            if (respostaAPI.response && respostaAPI.response.palavra) {
                if (respostaAPI.response.palavra.length > 0) {
                    return respostaAPI.response.palavra[0];
                } else {
                    console.warn("A API não retornou nada.");
                    return false;
                }
            }

        } else {
            console.error("Ops algo aconteceu.");
            return false;
        }
    } catch (error) {
        console.error("Ops algo aconteceu.");
        return false;
    }
}
export async function getPalavraByNome(nome) {
    let url = `${rotaBase}/v1/dicionario/palavra/nome?nome=${nome}`;

    try {
        let response = await fetch(url);
        if (response.ok) {
            let respostaAPI = await response.json();

            if (respostaAPI.response && respostaAPI.response.palavra) {
                if (respostaAPI.response.palavra.length > 0) {
                    return respostaAPI.response.palavra;
                } else {
                    console.warn("A API não retornou nada.");
                    return false;
                }
            }

        } else {
            console.error("Ops algo aconteceu.");
            return false;
        }
    } catch (error) {
        console.error("Ops algo aconteceu.");
        return false;
    }
}

export async function insertPalavra(palavra) {
    let url = `${rotaBase}/v1/dicionario/palavra/`;
    try {
        let response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(palavra)
        });

        if (response.ok) {
            return true;
        } else {
            console.warn("Não foi possivel iserir a palavra.")
            return false;
        }
    } catch (error) {
        console.error("ops algo aconteceu.");
        return false;
    }
}

export async function updatePalavra(palavra) {
    let url = `${rotaBase}/v1/dicionario/palavra/${palavra.id}`;
    
    try {
        let response = await fetch(url, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(palavra)
        });

        if (response.ok) {
            return true;
        } else {
            console.warn("Não foi possivel atualizar a palavra.")
            return false;
        }
    } catch (error) {
        console.error("ops algo aconteceu.");
        return false;
    }
}

export async function deletePalavra(id) {
    let url = `${rotaBase}/v1/dicionario/palavra/${id}`;
    try {
        let response = await fetch(url, {
            method: 'DELETE'
        });
        if (response.ok) {
            return true;
        } else {
            return false;
        }
    } catch (error) {
        return false;
    }
}