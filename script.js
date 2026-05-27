// ==========================================
// UNIVERSIDADE FEDERAL RURAL DA AMAZÔNIA
// CURSO DE SISTEMAS DE INFORMAÇÃO
// DISCIPLINA: DESENVOLVIMENTO WEB
// LISTA DE EXERCÍCIOS - JAVASCRIPT
// ==========================================

// --- Questão 01: Área do Triângulo ---
function questao01() {
    let base = parseFloat(prompt("Q1 - Digite a base do triângulo:"));
    let altura = parseFloat(prompt("Q1 - Digite a altura do triângulo:"));
    let area = (base * altura) / 2;
    alert("A área do triângulo é: " + area);
    console.log("A área do triângulo é:", area);
}

// --- Questão 02: Celsius para Fahrenheit ---
function questao02() {
    let celsius = parseFloat(prompt("Q2 - Digite a temperatura em Celsius:"));
    let fahrenheit = (celsius * 9 / 5) + 32;
    alert(celsius + "°C é igual a " + fahrenheit + "°F");
    console.log(celsius + "°C é igual a " + fahrenheit + "°F");
}

// --- Questão 03: Fahrenheit para Celsius ---
function questao03() {
    let fahrenheit = parseFloat(prompt("Q3 - Digite a temperatura em Fahrenheit:"));
    let celsius = (fahrenheit - 32) * 5 / 9;
    alert(fahrenheit + "°F é igual a " + celsius.toFixed(2) + "°C");
    console.log(fahrenheit + "°F é igual a " + celsius.toFixed(2) + "°C");
}

// --- Questão 04: Conversor Escolhido pelo Usuário ---
function questao04() {
    let temp = parseFloat(prompt("Q4 - Digite a temperatura:"));
    let opcao = prompt("Q4 - Para qual unidade deseja converter? (C para Celsius / F para Fahrenheit):").toUpperCase();
    if (opcao === 'F') {
        let f = (temp * 9 / 5) + 32;
        alert("Resultado: " + f + "°F");
    } else if (opcao === 'C') {
        let c = (temp - 32) * 5 / 9;
        alert("Resultado: " + c.toFixed(2) + "°C");
    } else {
        alert("Opção inválida!");
    }
}

// --- Questão 05: Verificador de Número Primo ---
function questao05() {
    let numero = parseInt(prompt("Q5 - Digite um número inteiro:"));
    let ehPrimo = true;
    if (numero <= 1) {
        ehPrimo = false;
    } else {
        for (let i = 2; i < numero; i++) {
            if (numero % i === 0) {
                ehPrimo = false;
                break;
            }
        }
    }
    if (ehPrimo) {
        alert(numero + " é um número primo.");
    } else {
        alert(numero + " não é um número primo.");
    }
}

// --- Questão 06: Primos entre 1 e N ---
function questao06() {
    let n = parseInt(prompt("Q6 - Digite um número inteiro N:"));
    let primosEncontrados = [];
    for (let i = 2; i <= n; i++) {
        let primo = true;
        for (let j = 2; j < i; j++) {
            if (i % j === 0) {
                primo = false;
                break;
            }
        }
        if (primo) primosEncontrados.push(i);
    }
    alert("Números primos entre 1 e " + n + ": " + primosEncontrados.join(", "));
    console.log("Primos encontrados:", primosEncontrados);
}

// --- Questão 07: Cálculo do Fatorial ---
function questao07() {
    let n = parseInt(prompt("Q7 - Digite um número para calcular o fatorial:"));
    let resultado = 1;
    for (let i = 1; i <= n; i++) {
        resultado *= i;
    }
    alert("O fatorial de " + n + " é " + resultado);
    console.log("Fatorial de " + n + ":", resultado);
}

// --- Questão 08: Par ou Ímpar ---
function questao08() {
    let numero = parseInt(prompt("Q8 - Digite um número inteiro:"));
    if (numero % 2 === 0) {
        alert(numero + " é PAR.");
    } else {
        alert(numero + " é ÍMPAR.");
    }
}

// --- Questão 09: Contador de Maioridade ---
function questao09() {
    let maiores = 0, menores = 0;
    while (true) {
        let nome = prompt("Q9 - Digite o nome (ou 'sair' para encerrar):");
        if (nome.toLowerCase() === 'sair') break;
        let idade = parseInt(prompt("Q9 - Digite a idade de " + nome + ":"));
        if (idade >= 18) maiores++; else menores++;
    }
    let mensagem = "Total de maiores: " + maiores + "\nTotal de menores: " + menores;
    alert(mensagem);
    console.log(mensagem);
}

// --- Questão 10: Estatísticas de Números Inteiros ---
function questao10() {
    let soma = 0, contador = 0, maior = null, menor = null;
    while (true) {
        let num = parseInt(prompt("Q10 - Digite um número inteiro (ou 0 para sair):"));
        if (num === 0) break;
        soma += num;
        contador++;
        if (maior === null || num > maior) maior = num;
        if (menor === null || num < menor) menor = num;
    }
    if (contador > 0) {
        let media = soma / contador;
        let resultado = `Soma: ${soma}\nMédia: ${media.toFixed(2)}\nMaior: ${maior}\nMenor: ${menor}`;
        alert(resultado);
        console.log(resultado);
    } else {
        alert("Nenhum número válido foi digitado.");
    }
}

// ==========================================
// MENU PRINCIPAL DE EXECUÇÃO
// ==========================================
let escolha = prompt("Digite o número da questão que deseja executar (de 1 a 10):");

switch (escolha) {
    case "1": questao01(); break;
    case "2": questao02(); break;
    case "3": questao03(); break;
    case "4": questao04(); break;
    case "5": questao05(); break;
    case "6": questao06(); break;
    case "7": questao07(); break;
    case "8": questao08(); break;
    case "9": questao09(); break;
    case "10": questao10(); break;
    default: alert("Opção inválida! Digite um número de 1 a 10.");
}