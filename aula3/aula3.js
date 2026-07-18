// Captura os elementos do HTML (Seus objetos/caixinhas)
const entradaAI = document.getElementById('entradaA');
const entradaBI = document.getElementById('entradaB');
const caixaResultadoI = document.getElementById('resultadoY'); // Lembre de usar o id="resultadoY" na caixinha verde do HTML!

// Criamos a função com a SUA lógica de decisão
function LogicaOR() {
    // Lemos os valores ATUAIS das caixinhas bem no momento do clique/mudança
    let A = entradaAI.value;
    let B = entradaBI.value;

    if (A == "1" || B == "1") {
        caixaResultadoI.textContent = "1";
    } else {
        caixaResultadoI.textContent = "0";
    }
}

// Colocamos os vigias certos para escutar a mudança ('change') nas duas entradas
//porque não input? O imputé melhor para alterações digitada, sendo que aqui a alteração é a que ja esta disponivel (2 apenas onde voce escolhe uma)
entradaAI.addEventListener('change', LogicaOR);
entradaBI.addEventListener('change', LogicaOR);






// Captura os elementos do HTML (Seus objetos/caixinhas)
const entradaAII = document.getElementById('entradaA2');
const entradaBII = document.getElementById('entradaB2');
const caixaResultadoII = document.getElementById('resultadoY2'); // Lembre de usar o id="resultadoY" na caixinha verde do HTML!


// Criamos a função com a SUA lógica de decisão
function LogicaAND() {
    // Lemos os valores ATUAIS das caixinhas bem no momento do clique/mudança
    let A = entradaAII.value;
    let B = entradaBII.value;

    if (A == "1" && B == "1") {
        caixaResultadoII.textContent = "1";
    } else {
        caixaResultadoII.textContent = "0";
    }
}

// Colocamos os vigias certos para escutar a mudança ('change') nas duas entradas
//porque não input? O imputé melhor para alterações digitada, sendo que aqui a alteração é a que ja esta disponivel (2 apenas onde voce escolhe uma)
entradaAII.addEventListener('change', LogicaAND);
entradaBII.addEventListener('change', LogicaAND);





// Captura os elementos do HTML (Seus objetos/caixinhas)
const entradaUnica = document.getElementById('entradaUnica');
const caixaResultadoIII = document.getElementById('resultadoY3'); // Lembre de usar o id="resultadoY" na caixinha verde do HTML!


// Criamos a função com a SUA lógica de decisão
function LogicaNOT() {
    // Lemos os valores ATUAIS das caixinhas bem no momento do clique/mudança
    let A = entradaUnica.value;

    if (A == "1") {
        caixaResultadoIII.textContent = "0";
    } else {
        caixaResultadoIII.textContent = "1";
    }
}

// Colocamos os vigias certos para escutar a mudança ('change') nas duas entradas
//porque não input? O imputé melhor para alterações digitada, sendo que aqui a alteração é a que ja esta disponivel (2 apenas onde voce escolhe uma)
entradaUnica.addEventListener('change', LogicaNOT);




// Captura os elementos do HTML (Seus objetos/caixinhas)

function verificarRespostaLinha(linhaAtual) {
    // linhaAtual[0] = Select A | linhaAtual[1] = Select B | linhaAtual[2] = Select C
    let A = linhaAtual[0].value;
    let B = linhaAtual[1].value;
    let C = linhaAtual[2].value;
    let selectSaida = linhaAtual[3];

    // linhaAtual[3] = O select de SAÍDA que o usuário alterou
    let respostaUsuario = selectSaida.value;

    // 1. O sistema calcula qual seria a resposta correta de verdade (Lógica OR)
    let respostaCorreta = (A === "1" || B === "1" || C === "1") ? "1" : "0"; //algo como 1 se tiver algum 1, senão é 0

    // 2. Comparamos a resposta do usuário com a correta para dar o sinal
    if (respostaUsuario === respostaCorreta) {//=== é de bom tom, porque o js fica convertendo coisa automaticamente, e as vezes da erro, o === faz ele comparar exatamente
        // Sinal de Certo: Fundo verde e texto preto
        selectSaida.style.backgroundColor = "#61dfc2"; 
        selectSaida.style.color = "#111111";
    } else {
        // Sinal de Errado: Fundo vermelho fofo pastel e texto branco
        selectSaida.style.backgroundColor = "#e05c5c"; 
        selectSaida.style.color = "#ffffff";
    }
}

// 🔄 Loop para buscar as 8 linhas do seu HTML e colar os vigias
for (let i = 1; i <= 8; i++) {
    
    const elementoA = document.getElementById(`linha${i}-A`);
    const elementoB = document.getElementById(`linha${i}-B`);
    const elementoC = document.getElementById(`linha${i}-C`);
    const elementoSaida = document.getElementById(`linha${i}-saida`);

    const linha_atual = [elementoA, elementoB, elementoC, elementoSaida];

    // Agora o vigia monitora a mudança em QUALQUER um dos seletores (A, B, C ou Saída)
    // Se o usuário mudar as entradas depois de já ter respondido, o sistema corrige o sinal na hora!
    for (let j = 0; j <= 3; j++) {
        linha_atual[j].addEventListener('change', function() {
            verificarRespostaLinha(linha_atual);
        });
    }
}

