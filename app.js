let numeroSecreto;
let tentativas = 1;
let dificuldade;
let tamanhoDificuldade;


function dificuldadeJogo(){
    dificuldade = prompt("Selecione a dificuldade: 1 - Facil, 2 - Medio, 3 - Dificil, 4 - Customizado");
    if(dificuldade == 1){
        tamanhoDificuldade = 10;
        return tamanhoDificuldade;
    }else if(dificuldade == 2){
        tamanhoDificuldade = 100;
        return tamanhoDificuldade;
    }else if(dificuldade == 3){
        tamanhoDificuldade = 1000;
        return tamanhoDificuldade;
    }else if(dificuldade == 4){
        tamanhoDificuldade = prompt("Insira o numero maximo do jogo")
        return tamanhoDificuldade;
    }
}

function exibirTextoNaTela(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
}

function exibirMensagemInicial(){
    exibirTextoNaTela("h1", "Jogo Secreto");
    exibirTextoNaTela("p", `Escolha um numero entre 1 e ${tamanhoDificuldade}`);
}

dificuldadeJogo();
numeroSecreto = gerarNumeroAleatorio();
exibirMensagemInicial();


function verificarChute(){
    let chute = document.querySelector('input').value;
    if(chute == numeroSecreto){
        exibirTextoNaTela("h1", "ACERTOU !!");
        let palavraTentativa= tentativas > 1 ? "tentavivas" : "tentativa";
        let mensagemTentativas = `Descobriu o numero secreto com ${tentativas} ${palavraTentativa}`;
        exibirTextoNaTela("p", mensagemTentativas);
        document.getElementById("reiniciar").removeAttribute("disabled")
    } else {
        if(chute > numeroSecreto){
            exibirTextoNaTela("p", "O numero secreto é menor");
        }
        else{
            exibirTextoNaTela("p", "O numero secreto é maior");
        }
        tentativas++;
        limparCampo();
    }

}
function gerarNumeroAleatorio(){
    return parseInt(Math.random() * tamanhoDificuldade + 1); 
}

function limparCampo(){
    chute = document.querySelector("input");
    chute.value = "";
}

function reiniciarJogo(){
    dificuldadeJogo();
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById("reiniciar").setAttribute("disabled", true);
    
}

