function procesaDatos(){
let nombre = document.getElementById("nombre").value;
let numero = document.getElementById("numero").value;
let correo = document.getElementById("correo").value;
let fiesta = document.getElementById("fiesta").value;
let fecha = document.getElementById("fecha").value;
let paquete = document.getElementById("paquete").value;

alert("Gracias " + nombre + ", tu fiesta de " + fiesta + " con " + paquete + " para el dia " + fecha + " quedó registrada. Te contactamos al " + numero + " y al correo " + correo);
}
