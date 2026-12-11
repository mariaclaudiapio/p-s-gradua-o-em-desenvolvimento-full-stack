var filho = {
    nome: "Harry",
    sobrenome: "Potter"
}

console.log(filho.sobrenome);

var mae = new Object();
mae.nome = "Lílian";
mae.sobrenome = "Evans Potter";

mae.falarNome = function()
{
    console.log("O nome da mãe é " + this.nome);
}

mae.falarNome();

function criarPai(nome, sobrenome)
{
    return{nome, sobrenome};
}

var pai = criarPai("James", "Potter");

console.log(pai);

function multiplicar(primeiroValor, segundoValor)
{
    return primeiroValor * segundoValor;
}

var resultado = multiplicar(2, 3);

console.log("O resultado é " + resultado + ".");

