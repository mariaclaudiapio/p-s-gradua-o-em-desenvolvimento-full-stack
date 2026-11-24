// 1º método
var numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

var resultado = numeros.filter(elemento => elemento % 4 == 0);

console.log(resultado);

// 2º método
var numerosFiltrados = numeros.filter
(
    function(valor)
    {
        return valor > 5;
    }
);

console.log(numerosFiltrados);

// 3º método
function buscarValores(valor)
{
    return valor < 5;
}

var numerosEncontrados = numeros.filter(buscarValores);

console.log(numerosEncontrados);

// 4º método
var funcaoAnomima = numeros.filter
(
    (valor) => {return valor > 6;}        
);

console.log(funcaoAnomima);