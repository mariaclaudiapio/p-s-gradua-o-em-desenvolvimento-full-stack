/* Faça um algoritmo que possa receber o valor de um produto e que escreva o novo
    valor tendo em vista que o desconto foi de 9% */

let produto = 1000;
let desconto = 9;

let produtoDescontado = produto - (produto * (desconto / 100));

console.log("O valor do produto com desconto é: " + produtoDescontado + ".");