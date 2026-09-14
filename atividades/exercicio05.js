import leia from 'readline-sync'

const mesas = [
    {
        numero: 1,
        ocupada: true,
        pedidos: ['Pizza', 'Refrigerante'],
        totalConta: 45.00
    },
    {
        numero: 2,
        ocupada: false,
        pedidos: [],
        totalConta: 0
    },
    {
        numero: 3,
        ocupada: true,
        pedidos: ['Hambúrguer', 'Batata frita', 'Suco'],
        totalConta: 38.50
    },
    {
        numero: 4,
        ocupada: true,
        pedidos: ['Lasanha'],
        totalConta: 25.00
    },
    {
        numero: 5,
        ocupada: false,
        pedidos: [],
        totalConta: 0
    },
    {
        numero: 6,
        ocupada: true,
        pedidos: ['Espaguete', 'Água'],
        totalConta: 32.00
    },
    {
        numero: 7,
        ocupada: false,
        pedidos: [],
        totalConta: 0
    },
    {
        numero: 8,
        ocupada: true,
        pedidos: ['Pizza', 'Coca-Cola', 'Pudim'],
        totalConta: 52.00
    },
    {
        numero: 9,
        ocupada: true,
        pedidos: ['X-Burger', 'Refrigerante'],
        totalConta: 30.00
    },
    {
        numero: 10,
        ocupada: false,
        pedidos: [],
        totalConta: 0
    }
];

function mostrarmesas(){
    console.log(mesas)
}

function ocuparmesa(){
    var numero = leia.question("Qual mesa deseja ocupar ?")
mesas.forEach((mesa) =>{
    if(numero == mesa.numero){
        mesa.ocupada = true
    }
})
}

function adicionarpedido() {

    const pedidos = [
        "Pizza",
        "Refrigerante",
        "Hambúrguer",
        "Batata frita",
        "Suco",
        "Lasanha",
        "Espaguete",
        "Água",
        "Coca-Cola",
        "Pudim",
        "X-Burger"
    ]

    const precos = [
        20,
        5,
        10,
        10,
        5,
        15,
        10,
        2,
        8,
        12,
        14
    ]

   
    const pedido = leia.keyInSelect(pedidos, "Escolha o pedido: ")

   
    let mesa

    do {

        mesa = leia.questionInt("Qual mesa deseja utilizar? ")

        if (mesa < 1 || mesa > mesas.length) {

            console.log("Mesa invalida!")

        } else if (mesas[mesa - 1].ocupada) {

            console.log("Essa mesa esta ocupada! Escolha outra.")

        }

    } while (
        mesa < 1 ||
        mesa > mesas.length ||
        mesas[mesa - 1].ocupada
    )

    
    mesas[mesa - 1].pedidos.push(pedidos[pedido])

    
    mesas[mesa - 1].totalConta += precos[pedido]

    
    mesas[mesa - 1].ocupada = true

    console.log("Pedido adicionado com sucesso!")
    console.log("Mesa:", mesa)
    console.log("Pedido:", pedidos[pedido])
    console.log("Valor:", precos[pedido] + "R$")
}

function maiorconta(){
    let maiorConta = mesas[0]

mesas.forEach((mesa) => {

    if (mesa.totalConta > maiorConta.totalConta) {

        maiorConta = mesa

    }

})

console.log(maiorConta)
}

function faturamento(){
    
  let total = 0

  mesas.forEach((mesa) => {
    total = total + mesa.totalConta
  })

  console.log("Faturamento atual: R$" + total)
}

function menu() {

    var opcao

    do {

        opcao = leia.keyInSelect([
            "Sair",
            "Mostrar mesas",
            "Ocupar mesa",
            "Adicionar pedido",
            "Mostrar maior conta",
            "Mostrar faturamento"
        ])

        switch (opcao) {

            case 0:
                console.log("Encerrando programa...")
                break

            case 1:
                mostrarmesas()
                break

            case 2:
                ocuparmesa()
                break

            case 3:
                adicionarpedido()
                break

            case 4:
                maiorconta()
                break

            case 5:
                faturamento()
                break
        }

    } while (opcao !== 0)
}

menu()