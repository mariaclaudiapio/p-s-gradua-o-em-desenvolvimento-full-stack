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

