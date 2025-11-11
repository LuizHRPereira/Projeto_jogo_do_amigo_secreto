let amigos = [];

function adicionar(){
    let amigo = document.getElementById('nome-amigo');  
    if( amigo.value ==''){                                      // testa para ver se tem algo escrito no campo antes de adicionar na lista
        alert("Inclua um nome antes de continuar");
        return;                                                 //caso não tenha algo no campo ele finaliza a função e não executa o restante
    }

    if(amigos.includes(amigo.value)){                              // testa a variavel amigo para ver se existe alguém com esse nome no array amigos
        alert('O nome ja foi adicionado, inclua o sobrenome para diferenciar');
        return;
    }

    let lista = document.getElementById('lista-amigos');

    amigos.push(amigo.value);

    if( lista.textContent == ''){
        lista.textContent = amigo.value;
    }else{
        lista.textContent = lista.textContent + ', ' + amigo.value;
    }

    amigo.value = '';
}

function sortear(){
    if(amigos.length <= 3)    {                                 // checa para ver se tem pelo menos 4 elementos no array antes de sortear
        alert("Adicione pelo menos quatro amigos");
        return;
    }
    embaralha(amigos);
    let sorteio = document.getElementById('lista-sorteio');
    for (let i = 0; i < amigos.length; i++) {
        if (i == amigos.length - 1) {
            sorteio.innerHTML = sorteio.innerHTML + amigos[i] +' --> ' +amigos[0] + '<br/>';
        } else {
            sorteio.innerHTML = sorteio.innerHTML + amigos[i] +' --> ' +amigos[i + 1] + '<br/>';
        }       
    }
}

function embaralha(lista) {

    for (let indice = lista.length; indice; indice--) {

        const indiceAleatorio = Math.floor(Math.random() * indice);

        // atribuição via destructuring
        [lista[indice - 1], lista[indiceAleatorio]] = 
            [lista[indiceAleatorio], lista[indice - 1]];
    }
}

function reiniciar(){
    amigos = [];
    document.getElementById('lista-amigos').innerHTML = '';
    document.getElementById('lista-sorteio').innerHTML = '';

}