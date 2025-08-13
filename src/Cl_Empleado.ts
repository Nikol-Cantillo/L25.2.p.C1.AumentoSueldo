export default class CL_Empleado{
    private _cedula: string = "";
    private _tipo: string = "";
    private _sueldoActual: number = 0;

    constructor(cedula: string, tipo: string, sueldoActual: number){
        this.cedula = cedula;
        this.tipo = tipo;
        this.sueldoActual = sueldoActual;
    }

    set cedula(c: string){
        this._cedula = c;
    }
    get cedula(): string{
        return this._cedula;
    }
    set tipo(t: string){
        this._tipo = t;
    }
    get tipo(): string{
        return this._tipo;
    }
    set sueldoActual(sA: number){
        this._sueldoActual = +sA;
    }
    get sueldoActual(): number{
        return this._sueldoActual;
    }

    incremento(): number{
        if(this.tipo === "Obrero")
            return this.sueldoActual *20/100;
        else (this.tipo === "Administrador")
        return this.sueldoActual *10/100;
    }

    sueldoNuevo(): number{
        return this.sueldoActual + this.incremento();
    }
}