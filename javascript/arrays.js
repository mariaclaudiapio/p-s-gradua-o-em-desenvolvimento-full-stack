var valores = [8, 1, 7, 2, 9];

console.log(valores[2]);

for (var pos = 0; pos < valores.length; pos++)
    console.log("Posicao: " + valores[pos]);

var carros = [];
carros[0] = "Volvo";
carros[1] = "Jeep";

var motos = new Array("BMW", "Yamaha", "Honda");

// Cálculo da média de todos os números de um array
var soma = 0;

for (var pos = 0; pos < valores.length; pos++)
    soma += valores[pos]; // soma cada posição do array

var media = soma / valores.length;

console.log(media);

// Métodos de arrays
console.log("Array 'carros' invertido: " + carros.reverse());

console.log(valores);

var retirado = valores.shift(); // retira o último elemento de um array

console.log(valores);

console.log("Posição do número 9: " + valores.indexOf(9));

valores.push(10);

console.log(valores);

valores.splice(0, 2, 3, 4);

console.log(valores);

valores.unshift(24);

console.log(valores);

// slice
var pessoa = ["Eduardo", "Joana", "Wallace", "Rosana"];
var gerente = ["Davi", "Manuela"];
var pessoas1 = pessoa.slice(0, 2);

console.log(pessoa);
console.log(pessoas1);

var empresa = pessoa.concat(gerente);

console.log(empresa);

