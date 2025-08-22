// Função de saudação personalizado para o cliente
const saudar = (nome) => "Olá, " + nome + " , Seja Bem vinda(o)!";
    
// Função para calcular o subtotal do pedido (preço unitario x quantidade)
function calcularSubtotal(precoUnitario, quantidade) {
    let subtotal = precoUnitario * quantidade;
    return subtotal;
}

// Função que aplica desconto
const calcularDesconto = (valor, percentual) =>  valor - (valor * (percentual/100));


// Função que calcula taxa de entrega
const calcularEntrega = (distancia) => distancia * 2;


// Função para calcular o pedido conforme dados das outras funções
function calcularPedido() {
    let nome = document.getElementById("nome").value;
    let preco = document.getElementById("preco").value;
    let quantidade = document.getElementById("quantidade").value;
    let distancia = document.getElementById("distancia").value;
    let desconto = document.getElementById("desconto").value;

    let subtotal = calcularSubtotal(preco, quantidade);

    let valorComDesconto = calcularDesconto(subtotal, desconto);

    let taxaEntrega = calcularEntrega(distancia);

    let totalFinal = valorComDesconto + taxaEntrega;

    document.getElementById("resultado").innerHTML = `
        <p>${saudar(nome)}</p>
        <p>Valor do Produto: R$ ${subtotal.toFixed(2)}</p>
        <p>Valor do Produto com Desconto: ${desconto}% → R$ ${valorComDesconto.toFixed(2)}</p>
        <p>Taxa de entrega: R$ ${taxaEntrega.toFixed(2)}</p>
        <h3>Total a pagar: R$ ${totalFinal.toFixed(2)}</h3> `;   
}
