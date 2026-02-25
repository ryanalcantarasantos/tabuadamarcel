/************************************************************************
 * objetivo arquivo responsavel por gerar tabuada utilizando while e for
 * data 25/02/26
 * autor ryan
 * versao 1.0
 ************************************************************************/

//import da biblioteca operacoes mat
const calculosMatematicos = require('./calculo')

const gerarTabuadaWhile = function(tabuada){
    let tab = Number(tabuada)
    let cont = 0
    let resultado

    while(cont <= 10){

        // processamento
        resultado = calculosMatematicos.multiplicar(tab, cont)
        console.log(tab + 'x' + cont + '=' + resultado)

        //cont = cont +1
        //cont++
        cont +=1
    }    
}

const gerarTabuadaFor = function(tabuada){
    let tab = Number(tabuada)
    let resultado

    for(let cont = 0; cont<=10; cont++){

        // processamento
        resultado = calculosMatematicos.multiplicar(tab, cont)
        console.log(tab + 'x' + cont + '=' + resultado)

    }    
}


gerarTabuadaFor(3)