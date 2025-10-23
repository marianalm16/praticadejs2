let notas = [5.5, 7.0, 8.2, 4.9, 9.5];
let notasAprovadas = notas.filter(nota => nota > 6);
let notasArredondadas = notasAprovadas.map(nota => Math.round(nota));
console.log(notasArredondadas);
