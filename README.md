# 🚦 Semáforo Simples com JavaScript

Este é um projeto simples que simula o funcionamento de um semáforo (farol de trânsito) usando **HTML**, **CSS** e **JavaScript** puro. O semáforo segue o ciclo de cores (Verde, Amarelo piscando, Vermelho) com temporizadores definidos.

## 📁 Estrutura do Projeto

O projeto é composto pelos seguintes arquivos:

* `index.html`: A estrutura HTML da página e do semáforo.
* `style.css`: A estilização do semáforo e do fundo da página.
* `script.js`: A lógica JavaScript para controlar o ciclo de cores e os temporizadores do semáforo.

## 🚀 Como Executar

1.  Clone ou baixe este repositório.
2.  Abra o arquivo **`index.html`** em qualquer navegador da web.

O semáforo começará automaticamente no estado **Verde**.

## 💻 Código

### `index.html`

Define a estrutura básica do HTML, linka o CSS e insere os três elementos de lâmpada dentro do container principal (`#semaforo`).

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="style.css">
    <title>Document</title>
</head>
<body>
    
    <div id="semaforo">
        
        <div class="lamp" id="vermelho"></div>
        <div class="lamp" id="amarelo">  </div>
        <div class="lamp" id="verde"></div>
    </div>
    
    <script src="script.js"></script>
</body>
</html>

style.css

Define a aparência e o posicionamento do semáforo.
CSS

body{
    background-image: linear-gradient(45deg, blue, pink);
}


#semaforo{
    background-color: black;
    position: absolute;
    border-radius: 20px;
    padding: 10px;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
}

.lamp{
    position: relative;
    width: 150px;
    height: 150px;
    background-color: silver;
    margin-top: 5px;
    border-radius: 60px;
}


#vermelho{
    background-color: rgb(133, 98, 98); /* Cor inicial (apagada) */
    
}
#amarelo{
    background-color: rgb(114, 114, 74); /* Cor inicial (apagada) */
}

#verde{
    background-color: rgb(93, 128, 93); /* Cor inicial (apagada) */
}

script.js

Contém as funções para mudar as cores e a lógica de temporização.

    LampVerde(): Acende o verde por 10 segundos, depois chama LampAmarela().

    LampAmarela(): Faz o amarelo piscar por 5 segundos, depois chama LampVermelha().

    LampVermelha(): Acende o vermelho por 10 segundos, depois chama LampVerde(), reiniciando o ciclo.

    O script também inclui um trecho de código de exemplo para demonstrar a tipagem dinâmica e o operador typeof() em JavaScript.

JavaScript

// Funções de Controle do Semáforo

function LampVermelha(){
    
    var cor = document.getElementById('vermelho');
    cor.style.backgroundColor = 'red';

    setTimeout(function(){
        cor.style.backgroundColor = " rgb(133, 98, 98)";
        LampVerde();

    }, 10000);
}

function LampAmarela(){
    
    var cor = document.getElementById('amarelo');

    // Faz a lâmpada amarela piscar
    var apagar = setInterval(function(){
        cor.style.backgroundColor = 'yellow';

        setTimeout(function(){
            cor.style.backgroundColor = "rgb(114, 114, 74)";
        }, 500); // 500ms ligada e 500ms apagada
    }, 1000); // Repete a cada 1 segundo (pisca)
    

    setTimeout(function(){
        clearInterval(apagar); // Para o pisca
        cor.style.backgroundColor = "rgb(114, 114, 74)"; // Garante que fique apagada
        LampVermelha(); // Vai para o vermelho

    }, 5000); // Duração total do amarelo: 5 segundos
    
}

function LampVerde(){
    
    var cor = document.getElementById('verde');
    cor.style.backgroundColor ="rgb(8, 243, 8)";

    /* A função setTimeout do JavaScript permite atrasar a execução de um trecho de código por um período 
    de tempo. É uma ferramenta útil para gerir o tempo e o fluxo do código */
    setTimeout(function(){
        cor.style.backgroundColor = "rgb(93, 128, 93)";
        LampAmarela();

    }, 10000); // Duração do verde: 10 segundos
    
};

// Inicia o ciclo do semáforo
LampVerde ();


// Demonstração de Tipos em JavaScript (incluído no código original)

console.log("uma variável (a) é:");
var a;
console.log("tipo de a é:" +typeof(a)); // undefined
a = 1;
console.log(" 1 atribuído a variável a, o um é:" +typeof(a)); // number
a = "André";
console.log("O nome André foi atribuído a variável a e agora é do tipo: " +typeof(a)); // string
a = true;
console.log("foi atribuído um valor lógico à variável a, e agora ela é do tipo: "+ typeof(a)); // boolean
a = [];
console.log("foi atribuído um array à variável, a e agora variável á: " +typeof(a)); // object (arrays são objetos em JS)

✨ Funcionalidades Adicionais (Demonstração de Tipos)

O arquivo script.js também contém um trecho de código que é executado no console do navegador para demonstrar o conceito de tipagem dinâmica no JavaScript, usando o operador typeof():

    Uma mesma variável (a) pode receber valores de tipos diferentes (como undefined, number, string, boolean e array/object).

🛠️ Tecnologias Utilizadas

    HTML5

    CSS3

    JavaScript (setTimeout, setInterval, clearInterval, document.getElementById)


---
Gostaria de alguma modificação ou de adicionar mais alguma seção ao `README.md`?
