export default class CL_Empresa {
    constructor() {
        this.acumIncremento = 0;
        this.cntPersonal = 0;
        this.cntObrero = 0;
    }
    procesarEmpleado(e) {
        this.cntPersonal++;
        if (e.tipo === "Obrero")
            this.cntObrero++;
        this.acumIncremento += e.incremento();
    }
    totalAumento() {
        return this.acumIncremento;
    }
    porcetObrero() {
        return this.cntObrero / this.cntPersonal * 100;
    }
}
