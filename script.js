let num = Number(prompt("digite um numero que eu calculo a tabuada de 1 a 10"));
let mensagem = "";

for (let i = 1; i < 11; i++) {
    mensagem = `${mensagem}\n ${num} * ${i} = ${i * num}`;

    
}

alert(mensagem);