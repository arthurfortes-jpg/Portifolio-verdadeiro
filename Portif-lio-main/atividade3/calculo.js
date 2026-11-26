let nota1tri;
let nota2tri;
let resultado;

function calcular(){
    nota1tri = Number(prompt("digite a nota do primeiro tri"));
    nota2tri = Number(prompt("digite a nota do segundo tri"));
    resultado = 180 - (nota1tri + notat2ri);
    
    if(resultado <=0){
        alert("parabéns voce está aprovado");
    }

    else{
     alert("Voce ainda precisa tirar" + resultado + "no terceiro tri");
    }   
    
 }   

