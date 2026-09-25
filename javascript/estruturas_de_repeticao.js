// for in
var carros = 
[
    {modelo: "Audio A3", marca: "Audi", ano: 2020},
    {modelo: "Compass", marca: "Jeep", ano: 2021}
]

for (let caracteristicas in carros)
{
    console.log(carros[caracteristicas]);
}

// for of (para extrair uma propriedade específica)
for (let carro of carros)
    console.log(carro.modelo);

// while
i = 0;

while (i < 10)
{
    console.log("O número é: " + i);
    i++;
}

// do while
var t = 1;

do
{
    console.log(t);
    t++;
} while (t > 5 && t < 10)