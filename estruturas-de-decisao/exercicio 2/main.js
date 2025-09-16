//*Faça um script em JavaScript que solicite um número ao usuário e verifique se ele está entre 532 e 743.
let numero = prompt("Digite um número:");

numero = Number(numero);

if (numero >= 532 && numero <= 743) {
  console.log("O número está entre 532 e 743!");
} else {
  console.log("O número NÃO está entre 532 e 743!");
}