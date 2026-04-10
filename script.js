let nomeProduto;
let precoProduto;
let total;

const parcelas = document.querySelector(".parcelas");
const pagamentoSelect = document.getElementById("pagamento");

function adicionar() {
    let carrinho = document.querySelector(".carrinho");

    if (carrinho.style.display == "block") {
        carrinho.style.display = "none";
    }
    else {
        carrinho.style.display = "block";
    }


    let imagemProduto;
    let pedido = document.querySelector("input[name = 'produto']:checked");

    switch (pedido.value) {
        case "100":
            nomeProduto = "Tradicional";
            precoProduto = 15;
            break;
        case "101":
            nomeProduto = "Nutella";
            precoProduto = 18;
            break;
        case "102":
            nomeProduto = "Red velvet";
            precoProduto = 17.50;
            break;
        case "103":
            nomeProduto = "Kinder Bueno";
            precoProduto = 21;
            break;
        case "104":
            nomeProduto = "Pão de Mel";
            precoProduto = 19.50;
            break;
        case "105":
            nomeProduto = "Maracujá";
            precoProduto = 17;
            break;
        case "106":
            nomeProduto = "Pistache";
            precoProduto = 20.90;
            break;
        case "107":
            nomeProduto = "Caramelo Salgado";
            precoProduto = 20;
            break;
        case "108":
            nomeProduto = "Torta de Limão";
            precoProduto = 17.50;
            break;

    }

    let quantidade = document.getElementById("quantidade").value;

    document.querySelector(".produto").innerHTML = `Produto: ${nomeProduto} <br> Preço: R$ ${precoProduto.toFixed(2)} <br> Quantidade: ${quantidade}`;

    total = precoProduto * quantidade;
    document.querySelector(".valor").innerHTML = `Total: R$${total.toFixed(2)}`;


}

function comprar() {

    let pagamentoBox = document.querySelector(".pagamentoBox");

    if (pagamentoBox.style.display == "block") {
        pagamentoBox.style.display = "none";
    }
    else {
        pagamentoBox.style.display = "block";
    }
}


function selecionarPagamento() {
   
    const parcelasBox = document.querySelector(".parcelasBox");
    if (pagamentoSelect.value === "cartaoCredito") {
        parcelasBox.style.display = "block";
        parcelas.focus();
    }else{
        parcelasBox.style.display = "none";
    }
}

function finalizar() {

    let resultado = document.querySelector(".resultado");
    let valorParcelas;
    if (resultado.style.display == "block") {
        resultado.style.display = "none";
    }
    else {
        resultado.style.display = "block";
    }

    if (pagamentoSelect.value === "cartaoCredito") {
        valorParcelas = total / parcelas.value;
    }

    let textoResultado = document.getElementById("texto-resultado");
    textoResultado.innerHTML = `Produto: ${nomeProduto} <br> 
                                Total: R$${total.toFixed(2)} <br> 
                                Pagamento: ${pagamentoSelect.options[pagamentoSelect.selectedIndex].text} <br>
                                ${pagamentoSelect.value === "cartaoCredito" ? `Parcelas: ${parcelas.value}x de R$${valorParcelas.toFixed(2)}` : ""}`;

}



    
