alert("Conheça a tabuada inteligente")
let numero = Number (prompt("Qual numero vc quer calcular?"))

for(let inicio = 1; inicio <= 10; inicio = inicio +1 ) {
    let resutado = numero * inicio 
    console.log(`${numero} x ${inicio} = ${resutado}`)
}