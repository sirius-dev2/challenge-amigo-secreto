let amigos = [];
let amigoSecreto;

function adicionarAmigo(){
    let amigo = document.querySelector('input').value;
    if(amigo != ''){
        amigos.push(amigo);
    } else {
        window.alert('Por favor, insira um nome.');
    }
    limparCampo();
    atualizarLista();
}

function atualizarLista(){
    let ulListaDeAmigos = document.getElementById('listaAmigos');
    ulListaDeAmigos.innerHTML = '';
    for(var i = 0; i < amigos.length; i++){
        let li = document.createElement('li');
        li.innerHTML = amigos[i];
        ulListaDeAmigos.appendChild(li);
    }
}

function sortearAmigo(){
    let quantidadeAmigos = amigos.length;
    let indiceAmigoSecreto = Math.floor(Math.random() * quantidadeAmigos);
    let resultado = document.getElementById('resultado');
    resultado.innerHTML = `O amigo secreto sorteado é: ${amigos[indiceAmigoSecreto]}`;
}

function limparCampo(){
    document.querySelector('input').value = '';
}