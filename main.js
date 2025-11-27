function Pessoa (nome, idade) {
    this.nome = nome;
    this.idade = idade;
    this.dizIdade = function() {
        console.log(`${this.nome} tem ${this.idade} anos`);
    }
}

function Funcionario (nome, idade, cargo, salario) {
    this.cargo = cargo;
    let _salario = salario;

    Pessoa.call(this, nome, idade);

    this.dizCargo = function () {
        console.log(`${this.nome} tem o cargo de ${this.cargo}`);
    }
}

const funcionario1 = new Funcionario('Maria', 28, 'Engenheira', 5000);
const funcionario2 = new Funcionario('João', 35, 'Gerente', 7000);
const funcionario3 = new Funcionario('Ana', 38, 'RH', 6000);

function Estudante (nome, idade, curso) {
    this.curso = curso;

    Pessoa.call(this, nome, idade);

    this.dizCurso = function () {
        console.log(`${this.nome} faz o curso de ${this.curso}`);
    }
} 

const estudante1 = new Estudante('Paulo', 20, 'Veterinária');
const estudante2 = new Estudante('Isadora', 21, 'Arquitetura');
const estudante3 = new Estudante('Raul', 23, 'Fotografia');

funcionario1.dizIdade();
funcionario2.dizCargo();
estudante2.dizCurso();