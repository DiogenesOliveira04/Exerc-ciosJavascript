// =========================================================
//(Funções)
// =========================================================

// 1. Verificador de Idade e Habilitação
function podeDirigirOuHabilitacao(idade) {
    if (idade >= 18) {
        return "Pode ser habilitado(a)";
    } else {
        return "Ainda não pode";
    }
}

// 2. Determinar o Maior entre Três
function encontraMaiorEntreTres(a, b, c) {
    if (a >= b && a >= c) {
        return a;
    } else if (b >= a && b >= c) {
        return b;
    } else {
        return c;
    }
}

// 3. Classificador de Moedas
function classificarMoeda(valor) {
    if (valor === 0.01) return "Um Centavo";
    else if (valor === 0.05) return "Cinco Centavos";
    else if (valor === 0.10) return "Dez Centavos";
    else if (valor === 0.25) return "Vinte e Cinco Centavos";
    else if (valor === 0.50) return "Cinquenta Centavos";
    else if (valor === 1.00) return "Um Real";
    else return "Valor Desconhecido";
}

// 4. Verificador de Senha Forte
function senhaForte(senha) {
   
    if (senha.length > 8 && senha.includes("!")) { 
        return "Senha Forte";
    } else {
        return "Senha Fraca";
    }
}


// 5. Alerta de Temperatura
function checarTemperatura(temp) {
    if (temp < 10) {
        return "Alerta de Frio";
    } else if (temp >= 10 && temp <= 25) {
        return "Temperatura Ideal";
    } else {
        return "Alerta de Calor";
    }
}

// 6. Classificador de Dia da Semana (nomeDoDia)
function nomeDoDia(num) {
    switch (num) {
        case 1: return "Domingo";
        case 2: return "Segunda";
        case 3: return "Terça";
        case 4: return "Quarta";
        case 5: return "Quinta";
        case 6: return "Sexta";
        case 7: return "Sábado";
        default: return "Número Inválido";
    }
}

// 7. Tipo de Triângulo
function tipoTriangulo(l1, l2, l3) {
    if (l1 === l2 && l2 === l3) {
        return "Equilátero";
    } else if (l1 === l2 || l1 === l3 || l2 === l3) {
        return "Isósceles";
    } else {
        return "Escaleno";
    }
}

// 8. Gerador de Nome Completo
function gerarNomeCompleto(pessoa) {
    return pessoa.primeiroNome + " " + pessoa.sobrenome;
}

// 9. Calculadora Simples
function calculadora(a, b, operacao) {
    if (operacao === "+") {
        return a + b;
    } else if (operacao === "-") {
        return a - b;
    } else if (operacao === "*") {
        return a * b;
    } else if (operacao === "/") {
        // Cuidado com divisão por zero!
        if (b === 0) return "Erro: Divisão por zero!";
        return a / b;
    } else {
        return "Operação inválida";
    }
}

// 10. Verificador de Número Par ou Ímpar
function parOuImpar(num) {
    if (num % 2 === 0) {
        return "Par";
    } else {
        return "Ímpar";
    }
}

// =========================================================
// TESTES DAS FUNÇÕES 
// =========================================================

console.log("\n--- Testes das Funções ---");
console.log("--------------------------");

// Teste 1: Verificador de Idade e Habilitação
console.log("\n1. Verificador de Idade:");
console.log("Idade 20:", podeDirigirOuHabilitacao(20)); 
console.log("Idade 16:", podeDirigirOuHabilitacao(16)); 

// Teste 2: Determinar o Maior entre Três
console.log("\n2. Maior entre Três:");
console.log("Maior entre 5, 10, 3:", encontraMaiorEntreTres(5, 10, 3)); 
console.log("Maior entre 7, 2, 7:", encontraMaiorEntreTres(7, 2, 7));   

// Teste 3: Classificador de Moedas
console.log("\n3. Classificador de Moedas:");
console.log("Valor 0.25:", classificarMoeda(0.25));
console.log("Valor 1.00:", classificarMoeda(1.00));
console.log("Valor 0.07:", classificarMoeda(0.07));

// Teste 4: Verificador de Senha Forte
console.log("\n4. Verificador de Senha Forte:");
console.log("Senha 'minhasenha!':", senhaForte("minhasenha!")); 
console.log("Senha 'curta':", senhaForte("curta"));          

// Teste 5: Alerta de Temperatura
console.log("\n5. Alerta de Temperatura:");
console.log("Temperatura 5:", checarTemperatura(5));  
console.log("Temperatura 18:", checarTemperatura(18)); 
console.log("Temperatura 30:", checarTemperatura(30)); 

// Teste 6: Classificador de Dia da Semana
console.log("\n6. Classificador de Dia da Semana:");
console.log("Dia 1:", nomeDoDia(1));   
console.log("Dia 5:", nomeDoDia(5));
console.log("Dia 8:", nomeDoDia(8));   

// Teste 7: Tipo de Triângulo
console.log("\n7. Tipo de Triângulo:");
console.log("3, 3, 3:", tipoTriangulo(3, 3, 3));     
console.log("3, 3, 5:", tipoTriangulo(3, 3, 5));     
console.log("3, 4, 5:", tipoTriangulo(3, 4, 5));    

// Teste 8: Gerador de Nome Completo
console.log("\n8. Gerador de Nome Completo:");
const pessoa1 = { primeiroNome: "João", sobrenome: "Silva" };
console.log("Nome completo:", gerarNomeCompleto(pessoa1)); 

// Teste 9: Calculadora Simples
console.log("\n9. Calculadora Simples:");
console.log("10 + 5:", calculadora(10, 5, "+"));
console.log("20 - 7:", calculadora(20, 7, "-")); 
console.log("4 * 6:", calculadora(4, 6, "*"));  
console.log("10 / 2:", calculadora(10, 2, "/")); 
console.log("10 / 0:", calculadora(10, 0, "/")); 
console.log("5 ^ 2:", calculadora(5, 2, "^"));   

// Teste 10: Verificador de Número Par ou Ímpar
console.log("\n10. Verificador de Número Par ou Ímpar:");
console.log("Número 4:", parOuImpar(4)); 
console.log("Número 7:", parOuImpar(7)); 

console.log("\n--- Fim dos Testes ---");