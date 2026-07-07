// ========================================================
// 🦾 GERADOR DINÂMICO DE TABELA VERDADE GABARITADA (FIXA)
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

// 📐 Monta a estrutura da tabela 100% fixa com os resultados corretos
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

    // 2. Gera as Linhas
    for (let i = 0; i < totalLinhas; i++) {
        html += `<div class="linha-valores" data-linha="${i + 1}">`;
        html += `<div class="grupo-entradas">`;
        html += `<span class="numero-linha">${i + 1}</span>`;

        let valoresEntradas = [];

        // Cria as entradas fixas (Spans Azuis) e armazena os bits para o cálculo
        for (let j = numEntradas - 1; j >= 0; j--) {
            let letraAtual = letrasColunas[numEntradas - 1 - j];
            let bitPadrao = (i >> j) & 1;
            valoresEntradas.push(bitPadrao);

            html += `
                <span id="linha${i + 1}-${letraAtual}" class="seletor-tabela">
                    ${bitPadrao}
                </span>
            `;
        }
        html += `</div>`;

        // 🔥 CALCULA O GABARITO DA LINHA EM TEMPO DE EXECUÇÃO
        let respostaCorreta = "0";
        if (operador === "AND") {
            respostaCorreta = valoresEntradas.includes(0) ? "0" : "1";
        } else if (operador === "OR") {
            respostaCorreta = valoresEntradas.includes(1) ? "1" : "0";
        } else if (operador === "NOT") {
            respostaCorreta = valoresEntradas[0] === 0 ? "1" : "0";
        }

        // Cria o grupo de saída fixo (Span Verde) com o resultado lógico perfeito
        html += `
            <div class="grupo-saida">
                <span id="linha${i + 1}-saida" class="seletor-saida-tabela">
                    ${respostaCorreta}
                </span>
            </div>
        `;
        html += `</div>`;
    }

    html += `</div>`;
    containerTabela.innerHTML = html;
}

// Ativa os gatilhos nos dropdowns principais para remontar a tabela se o operador mudar
selectOperador.addEventListener('change', gerarTabelaInterativa);
selectEntradas.addEventListener('change', gerarTabelaInterativa);

// Inicializa a tabela gabaritada ao abrir a página
gerarTabelaInterativa();