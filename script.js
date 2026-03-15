/*pega todos os elementos que têm a classe .colecoes*/
const elementos = document.querySelectorAll(".animar");

/* Essa função será executada quando o usuário rolar a página.*/
function animarScroll(){
    /*Pega a altura da tela */
    const alturaTela = window.innerHeight * 0.85;

    elementos.forEach(function(elemento){

        const posicaoElemento = elemento.getBoundingClientRect().top;

        if(posicaoElemento < alturaTela){
            elemento.classList.add("ativo");
        }

    });

}

window.addEventListener("scroll", animarScroll);