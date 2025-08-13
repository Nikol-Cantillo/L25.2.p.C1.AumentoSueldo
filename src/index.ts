/*La empresa desea procesar a cada uno de los empleados */

import CL_Empleado from "./CL_Empleado.js";
import CL_Empresa from "./CL_Empresa.js";

let empleado1 = new CL_Empleado("V.555","Administrador", 200);
let empleado2 = new CL_Empleado("V.888","Obrero", 500);
let empleado3 = new CL_Empleado("V.777","Administrador", 400);
let empleado4 = new CL_Empleado("V.666","Obrero", 600);
let empleado5 = new CL_Empleado("V.444","Obrero", 800);

let empresa = new CL_Empresa();

empresa.procesarEmpleado(empleado1);
empresa.procesarEmpleado(empleado2);
empresa.procesarEmpleado(empleado3);
empresa.procesarEmpleado(empleado4);
empresa.procesarEmpleado(empleado5);

alert(`La cedula ${empleado1.cedula} tiene un nuevo sueldo de ${empleado1.sueldoNuevo()}$
La cedula ${empleado2.cedula} tiene un nuevo sueldo de ${empleado2.sueldoNuevo()}$
La cedula ${empleado3.cedula} tiene un nuevo sueldo de ${empleado3.sueldoNuevo()}$
La cedula ${empleado4.cedula} tiene un nuevo sueldo de ${empleado4.sueldoNuevo()}$
La cedula ${empleado5.cedula} tiene un nuevo sueldo de ${empleado5.sueldoNuevo()}$

Total a pagar solo por aumento de sueldo: ${empresa.totalAumento()}$
Porcentaje de personal obrero: ${empresa.porcetObrero()}%`);

let salida: HTMLElement | null = document.getElementById("salida");
if(salida)
    salida.innerHTML = `########## El Aumento Del Sueldo ##########
<br> La cedula ${empleado1.cedula} tiene un nuevo sueldo de ${empleado1.sueldoNuevo()}$
<br> La cedula ${empleado2.cedula} tiene un nuevo sueldo de ${empleado2.sueldoNuevo()}$
<br> La cedula ${empleado3.cedula} tiene un nuevo sueldo de ${empleado3.sueldoNuevo()}$
<br> La cedula ${empleado4.cedula} tiene un nuevo sueldo de ${empleado4.sueldoNuevo()}$
<br> La cedula ${empleado5.cedula} tiene un nuevo sueldo de ${empleado5.sueldoNuevo()}$
<br>
<br> Total a Pagar solo por Aumento de Sueldo: ${empresa.totalAumento()}$
<br> Porcentaje de Personal Obrero: ${empresa.porcetObrero()}%`;
 else
    console.log("No se encontro el elemento salida");