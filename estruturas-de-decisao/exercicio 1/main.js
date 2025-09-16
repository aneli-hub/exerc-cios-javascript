//*Faça um script em JavaScript que solicite um número ao usuário e verifique se ele é maior do que 10.

let numeros = prompt("Digite um número:");
numeros = Number(numeros);

if (numeros > 10) {
  console.log("O número é maior que 10!");
} else if (numeros === 10) {
  console.log("O número é igual a 10!");
} else {
  console.log("O número é menor que 10!");
}
