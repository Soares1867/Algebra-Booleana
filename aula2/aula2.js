/*
-leitura do documento
-pegar o numero que esta na base (espacinho pequeno de cima)
-então pegar o numero que esta na base (espacinho pequeno que esta em baixo)
-Assim sabera que logica usar(onde eu replico o codigo em C)
*/

// Captura o visor (retorna um único elemento)
const base_atual = document.getElementById('base-atual');
const base_transformada = document.getElementById('base-transformada');

//aqui esta num-decimal, sei qu epode ser que a base atual não seja a decimal, mas não vale a pena mudar o nome da variavel
const caixaNumDecimal = document.getElementById('num-decimal');
const caixaResultado = document.getElementById('resultado-binario');

//Criar o "vigia" que roda a função sempre que o usuário digitar algo
//addEventListener (espetando o evento, que no caso é um input)
caixaNumDecimal.addEventListener('input', function() {
    
    // Pegar os valores atuais das caixinhas
    let base_entrada = base_atual.value;
    let base_saida = base_transformada.value;
    let numero = caixaNumDecimal.value;
    // Criamos uma variável de texto vazia para juntar os números
    let resultadoFinal = "";

    //codigo c
    //10 para 2
    if (base_entrada==10 && base_saida==2){
        let a = [];
        let posicao=0;
        let resto;

        while(numero>0){
            resto=numero%2;
            numero=Math.floor(numero/2);  //divisão inteira igual ao 
            a[posicao]=resto;
            posicao++;
        }

        

        

        for (let i = posicao - 1; i >= 0; i--) {
            resultadoFinal = resultadoFinal + a[i]; // Vai grudando os números um no outro
        }

        // Substitui o printf! Manda o resultado direto para a caixa verde do HTML
        caixaResultado.textContent = resultadoFinal;

        //Para tirar a palavra resutado cinza do resultado e colcar em preto o valor, olaceholder só tem em input, como ele é um span, tive que improvisar
        caixaResultado.classList.remove('texto-placeholder');
        caixaResultado.style.color = 'black';
    }



    //2 para 10
    if (base_entrada==2 && base_saida==10){
        let b=[];
        let posicao=0;
        let soma=0;
        let g; 
    
        posicao=0;
        while (numero>0){
            b[posicao]=numero%10;  //note que o numero vai ser colocado no vetor de forma ao contraria
            numero=Math.floor(numero/10); //110   011
            posicao++;
        }

        for(g=0; g<posicao; g++){
            if (b[g]==1){
                soma+=Math.pow(2,g);
            }
        }

         caixaResultado.textContent = soma;

         //Para tirar a palavra resutado cinza do resultado e colcar em preto o valor, olaceholder só tem em input, como ele é um span, tive que improvisar
        caixaResultado.classList.remove('texto-placeholder');
        caixaResultado.style.color = 'black';
    }

});
