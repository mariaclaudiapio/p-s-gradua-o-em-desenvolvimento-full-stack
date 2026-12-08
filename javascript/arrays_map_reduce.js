var numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

var num = numeros.map(function(valor) {
    return valor * 2;
});

console.log(num);

var funcionarios = [
    {nome: "Luiz", idade: 62},
    {nome: "Davi", idade: 22},
    {nome: "Arthur", idade: 18},
    {nome: "Lucas", idade: 70},
]

nomes = funcionarios.map(pessoa => pessoa.nome);
console.log(nomes);

var soma = 0;
for(var i = 0; i < numeros.length; i++)
{
    soma += numeros[i];
}
console.log(soma);

var somaReduce = numeros.reduce(function (soma, numero) {
    return soma + numero;
}, 0);
console.log(somaReduce);

