// ========================================================
// 🦾 GERADOR DINÂMICO DE TABELA INTERATIVA (COM SELECTS)
// ========================================================

const selectOperador = document.getElementById('select-operador');
const selectEntradas = document.getElementById('select-entradas');
const containerTabela = document.getElementById('container-tabela');

// 🔒 Controla a trava do NOT para aceitar apenas 1 entrada
function gerenciarTrancaNot() {
    if (selectOperador.value === "NOT") {
        if (!document.querySelector('option[value="1"]')) {
            const opcaoNot = document.createElement('option');
            opcaoNot.value = "1";
            opcaoNot.textContent = "1 Entrada (A)";
            selectEntradas.insertBefore(opcaoNot, selectEntradas.firstChild);
        }
        selectEntradas.value = "1";
        selectEntradas.disabled = true;
    } else {
        selectEntradas.disabled = false;
        const opcaoNot = document.querySelector('option[value="1"]');
        if (opcaoNot) opcaoNot.remove();
        if (selectEntradas.value === "1") selectEntradas.value = "2";
    }
}

// 📐 Monta a estrutura da tabela com os mesmos IDs e classes que você já usa
function gerarTabelaInterativa() {
    gerenciarTrancaNot();

    const operador = selectOperador.value;
    const numEntradas = parseInt(selectEntradas.value);
    const letrasColunas = ["A", "B", "C", "D"].slice(0, numEntradas);
    const totalLinhas = Math.pow(2, numEntradas);

    // Início do container da tabela
    let html = `<div class="tabela-verdade">`;
    
    // 1. Gera o Cabeçalho dinamicamente
    html += `<div class="cabecalho-tabela">`;
    letrasColunas.forEach(letra => {
        html += `<span class="titulo-coluna">${letra}</span>`;
    });
    html += `<span class="titulo-coluna">SAÍDA</span>`;
    html += `</div>`;

    // 2. Gera as Linhas com os Selects Binários
    for (let i = 0; i < totalLinhas; i++) {
        html += `<div class="linha-valores" data-linha="${i + 1}">`;
        html += `<div class="grupo-entradas">`;
        html += `<span class="numero-linha">${i + 1}</span>`;

        // Cria os selects de entrada (A, B, C...) com os IDs corretos (ex: linha1-A)
        for (let j = numEntradas - 1; j >= 0; j--) {
            let letraAtual = letrasColunas[numEntradas - 1 - j];
            let bitPadrao = (i >> j) & 1; // Calcula a sequência binária padrão (000, 001, 010...)

            html += `
                <select id="linha${i + 1}-${letraAtual}" class="seletor-tabela">
                    <option value="0" ${bitPadrao === 0 ? 'selected' : ''}>0</option>
                    <option value="1" ${bitPadrao === 1 ? 'selected' : ''}>1</option>
                </select>
            `;
        }
        html += `</div>`;

        // Cria o grupo de saída com o select de resposta do usuário
        html += `
            <div class="grupo-saida">
                <select id="linha${i + 1}-saida" class="seletor-saida-tabela">
                    <option value="" disabled selected>?</option>
                    <option value="0">0</option>
                    <option value="1">1</option>
                </select>
            </div>
        `;
        html += `</div>`;
    }

    html += `</div>`;
    containerTabela.innerHTML = html;

    // 3. ATIVA OS VIGIAS NAS NOVAS LINHAS CRIADAS
    atribuirVigiasTabela(totalLinhas);
}

// 🔄 Liga os Event Listeners em cada linha criada dinamicamente
function atribuirVigiasTabela(totalLinhas) {
    for (let i = 1; i <= totalLinhas; i++) {
        const elementoA = document.getElementById(`linha${i}-A`);
        const elementoB = document.getElementById(`linha${i}-B`);
        const elementoC = document.getElementById(`linha${i}-C`);
        const elementoD = document.getElementById(`linha${i}-D`); // Suporte para até 4 entradas
        const elementoSaida = document.getElementById(`linha${i}-saida`);

        // Filtra elementos válidos (caso tenha menos de 4 entradas)
        const elementosExistentes = [elementoA, elementoB, elementoC, elementoD].filter(el => el !== null);
        const linha_atual = [...elementosExistentes, elementoSaida];

        // Vigia de mudança nos selects da linha (Validação instantânea)
        linha_atual.forEach(elemento => {
            elemento.addEventListener('change', function() {
                verificarRespostaLinha(linha_atual);
            });
        });

        // Vigia de clique na linha para espelhar no processador gráfico
        const divLinhaInteira = document.querySelector(`.linha-valores[data-linha="${i}"]`);
        if (divLinhaInteira) {
            divLinhaInteira.addEventListener('click', function() {
                verificarRespostaLinha(linha_atual);
            });
        }
    }
}

// 🧠 Sua função de validação adaptada para o modo dinâmico
function verificarRespostaLinha(linhaAtual) {
    // Captura o último elemento do array, que sempre será o select de saída
    let selectSaida = linhaAtual[linhaAtual.length - 1];
    let respostaUsuario = selectSaida.value;

    // Coleta os valores de todas as entradas presentes na linha
    let valoresEntradas = [];
    for (let i = 0; i < linhaAtual.length - 1; i++) {
        valoresEntradas.push(parseInt(linhaAtual[i].value));
    }

    const operador = selectOperador.value;
    let respostaCorreta = "0";

    // Faz o cálculo real do gabarito baseado nas entradas ativas
    if (operador === "AND") {
        respostaCorreta = valoresEntradas.includes(0) ? "0" : "1";
    } else if (operador === "OR") {
        respostaCorreta = valoresEntradas.includes(1) ? "1" : "0";
    } else if (operador === "NOT") {
        respostaCorreta = valoresEntradas[0] === 0 ? "1" : "0";
    }

    // Se o usuário ainda não escolheu uma resposta, mantém a cor original
    if (respostaUsuario === "") return;

    // Aplica a validação de cor (Verde para acerto, Vermelho para erro)
    if (respostaUsuario === respostaCorreta) {
        selectSaida.style.backgroundColor = "#61dfc2"; 
        selectSaida.style.color = "#111111";
    } else {
        selectSaida.style.backgroundColor = "#e05c5c"; 
        selectSaida.style.color = "#ffffff";
    }
}

// Ativa os gatilhos nos dropdowns principais
selectOperador.addEventListener('change', gerarTabelaInterativa);
selectEntradas.addEventListener('change', gerarTabelaInterativa);

// Inicializa a tabela padrão (3 entradas OR) ao abrir a página
gerarTabelaInterativa();