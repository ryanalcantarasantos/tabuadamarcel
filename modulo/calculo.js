/******************************************************
 * objetivo arquivo responsavel somente pelos calculos matematicos
 * data 20/02/26
 * autor ryan
 * versao 1.0
 **********************************************************/

//touppercase retorna string em maiusculo tolowercase retorna string em minusculo
//exemplo de função anonima
//função para calcular as 4 operações matematicas
const calcular = function(numero1, numero2, operador){
    let valor1 = Number(numero1)
    let valor2 = Number(numero2)
    let operadorMatematico = String(operador).toUpperCase()

    let resultado = false

    //processamento
   // if(operadorMatematico == 'SOMAR'){
   //     resultado = valor1 + valor2
   // }else if(operadorMatematico == 'SUBTRAIR'){
   //     resultado = valor1 - valor2
   // }else if(operadorMatematico == 'MULTIPLICAR'){
   //     resultado = valor1 * valor2
   // }else if(operadorMatematico == 'DIVIDIR'){
   //     resultado = valor1 / valor2
   // }else{
   //     return false
   // }

switch (operadorMatematico) {
    case 'SOMAR':
        resultado = somar(valor1, valor2)
        
        break;
    case 'SUBTRAIR':
        resultado = subtrair(valor1, valor2)
        break;
    case 'MULTIPLICAR':
        resultado = multiplicar(valor1 , valor2)
        break;
    case 'DIVIDIR':
        resultado = dividir(valor1, valor2)            
        break;
}

    //saida
   return resultado

}

//funcao em seta
const somar = (numero1, numero2) => Number(numero1) + Number(numero2)
const subtrair = (numero1, numero2) => Number(numero1) - Number(numero2)
const multiplicar = (numero1, numero2) => Number(numero1) * Number(numero2)
const dividir = (numero1, numero2) => Number(numero1) / Number(numero2)

module.exports = {
    calcular,
    somar,
    subtrair,
    multiplicar,
    dividir
}