class pessoas {
    #salario
    constructor (nome, funcao, salario){
        this.nome = nome;
        this.funcao = funcao;
        this.#salario = salario;
    };
    verSalario = () => this.#salario
}

class aluno extends pessoas {
    falar = () => console.log(`Olá meu nome é ${this.nome} e eu sou ${this.funcao} e não tenho salário.`)
}

class professor extends pessoas {
    falar = () => console.log(`Olá meu nome é ${this.nome} e eu sou ${this.funcao} e meu salário é ${this.salario}.`)
}

class diretor extends pessoas {
    falar = () => console.log(`Olá meu nome é ${this.nome} e eu sou ${this.funcao} e meu salário é ${this.salario}.`)
}

class funcionario extends pessoas {
    falar = () => console.log(`Olá meu nome é ${this.nome} e eu sou ${this.funcao} e meu salário é ${this.salario}.`)
}

const paolla = new aluno ("Paolla", "aluno");
const raul = new professor ("Raul", "professor", 10000);
const marcos = new diretor ("Marcos Alves", "diretor", 26000);
const elisa = new funcionario ("Elisa", "funionário", 3000);

paolla.falar();
raul.falar();
marcos.falar();
elisa.falar();



