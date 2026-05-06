let opcao
do {
    opcao = Number(prompt("selecione umas das opçoes: 1 - coloque o produto \ 2 - lista de produtos \ 3 - sair"));
    
 switch (opcao) {
    
 case 1:
    // usuário voltou ao menu inicial
    break;

case 2:
    // usuário continua navegando no menu
    break;

case 3:
    alert("sistema encerrado");
    break;
default:
    alert("opcao invalida");

  }

} while (opcao !== 3);