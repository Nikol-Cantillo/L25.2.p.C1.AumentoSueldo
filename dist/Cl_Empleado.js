export default class CL_Empleado {
    constructor(cedula, tipo, sueldoActual) {
        this._cedula = "";
        this._tipo = "";
        this._sueldoActual = 0;
        this.cedula = cedula;
        this.tipo = tipo;
        this.sueldoActual = sueldoActual;
    }
    set cedula(c) {
        this._cedula = c;
    }
    get cedula() {
        return this._cedula;
    }
    set tipo(t) {
        this._tipo = t;
    }
    get tipo() {
        return this._tipo;
    }
    set sueldoActual(sA) {
        this._sueldoActual = +sA;
    }
    get sueldoActual() {
        return this._sueldoActual;
    }
    incremento() {
        if (this.tipo === "Obrero")
            return this.sueldoActual * 20 / 100;
        else
            (this.tipo === "Administrador");
        return this.sueldoActual * 10 / 100;
    }
    sueldoNuevo() {
        return this.sueldoActual + this.incremento();
    }
}
