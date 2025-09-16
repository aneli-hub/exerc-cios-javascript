
//*Para uma pessoa realizar um consórcio em um banco, é necessário que ela tenha 18 anos ou mais e possua renda mensal de 2 (dois) salários mínimos. Faça um script em JavaScript que solicite a idade e a renda mensal do usuário e exiba a mensagem se ele está apto ou não realizar um consórcio

let idade = prompt("Digite sua idade:");
idade = Number(idade);

let renda = prompt("Digite sua renda mensal:");
renda = Number(renda);  

if (idade >= 18 && renda >= 2500) {
  console.log("Empréstimo aprovado!");
} else {
  console.log("Empréstimo negado!");
}
