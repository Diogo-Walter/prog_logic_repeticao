import leia from 'readline-sync'

const assentos = [
    {
        numero: 1,
        ocupado: true,
        tipo: 'normal'
    },
    {
        numero: 2,
        ocupado: false,
        tipo: 'normal'
    },
    {
        numero: 3,
        ocupado: true,
        tipo: 'preferencial'
    },
    {
        numero: 4,
        ocupado: false,
        tipo: 'normal'
    },
    {
        numero: 5,
        ocupado: false,
        tipo: 'preferencial'
    },
    {
        numero: 6,
        ocupado: true,
        tipo: 'normal'
    },
    {
        numero: 7,
        ocupado: false,
        tipo: 'normal'
    },
    {
        numero: 8,
        ocupado: true,
        tipo: 'preferencial'
    },
    {
        numero: 9,
        ocupado: true,
        tipo: 'normal'
    },
    {
        numero: 10,
        ocupado: false,
        tipo: 'normal'
    },
    {
        numero: 11,
        ocupado: false,
        tipo: 'preferencial'
    },
    {
        numero: 12,
        ocupado: true,
        tipo: 'normal'
    },
    {
        numero: 13,
        ocupado: true,
        tipo: 'normal'
    },
    {
        numero: 14,
        ocupado: false,
        tipo: 'preferencial'
    },
    {
        numero: 15,
        ocupado: true,
        tipo: 'normal'
    },
    {
        numero: 16,
        ocupado: false,
        tipo: 'normal'
    },
    {
        numero: 17,
        ocupado: false,
        tipo: 'preferencial'
    },
    {
        numero: 18,
        ocupado: true,
        tipo: 'normal'
    },
    {
        numero: 19,
        ocupado: true,
        tipo: 'preferencial'
    },
    {
        numero: 20,
        ocupado: false,
        tipo: 'normal'
    }
];

function mostrar() {
    assentos.forEach((assentos) => {
        console.log(
            assentos
        )
    })
}

function reservar() {
    var reserva = leia.questionInt("Digite o numero do assento que deseja reservar : ")

    assentos.forEach((assentos) => {
        if (reserva === assentos.numero) {
            if (assentos.ocupado === true) {
                console.log("assento ja ocupado")
            } else {
                assentos.ocupado = true
            }
        }
    })
}

function cancelar() {
    var cancel = leia.question("Qual assento deseja cancelar a reserva?")

    assentos.forEach((assentos) => {
        if (cancel === assentos.numero) {
            if (assentos.ocupado) {
                assentos.ocupado = false
            } else {
                console.log("Assento nao reservado")
            }
        }
    })
}

function mostrarlivres() {
    assentos.forEach((assentos) => {
        if (assentos.ocupado == false) {
            console.log(assentos)
        }
    })
}

function mostrarocupados(){
    assentos.forEach((assentos) => {
        if(assentos.ocupado){
            console.log(assentos)
        }
    })
}



function menu() {

    var opcao

    do {

        opcao = leia.keyInSelect([
            "Sair",
            "Mostrar assentos",
            "Reservar assentos",
            "Cancelar reserva",
            "Mostrar Livres",
            "Mostrar Ocupados"
        ])

        switch(opcao) {

            case 0:
                console.log("Encerrando programa...")
                break

            case 1:
                mostrar()
                break

            case 2:
                reservar()
                break

            case 3:
                cancelar()
                break

            case 4:
                mostrarlivres()
                break

            case 5:
                mostrarocupados()
                break
        }

    } while(opcao !== 0)
}

menu()