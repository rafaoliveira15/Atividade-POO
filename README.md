# Sistema de Pessoas — Programação Orientada a Objetos (JS e PHP)

[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
[![PHP](https://img.shields.io/badge/PHP-777BB4?style=for-the-badge&logo=php&logoColor=white)](https://www.php.net/)
[![POO](https://img.shields.io/badge/POO-Programação%20Orientada%20a%20Objetos-blue?style=for-the-badge)

---

## Descrição

Projeto educacional desenvolvido para demonstrar conceitos de **Programação Orientada a Objetos (POO)** utilizando duas linguagens: **JavaScript** e **PHP**.

O sistema simula diferentes tipos de pessoas dentro de um ambiente institucional, como alunos, professores, diretores e funcionários, aplicando conceitos como **herança, encapsulamento e polimorfismo**.

---

## Objetivo

Este projeto tem como finalidade:

- Aplicar conceitos de Programação Orientada a Objetos
- Trabalhar com **classes e herança**
- Demonstrar **encapsulamento (atributos privados)**
- Utilizar **polimorfismo através de métodos**
- Comparar implementação em **JavaScript e PHP**

---

## Estrutura do Projeto

```
📁 sistema-poo
│
├── Atividadejs.js   → Implementação em JavaScript
└── Atividadephp.php → Implementação em PHP
```

---

## Conceitos Aplicados

### Classe Base

A classe `pessoas` representa a estrutura principal do sistema, contendo:

- Nome
- Função
- Salário (privado)

### Encapsulamento

O salário é protegido:

- Em JavaScript usando `#salario`
- Em PHP usando `private $salario`

Acesso feito através do método:

```javascript
verSalario()
```

---

### Herança

As classes abaixo herdam de `pessoas`:

- aluno
- professor
- diretor
- funcionario

---

### Polimorfismo

Cada classe possui seu próprio método `falar()`, com comportamentos diferentes.

Exemplo:

```javascript
falar = () => console.log(`Olá meu nome é ${this.nome}...`)
```

---

## Implementação em JavaScript

O código utiliza:

- Classes modernas (ES6)
- Atributo privado com `#`
- Arrow functions
- Instanciação de objetos

Exemplo de criação:

```javascript
const raul = new professor("Raul", "professor", 10000);
```

Saída esperada:

```
Olá meu nome é Raul e eu sou professor e meu salário é 10000
```

---

## Implementação em PHP

O código utiliza:

- Classes com `public` e `private`
- Construtor `__construct`
- Métodos para acesso ao salário
- Instanciação de objetos

Exemplo:

```php
$mago = new professor ("Raul", "Professor", 10200);
```

Saída esperada:

```
Olá meu nome é Raul e eu sou um Professor e meu salário é 10200
```

---

## Comparação entre JavaScript e PHP

| Conceito | JavaScript | PHP |
|--------|-----------|-----|
| Encapsulamento | `#salario` | `private $salario` |
| Método construtor | `constructor()` | `__construct()` |
| Saída | `console.log()` | `echo` |
| Herança | `extends` | `extends` |

---

## Funcionalidades

- Criação de diferentes tipos de pessoas  
- Exibição de informações personalizadas  
- Controle de acesso ao salário  
- Simulação de papéis dentro de uma organização  

---

## Como Executar

### JavaScript

1. Abra o arquivo:
```
Atividadejs.js
```
2. Execute no navegador (console) ou Node.js

---

### PHP

1. Abra o arquivo:
```
Atividadephp.php
```
2. Execute em um servidor local (XAMPP, WAMP ou similar)

---

## Aprendizados

Durante o desenvolvimento deste projeto é possível compreender:

- Diferença entre linguagens na implementação de POO
- Importância do encapsulamento
- Uso de herança para reutilização de código
- Organização de sistemas orientados a objetos

---

## Autora

**Rafaela Oliveira** 💙

Estudante de Desenvolvimento de Sistemas  
