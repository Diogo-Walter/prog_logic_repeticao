import leia from 'readline-sync'

const passageiros = [
    {
        nome: 'Nicolas',
        idade: 16,
        destino: 'Florianópolis',
        pagouPassagem: true
    },
    {
        nome: 'João',
        idade: 75,
        destino: 'Itajaí',
        pagouPassagem: false
    },
    {
        nome: 'Maria',
        idade: 32,
        destino: 'Blumenau',
        pagouPassagem: true
    },
    {
        nome: 'Lucas',
        idade: 19,
        destino: 'Balneário Camboriú',
        pagouPassagem: true
    },
    {
        nome: 'Ana',
        idade: 28,
        destino: 'Joinville',
        pagouPassagem: false
    },
    {
        nome: 'Pedro',
        idade: 61,
        destino: 'São José',
        pagouPassagem: true
    },
    {
        nome: 'Gabriel',
        idade: 22,
        destino: 'Tijucas',
        pagouPassagem: false
    },
    {
        nome: 'Beatriz',
        idade: 35,
        destino: 'Palhoça',
        pagouPassagem: true
    },
    {
        nome: 'Rafael',
        idade: 60,
        destino: 'Brusque',
        pagouPassagem: true
    },
    {
        nome: 'Carolina',
        idade: 18,
        destino: 'Porto Belo',
        pagouPassagem: false
    }
];

function quantidade(){
  console.log("Quantidade de passageiros : " + passageiros.length)
}

function menores(){

    let quantidade = 0
passageiros.forEach((passageiros) =>{
    if(passageiros.idade <= 18){
       quantidade++
    }
})

console.log("Quantidade de passageiros menores de idade: " + quantidade)
}

function maiores(){

    let quantidade = 0
passageiros.forEach((passageiros) =>{
    if(passageiros.idade >= 60){
       quantidade++
    }
})

console.log("Quantidade de passageiros maiores que 60 anos : " + quantidade)
}

function pagaram(){
    passageiros.forEach((passageiros) => {
 if(passageiros.pagouPassagem == false){
    console.log(passageiros)
 }
    })
}

function media(){
    let soma = 0

    passageiros.forEach((passageiro) => {

        soma = soma + passageiro.idade

    })

    let media = soma / passageiros.length

    console.log("Media de idade dos passageiros: " + media)

}

function menu() {

    var opcao

    do {

        opcao = leia.keyInSelect([
            "Sair",
            "Quantidade Passageiros",
            "Quantidade Menores de Idade",
            "Quantidade de 60+",
            "Quantidade de VAGABUNDOS que nao pagaram",
            "Media de idade"
        ])

        switch(opcao) {

            case 0:
                console.log("Encerrando programa...")
                break

            case 1:
                quantidade()
                break

            case 2:
                menores()
                break

            case 3:
                maiores()
                break

            case 4:
                pagaram()
                break

            case 5:
                media()
                break
        }

    } while(opcao !== 0)
}

menu()