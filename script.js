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

    var apagar = setInterval(function(){
        cor.style.backgroundColor = 'yellow';

        setTimeout(function(){
            cor.style.backgroundColor = "rgb(114, 114, 74)";
        }, 500);
    }, 1000);
    

    setTimeout(function(){
        clearInterval(apagar);
        cor.style.backgroundColor = "rgb(114, 114, 74)";
        LampVermelha();

    }, 5000);
    
}

function LampVerde(){
    
    var cor = document.getElementById('verde');
    cor.style.backgroundColor ="rgb(8, 243, 8)";

    /* A função setTimeout do JavaScript permite atrasar a execução de um trecho de código por um período 
    de tempo. É uma ferramenta útil para gerir o tempo e o fluxo do código */
    setTimeout(function(){
        cor.style.backgroundColor = "rgb(93, 128, 93)";
        LampAmarela();

    }, 10000);

    
};

LampVerde ();

console.log("uma variável (a) é:");
var a;
console.log("tipo de a é:" +typeof(a));
a = 1;
console.log(" 1 atribuído a variável a, o um é:" +typeof(a));
a = "André";
console.log("O nome André foi atribuído a variável a e agora é do tipo: " +typeof(a));
a = true;
console.log("foi atribuído um valor lógico à variável a, e agora ela é do tipo: "+ typeof(a));
a = [];
console.log("foi atribuído um array à variável, a e agora variável á: " +typeof(a));