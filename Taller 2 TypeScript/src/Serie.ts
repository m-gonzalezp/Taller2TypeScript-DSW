export class Serie {
    numero: number;
    nombre : string;
    plataforma: string;
    temporadas : number;
    resumen : string;
    link : string;
    poster : string;

    constructor(numero:number, nombre : string, plataforma:string, temporadas:number, resumen:string,link:string, poster:string){
        this.numero = numero;
        this.nombre = nombre;
        this.plataforma = plataforma;
        this.temporadas = temporadas;
        this.resumen = resumen;
        this.link = link;
        this.poster = poster;
    }
}