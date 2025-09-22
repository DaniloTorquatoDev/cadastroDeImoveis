let imoveis = [];
let opcao = "";

do {
    opcao = prompt(`Bem-vindo ao cadastro de imóveis!
        Imoveis cadastrados: ${imoveis.length}
        Escolha uma opção:
        1. Cadastrar um imóvel
        2. Mostrar imóveis cadastrados
        3. Sair`);

        switch (opcao){
            case '1':
                let imovel = {};
                imovel.propietario = prompt("Qual o nome do proprietário do imóvel?");
                imovel.quartos = prompt("Quantos quartos tem o imóvel?");
                imovel.banheiros = prompt("Quantos banheiros tem o imóvel?");
                imovel.garagem = prompt("O imóvel possui garagem? (Sim/Não)"); 
                imoveis.push(imovel);
                break;
            case '2':
            if (imoveis.length !== 0){ {
                let todosImoveis = "";

                for (let i = 0; i < imoveis.length; i++){  
                    todosImoveis +=`${i+ 1}º imóvel :`;             
                    todosImoveis+= `\nProprietário: ${imoveis[i].propietario}`;
                    todosImoveis += `\nQuartos: ${imoveis[i].quartos}`;
                    todosImoveis += (`\nBanheiros: ${imoveis[i].banheiros}`);
                    todosImoveis += (`\nPossui garagem? ${imoveis[i].garagem}\n\n`);                   
               }
               alert(todosImoveis);
            }
            } else {
                alert("Nenhum imóvel cadastrado.");
            }
                break;
                case '3':
                alert("Encerrando...");
                break;
        
            default:
                alert("Opção inválida.");
                break;
        }
} while (opcao !== "3");
