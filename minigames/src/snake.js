const parede = "⬜";
const vazio = "⬛";
const cabeca = "🟢";
const corpo = "🟩";
const comida = "🔴";

const altura = 20;// Y
const largura = 35; // X

var cobraX = [15, 14, 13, 12];
var cobraY = [12, 12, 12, 12];

var comidaX = Math.floor(Math.random() * largura);
var comidaY = Math.floor(Math.random() * altura);

var pontos = 0;
var direcao = "d";
var perdeu = false;

function desenhar() {
    var tela = "";
    tela += "=== JOGO DA COBRA ===";
    tela += "W A S D = MOVER | Q = sair\n";
    tela += "Pontos: " + pontos + "\n\n";

    for(var y = -1; y <= altura; y++) {
        var linha = "";

        for (var x = -1; x <= largura; x++) {
            if(x === -1 || x === largura || y === -1 || y === altura) {
                linha += parede;
            }else if(x === comidaX && y === comidaY) {
                linha += comida;
            } else {
              var desenhouCobra = false;

              for(var i = 0; i < cobraX.length; i++){
                if(cobraX[i] === x && cobraY[i] === y) {
                    linha += (i === 0) ? cabeca : corpo
                    desenhouCobra = true;
                }
              }

              if (desenhouCobra === false) {
                linha += vazio
              }
            }
        }
        tela += linha + "\n"
    }

    process.stdout.write("\x1b[H" + tela);
}

desenhar();

