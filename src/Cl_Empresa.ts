import CL_Empleado from "./CL_Empleado.js";

export default class CL_Empresa{
    private acumIncremento: number;
    private cntPersonal: number;
    private cntObrero: number;

    constructor(){
        this.acumIncremento = 0;
        this.cntPersonal = 0;
        this.cntObrero = 0;
    }

    procesarEmpleado(e: CL_Empleado): void{
        this.cntPersonal ++;
        if(e.tipo === "Obrero")
            this.cntObrero ++;
        this.acumIncremento += e.incremento();
    }

    totalAumento(): number{
        return this.acumIncremento;
    }
    porcetObrero(): number{
        return this.cntObrero / this.cntPersonal *100;
    }
}