//*Faça um script em JavaScript que solicite uma senha ao usuário e verifique se ela é igual a uma string armazenada em uma variável no seu código

let usuario = prompt("Digite sua senha:");    
usuario = Number(usuario);

if (usuario >= 18) {
  console.log("Acesso permitido!");
} else {
  console.log("Acesso negado!");
}