function index(){
    let nome;
    let mostrar;


    nome = prompt("Qual o nome");
    mostrar = document.getElementById("mostrar");
    if(nome === 'Fortes'){
        mostrar.innerHTML = `<h1>Bom dia magnata</h1>`;
    }
    else{
        mostrar.innerHTML = `<h1> Olá ${nome}! Seja bem vindo playba</h1>`;
    }
}