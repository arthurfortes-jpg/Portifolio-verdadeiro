let contasorte = 0;
let contazar = 0;

function sorte(){
    let min = 1;
    let max = 100;
    let dif = max - min + 1;
    let aleatorio = Math.random();
    let num = min + Math.trunc(dif * aleatorio);


    let mostrar = document.getElementById(`resultado`);
     if (num > 50){
         contasorte++;
         mostrar.innerHTML = `<h1> Jackpot: ${contasorte}</h1>`; //imagem aqui dae//
     } else{
        contazar++;
         mostrar.innerHTML = `<h1> tem que ir pra missa: ${contazar}</h1>`; //imagem aqui dae//
     }
    
}