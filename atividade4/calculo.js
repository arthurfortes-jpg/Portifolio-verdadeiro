function imparpar() {
    let numero = Number(prompt('Qual o seu número?'));
    let resultado = numero % 2;

    if (resultado === 0) {
        alert('Seu número é par');
    } else {
        alert('Seu número é ímpar');
    }
}