import readline from "node:readline";

const rl = readline.createInterface({
    
    input: process.stdin,
     output: process.stdout

})

rl.question("ingrese una cantidad de horas:", function (horas){
    const cantidadhoras = Number(horas);
    const minutos = cantidadhoras * 60;
    
    console.log(`la equivalencia en minutos ${minutos}`);
    rl.close();
})

