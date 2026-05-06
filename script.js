let soma = 0;
let quantidade = 0;
let entrada;

do {
     entrada =  Number(prompt('digite um valor'));
   
    if(!isNaN (entrada) && entrada !== 0) {
        soma += entrada;
        quantidade += 1;
 
        }
    } while (entrada !== 0);

    let media = soma / quantidade;
    
alert(`quantidade de números digitados: ${quantidade};soma dos números: ${soma}; média dos números: ${media}`);