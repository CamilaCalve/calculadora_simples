function calcular(){
    let num1 = parseFloat(document.getElementById('num1').value); //cria variavel num1 e pega o valor do input com id num1 e converte para float
    let num2 = parseFloat(document.getElementById('num2').value);
    let resultado = document.querySelector("#resultado"); //pega o elemento com id resultado e armazena na variavel resultado

    let operacao = document.getElementById('operacao').value; //pega o valor do select com id operacao e armazena na variavel operacao

    if (operacao == '+') {
        let soma = num1 + num2;
        resultado.innerHTML = `O resultado é: ${soma}`;
    } else if (operacao == '-') {
        let subtracao = num1 - num2;
        resultado.innerHTML = `O resultado é: ${subtracao}`;
    } else if (operacao == '*') {
        let multiplicacao = num1 * num2;
        resultado.innerHTML = `O resultado é: ${multiplicacao}`;
    } else if (operacao == "/") {  
        if (num2 !== 0) {
            let divisao = num1 / num2
            resultado.innerHTML = `O resultado é: ${divisao}`;
        } else {
            resultado.innerHTML = "Erro: divisão por zero!"
        }
    } 
}   
