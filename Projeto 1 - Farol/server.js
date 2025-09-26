let estado = 0;
function mudarCor(){
    // Pegando o id das cores
    let vermelho = document.getElementById("vermelho");
    let amarelo = document.getElementById("amarelo");
    let verde = document.getElementById("verde");

    vermelho.classList.remove("acesa");
    amarelo.classList.remove("acesa");
    verde.classList.remove("acesa");

    if(estado === 0){
        vermelho.classList.add("acesa");
        estado = 1;
    }
    else if(estado === 1){
        amarelo.classList.add("acesa");
        estado = 2;
    }
    else{
        verde.classList.add("acesa");
        estado = 0; // Loop
    }
}