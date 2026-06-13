// Se guarda en variable global donde se solicita la temperatura
let entrada = prompt("Ingrese la temperatura en grados Celsius:");
// Se guarda en variable global el dato ingresado por el user
let temperaturaIngresada = 0;

// Se realiza ciclo while para validar que los datos de entrada sean numeros, sino da error
while(isNaN(Number(entrada)) || entrada === "" || entrada === null){
    entrada = prompt("Error, Ingrese un número válido en celcius.")
}

temperaturaIngresada = Number(entrada);

// La función se encargará de procesar la conversión y mostrarlos en pantalla
function convertidorTemperatura (){
let kelvin = temperaturaIngresada + 273.15;
let fahrenheit = (temperaturaIngresada * 1.8) + 32;

    document.getElementById("resultadoKelvin").textContent = `Grados Kelvin: ${kelvin}`;
    document.getElementById("resultadoFahrenheit").textContent = `Grados Fahrenheit: ${fahrenheit}`
}

convertidorTemperatura();

