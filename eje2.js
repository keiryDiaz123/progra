import readline from "node:readline"

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("ingrese la base  del rectangulo:", function(base){
    rl.question("ingrese la  altura del rectangulo:", function(altura){

        const area= Number(base)* Number(altura);
        console.log(`el area del rectangulo es de: ${area}`);
        rl.close();
    })
})
