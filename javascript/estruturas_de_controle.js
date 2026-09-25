// if else
var pais = "Brasil";

if (pais != "Brasil")
{
    console.log("Você é estrangeiro.");
}
else
{
    console.log("Você é brasileiro.");
}

var idade = 17;

if (idade < 16)
    console.log("Você ainda não pode votar.");
else if (idade >= 18 && idade < 70)
    console.log("Você é obrigado a votar.");
else
    console.log("O seu voto é facultativo.");

// switch
let dia = 8;

switch(dia)
{
    case 1:
        console.log("Domingo");
        break;
    case 2:
        console.log("Segunda-feira");
        break;
    case 3:
        console.log("Terça-feira");
        break;
    case 4:
        console.log("Quarta-feira");
        break;
    case 5:
        console.log("Quinta-feira");
        break;
    case 6:
        console.log("Sexta-feira");
        break;
    case 7:
        console.log("Sábado");
        break;
    default:
        console.log("Valor inválido.");    
}