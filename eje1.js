import readline from "node:readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("ingrese la primera nota :", function (nota1){
    rl.question("ingrese la segunda nota:", function(nota2){
        rl.question("ingrese la tercera nota:", function(nota3){
            nota1=number(nota1);
            nota2=number(nota2);
            nota3=number(nota3);
            const promedio =(nota1 + nota2 + nota3)/3;
            console.log(`el promediode las tres notas es de ${promedio}`);
            rl.close();
            
        })
    })
    
})