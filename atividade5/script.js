function maior() {
        let numero1;
        let numero2;

        numero1 = Number(prompt("Digite o número o primeiro número"));
        numero2= Number(prompt("Digite o segundo numero"));

        if (numero1 > numero2){
            alert("O número " + numero1 + " é maior queo numero " + numero2);
         }else if(numero1 < numero2){
            alert ("O número " + numero2 + " é maior que o " + numero1 );
        }else{
            alert('os numeros são iguais') ;  
       }      
}