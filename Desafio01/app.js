let titulo = document.querySelector('h1');
titulo.innerHTML = 'Hora do Desafio';

function clique(){
    console.log('Botão foi clicado');
}

function alerta(){
    alert('Eu Amo JS');
}

function cidade(){
    let nomeCidade = prompt('Qual o nome de uma cidade do Brasil? ');
    alert(`Estive em ${nomeCidade} e lembrei de você!`);
}

function soma(){
    let valor1 = Number(prompt('Digite o primeiro número: '));
    let valor2 = Number(prompt('Digite o segundo número: '));
    let resultado = valor1 + valor2;

    alert(`a soma de ${valor1} + ${valor2} = ${resultado}`);
}