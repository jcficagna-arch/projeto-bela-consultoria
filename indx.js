var setaDireita = window.document.getElementById("seta-direita");
var dashboard = window.document.getElementById("dashboard");
var auditoria = window.document.getElementById("auditoria");
var tecnologia = window.document.getElementById("tecnologia");
var setaEsquerda = window.document.getElementById("seta-esquerda");

function RolarParaDireita() {
    dashboard.style = "display:none";   
    tecnologia.style = "display:flex";
    setaDireita.style = "display:none";
    setaEsquerda.style = "display:flex";
} 

function RolarParaEsquerda() {
    dashboard.style = "display:flex";   
    tecnologia.style = "display:none";
    setaDireita.style = "display:flex";
    setaEsquerda.style = "display:none";
}

