class Pessoa
{
    constructor(nome, sobrenome)
    {
        this.nome = nome;
        this.sobrenome = sobrenome;
    }

    falar()
    {
        console.log("Olá, meu nome é " + this.nome + " " + this.sobrenome + "."); 
    }

}

maria = new Pessoa("Maria Cláudia", "Pio Ramos");
maria.falar();