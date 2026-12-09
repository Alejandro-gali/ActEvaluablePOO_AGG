class Convenio {
    constructor(fecha_inicio, fecha_fin, alumnos, num_horas) {
        this.fecha_inicio = fecha_inicio;
        this.fecha_fin = fecha_fin;
        this.alumnos = alumnos;
        this.num_horas = num_horas;
    }

    num_sesiones() {
        let inicio = new Date(this.fecha_inicio);
        const fin = new Date(this.fecha_fin);
        let contador_sesiones;

        while (inicio < fin) {
            if (!this.es_finde(inicio.getDate())) {
                contador_sesiones++;
            }
            inicio.setDate(inicio.getDate() + 1);
        }
        return contador_sesiones;
    }

    es_finde(fecha) {
        return fecha.getDay() === 0 || fecha.getDay() === 6;
    }
}