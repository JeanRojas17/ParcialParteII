var numero1, numero2;
numero1 = parseInt(prompt("Ingrese el primer número: "));
numero2 = parseInt(prompt("Ingrese el segundo número: "));

if (numero1 > 0 && numero2 >0) {
    if (numero1 % numero2 == 0) {
    alert("El primer número es múltiplo del segundo.");
} else if (numero2 % numero1 == 0) {
    alert("El segundo número es múltiplo del primero.");
} else {
    alert("Ninguno de los números es múltiplo del otro.");
}
} else {
    alert("Por favor, ingrese números positivos.");
}