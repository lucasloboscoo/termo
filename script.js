
//Array de palavras

const BancoDePalavras = ["TERMO","CASAL","LIVRO","PEDRA","PORTA","CARRO","AVIAO","NORTE","SULCO","VERDE","PRETO","BRISA","FORTE","DORES","MENTE","CORPO","TEMPO","SABER","PODER","FALAR","ANDAR","COMER","VIVER","OLHAR","DIZER","LEVES","GRAVE","CLARO","TERRA","PLANO","LINHA","PONTO","FORMA","IDEIA","VALOR","SOMAR","SUBIR","JOGAR","CRIAR","AMIGO","FELIZ","RISOS","CHUVA","SOLAR","VENTO","NUVEM","PEDAL","FONTE","CAMPO","LIMPO","SUAVE","MAGIA","SONHO","LOUCO","CERTO","ERRAR","NIVEL","FRASE", "PENIS", "TEXTO","CONTA","CALMA","LONGE","PERTO","ENTRE","ANTES","TARDE","NOITE","HORAS","FIRME","FRACO","RAPTO","LENTO","NOVOS","VELHO","JOVEM","UNICO","CHEIO","VAZIO","ALTOS","BAIXO","LARGO","FINOS","ABRIR","FECHO","SAIDA","RODAR","GIRAR","PARAR","MEXER","TOCAR","OUVIR","PENSO","AGORA","NUNCA","CERCA","PORTO","PRAIA","ILHAS","PEDIR","PEGAR","SOLTO","BUSCA","ACHAR","PERDA","TENTE", "ERROS", "SABIA", "BOING", "METAL", "GALOS", "LONGE", "RITMO"];

let tentativas = 6;

//Número aleatório
const numeroAleatorio = Math.floor(Math.random() * BancoDePalavras.length);

//Palavra escolhida
const palavraDoJogo = BancoDePalavras[numeroAleatorio];
console.log(palavraDoJogo);

//Grid
const grid = document.getElementById("grid");

function mostrarMensagem(texto, tipo = "") {
  const mensagem = document.getElementById("mensagem");
  mensagem.textContent = "";
  mensagem.textContent = texto;
  mensagem.className = "";

  if (tipo) {
    mensagem.classList.add(tipo);
  }
}

let arrayPalavra = [];

//Conta letras repetidas
function destrinchaPalavra () {
  arrayPalavra = [];

  for (let letra of palavraDoJogo) {
    let existe = arrayPalavra.find(item => item[0] === letra);

    if (existe) {
      existe[1]++;
    } else {
      arrayPalavra.push([letra, 1]);
    }
  }
}

/**
 * Letras corretas (verde)
 */
function verificaCertos (palavraDigitada) {
  let certos = [];

  for (let i = 0; i < 5; i++) {
    if (palavraDigitada[i] === palavraDoJogo[i]) {
      certos.push(i);

      let letra = arrayPalavra.find(item => item[0] === palavraDigitada[i]);
      if (letra) {
        letra[1]--;
      }
    }
  }

  return certos;
}

/**
 * Letras amarelas
 */
function verificaAmarelos (palavraDigitada, certinhos) {
  let amarelos = [];

  for (let i = 0; i < 5; i++) {

    if (certinhos.includes(i)) continue;

    let letra = arrayPalavra.find(item => item[0] === palavraDigitada[i]);

    if (letra && letra[1] > 0) {
      amarelos.push(i);
      letra[1]--;
    }
  }

  return amarelos;
}

//Monta cores
function verificaPalavra (palavraDigitada) {
  let cores = ["-", "-", "-", "-", "-"];
  let certinhos = verificaCertos(palavraDigitada);
  let amarelin = verificaAmarelos(palavraDigitada, certinhos);

  for (let pos of certinhos) {
    cores[pos] = "V";
  }

  for (let pos of amarelin) {
    cores[pos] = "A";
  }

  console.log(cores)
  return cores;
}

destrinchaPalavra();
console.log(arrayPalavra);

//Mostra tentativas
mostrarMensagem("Tentativas restantes: " + tentativas);

botao = document.querySelector("#enviar")

botao.addEventListener("click", () => {

    //Pega palavra
    const palavraDigitada = document
      .getElementById("palavra")
      .value
      .toUpperCase()
      .trim();

    if(tentativas > 0) {

      //Verifica tamanho
      if(palavraDigitada.length != 5) {
        return alert("Digite 5 letras!");
      } else {

        let cores = verificaPalavra(palavraDigitada);

        //Cria caixas
        for (let i = 0; i < 5; i++) {

          const caixaLetra = document.createElement("li");

          caixaLetra.classList.add("caixaLetra");

          caixaLetra.textContent = palavraDigitada[i];

          switch(cores[i]) {

            case "V":
              caixaLetra.classList.add("correto");
            break;

            case "A":
              caixaLetra.classList.add("existeMasErrado");
            break;

            case "-":
              caixaLetra.classList.add("naoTem");
            break;
          }

          grid.appendChild(caixaLetra);
      	}

          //Reset
          document.getElementById("palavra").value = "";
          destrinchaPalavra();

          //Diminui tentativas
          tentativas--;
          mostrarMensagem("Tentativas restantes: " + tentativas);

          console.log(tentativas)

          //Vitória / derrota
          if (palavraDigitada === palavraDoJogo) {
            mostrarMensagem("Você acertou!", "sucesso");
            tentativas = 0;

          } else if (tentativas === 0) {
            mostrarMensagem(
              "Fim de jogo! A palavra era " + palavraDoJogo,
              "erro"
            );
          }
        }
    }
});

//Enviar com Enter
document.getElementById("palavra").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    botao.click();
  }
});