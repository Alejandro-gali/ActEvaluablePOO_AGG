let alumno = new Alumno("Alejandro", "Galipienso Gomez", "2007-03-13", "agalgom1303@g.educaand.es", 8);
let convenio = new Convenio("2027-01-18", "2027-04-18", alumno, 350);
let empresa = new Empresa("Vórtice", 4, convenio);

console.log(JSON.stringify(empresa));