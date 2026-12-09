class Empresa {
    constructor(nombre, num_empleados, convenios) {
        this.nombre = nombre;
        this.num_empleados = num_empleados;
        this.convenios = convenios;
    }

    listado_alumnos() {
        let listadoAlumnos = new Array();
        for (let convenio of this.convenios) {
            for (let alumno of convenio.alumnos) {
                listadoAlumnos.push(alumnos.nombre);
            }
        }
        return listadoAlumnos;
    }

    nota_media_alumnos() {
        let notas_alumnos = [];
        let todas_notas = 0;

        for (let convenio of this.convenios) {
            for (let alumno of convenio.alumnos) {
                notas_alumnos.push(alumno.nota_final);
                todas_notas += alumno.nota_final;
            }
        }
        return todas_notas / notas_alumnos.length;
    }

    total_horas() {
        let total_horas = 0;
        for(let convenio of this.convenios){
            total_horas += convenio.num_horas;
        }

    return total_horas;
    }
}