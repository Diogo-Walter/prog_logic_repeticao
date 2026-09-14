import leia from 'readline-sync'

const livros = [
    {
        titulo: 'Harry Potter e a Pedra Filosofal',
        autor: 'J.K. Rowling',
        ano: 1997,
        emprestado: false
    },
    {
        titulo: 'O Hobbit',
        autor: 'J.R.R. Tolkien',
        ano: 1937,
        emprestado: true
    },
    {
        titulo: 'Dom Casmurro',
        autor: 'Machado de Assis',
        ano: 1899,
        emprestado: false
    },
    {
        titulo: 'Percy Jackson e o Ladrão de Raios',
        autor: 'Rick Riordan',
        ano: 2005,
        emprestado: true
    },
    {
        titulo: 'O Pequeno Príncipe',
        autor: 'Antoine de Saint-Exupéry',
        ano: 1943,
        emprestado: false
    },
    {
        titulo: 'As Crônicas de Nárnia',
        autor: 'C.S. Lewis',
        ano: 1950,
        emprestado: true
    },
    {
        titulo: '1984',
        autor: 'George Orwell',
        ano: 1949,
        emprestado: false
    },
    {
        titulo: 'Jogos Vorazes',
        autor: 'Suzanne Collins',
        ano: 2008,
        emprestado: false
    },
    {
        titulo: 'O Código Da Vinci',
        autor: 'Dan Brown',
        ano: 2003,
        emprestado: true
    },
    {
        titulo: 'Coraline',
        autor: 'Neil Gaiman',
        ano: 2002,
        emprestado: false
    }
];


function listarlivros(){
    livros.forEach((livros) =>{
        console.log(livros)
    })
}

function mostrardisponiveis(){
    livros.forEach((livros) => {
        if(livros.emprestado == false){
            console.log(livros)
        }
    })
}

function emprestarlivros(){
    var livro = leia.question("Qual livro deseja emprestar ?")

    livros.forEach((livros) => {
        if(livro == livros.titulo){
livros.emprestado = true
        }else{
            console.log("livro indisponivel")
        }
    })
}

function devolverlivro(){
    var livro = leia.question("Qual livro deseja devolver ?")

    livros.forEach((livros) => {
        if(livro == livros.titulo){
livros.emprestado = false
        }else{
            console.log("esse livro nao foi emprestado")
        }
    })
}

function mostrarantigo(){
      let maisAntigo = livros[0]

    livros.forEach((livro) => {

        if (livro.ano < maisAntigo.ano) {
            maisAntigo = livro
        }

    })

    console.log(maisAntigo)
}

function mostrarrecente(){
      let maisNovo = livros[0]

    livros.forEach((livro) => {

        if (livro.ano > maisNovo.ano) {
            maisNovo = livro
        }

    })

    console.log(maisNovo)
}

function buscarautor(){
    var nome = leia.question("Qual o nome do autor ?")

    livros.forEach((livro) => {
        if(nome == livro.autor){
            console.log(livro)
        }
    })
}

function menu() {

    var opcao

    do {

        opcao = leia.keyInSelect([
            "Sair",
            "Listar Livros",
            "Mostrar Livros Disponiveis",
            "Emprestar",
            "Devolver",
            "Mostrar mais antigo",
            "Mostrar mais recente",
            "Buscar por autor"
        ])

        switch (opcao) {

            case 0:
                console.log("Encerrando programa...")
                break

            case 1:
                listarlivros()
                break

            case 2:
                mostrardisponiveis()
                break

            case 3:
                emprestarlivros()
                break

            case 4:
                devolverlivro()
                break

            case 5:
                mostrarantigo()
                break
                case 6:
                    mostrarrecente()
                    break;
                    case 7:
                        buscarautor()
                        break;
                    
        }

    } while (opcao !== 0)
}

menu()