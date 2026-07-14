import aux from 'readline';

const parede = "⬜";
const vazio = "⬛";
const cabeca = "💰";
const corpo = "🪙";
const comida = "⛽";

const altura = 20;// Y
const largura = 35; // X

var cobraX = [15, 14, 13, 12, 11, 10, 9, 8];
var cobraY = [12, 12, 12, 12, 12, 12, 12, 12];

var comidaX = Math.floor(Math.random() * largura);
var comidaY = Math.floor(Math.random() * altura);

var pontos = 0;
var direcao = "d";
var perdeu = false;

aux.emitKeypressEvents(process.stdin);
process.stdin.setRawMode(true);
process.stdin.resume();
process.stdout.write("\x1b[?251");
process.stdin.on("keypress", (str, key) => {

  if(key.name === "w" && direcao !== "w") direcao = "w";
  if(key.name === "a" && direcao !== "a") direcao = "a";
  if(key.name === "s" && direcao !== "s") direcao = "s";
  if(key.name === "d" && direcao !== "d") direcao = "d";
  
  if(key.name === "q"){
    perdeu = true;
  }
})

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

function sortear() {
  var posicaoV = false;

  while(posicaoV === false){
    comidaX = Math.floor(Math.random() * largura);
    comidaY = Math.floor(Math.random() * altura);

    posicaoV = true;
    for(var i = 0; i < cobraX.length; i++){
        if(cobraX[i] === comidaX && cobraY[i] === comidaY){
            posicaoV = false;
        }
    }
  }
}

function mover() {
    var posicaoX = cobraX[0];
    var posicaoY = cobraY[0];

    switch(direcao) {
        case "w":
            posicaoY--;
            break;
        case "s":
            posicaoY++;
            break;
        case "a":
            posicaoX--;
            break;
        case "d":
            posicaoX++;
            break;            
    }

    if(posicaoX < 0 || posicaoX >= largura || posicaoY < 0 || posicaoY >= altura) {
        perdeu = true;
        return;
    }

    for(var i = 0; i < cobraX.length; i++){
        if(posicaoX === cobraX[i] && posicaoY === cobraY[i]) {
            perdeu = true;
            return;
        }
    }

    cobraX.unshift(posicaoX);
    cobraY.unshift(posicaoY);
    
    if(posicaoX === comidaX && posicaoY === comidaY) {
        pontos += 10;
        sortear();
    } else {
        cobraX.pop();
        cobraY.pop();
    }
}

var jogo = setInterval(() => {
  if(perdeu === true){
    clearInterval(jogo);
    process.stdout.write("\x1b[?25h")
    console.log("\n=== PERDEU ===")
    console.log("Pontuacao final: " + pontos);
    process.exit();
  }  
  mover();
  desenhar();
}, 150)

