let pp1 = 0;
let pp2 = 0;
let estado = 0;

function attP() {
    document.getElementById("1").innerText = pp1;
    document.getElementById("2").innerText = pp2;
}

function verificarVencedor() {
    if (pp1 >= 5) {
        alert("Jogador 1 venceu!");
        reiniciarJogo();
        return true;
    }
    if (pp2 >= 5) {
        alert("Jogador 2 venceu!");
        reiniciarJogo();
        return true;
    }
    return false;
}

function reiniciarJogo() {
    pp1 = 0;
    pp2 = 0;
    attP();
    estado = 0;
    document.getElementById("fundo").classList.remove("verde");
    document.getElementById("reticências").innerText = "";
}

function start() {
    let fundo = document.getElementById("fundo");
    let reticências = document.getElementById("reticências");

    fundo.classList.remove("verde");
    estado = 0;
    reticências.innerText = "...";

    let delay = Math.floor(Math.random() * 3000) + 2000;

    setTimeout(() => {
        fundo.classList.add("verde");
        estado = 1;
        reticências.innerText = "CLIQUE";
    }, delay);
}

document.addEventListener("keydown", (tecla) => {
    if (estado !== 1) return;

    if (tecla.key.toLowerCase() === "a") {
        pp1++;
        attP();
        estado = 2;
        if (!verificarVencedor()) start();
    }

    if (tecla.key.toLowerCase() === "l") {
        pp2++;
        attP();
        estado = 2;
        if (!verificarVencedor()) start();
    }
});
