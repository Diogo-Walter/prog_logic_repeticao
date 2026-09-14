import leia from 'readline-sync'

const compromissos = [
    {
        descricao: 'Fazer trabalho de matemática',
        dia: '10/09/2026',
        horario: '14:00',
        concluido: false
    },
    {
        descricao: 'Estudar para a prova',
        dia: '11/09/2026',
        horario: '16:00',
        concluido: false
    },
    {
        descricao: 'Ir ao mercado',
        dia: '12/09/2026',
        horario: '10:30',
        concluido: true
    },
    {
        descricao: 'Fazer exercício',
        dia: '12/09/2026',
        horario: '18:00',
        concluido: false
    },
    {
        descricao: 'Entregar trabalho de história',
        dia: '13/09/2026',
        horario: '08:00',
        concluido: true
    },
    {
        descricao: 'Estudar programação',
        dia: '14/09/2026',
        horario: '15:00',
        concluido: false
    },
    {
        descricao: 'Ler um livro',
        dia: '15/09/2026',
        horario: '20:00',
        concluido: true
    },
    {
        descricao: 'Fazer atividade de português',
        dia: '16/09/2026',
        horario: '13:30',
        concluido: false
    },
    {
        descricao: 'Organizar o quarto',
        dia: '17/09/2026',
        horario: '09:00',
        concluido: false
    },
    {
        descricao: 'Apresentar trabalho',
        dia: '18/09/2026',
        horario: '10:00',
        concluido: true
    }
];

function listar() {
    compromissos.forEach((compromisso) => {

        console.log(compromisso.descricao)

    })
}

function marcarconcluido() {
    var descricao = leia.question("Qual compromisso deseja concluir? ")

    compromissos.forEach((compromisso) => {
        if (compromisso.descricao === descricao) {
            compromisso.concluido = true
        }
    })
}

function mostrardia() {
    var dia = leia.question("Qual dia voce quer ver ?")

    compromissos.forEach((compromisso) => {
        if (compromisso.dia == dia) {
            console.log(compromisso)
        }
    })
}

function mostrarconcluido() {
    compromissos.forEach((compromissos) => {
        if (compromissos.concluido) {
            console.log(compromissos)
        }
    })
}

function mostrarpendente() {
    compromissos.forEach((compromissos) => {
        if (compromissos.concluido == false) {
            console.log(compromissos)
        }
    })
}

function menu() {

    var opcao

    do {

        opcao = leia.keyInSelect([
            "Sair",
            "Listar compromissos",
            "Marcar Compromisso como Concluido",
            "Mostrar compromissos do dia : ",
            "Mostrar concluidos",
            "Mostrar pendentes"
        ])

        switch (opcao) {

            case 0:
                console.log("Encerrando programa...")
                break

            case 1:
                listar()
                break

            case 2:
                marcarconcluido()
                break

            case 3:
                mostrardia()
                break

            case 4:
                mostrarconcluido()
                break

            case 5:
                mostrarpendente()
                break
        }

    } while (opcao !== 0)
}

menu()