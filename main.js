alert("Bem-vindo ao sistema de médias da escola")
let nomeAluno = prompt ("Digite o nome do/a aluno/a:")
let notaHTML = Number (prompt (`Qual seria nota de HTML de ${nomeAluno}`))
let notaCSS = Number (prompt (`Qual seria nota de CSS de ${nomeAluno}`))
let notaJavaScr = Number (prompt (`Qual seria nota de JavaScript de ${nomeAluno}`))

let resutado = notaHTML + notaCSS + notaJavaScr
let div = resutado / 3
if(div >= 7){
    alert(`você passou no curso 😎, sua nota final foi ${div}`)
} else if (div >= 6){
    alert(`Você foi aprovado... mas foi pelo conselho, com a nota ${div}`)
} else {
    alert(`Você foi reprovado kkk, com a nota ${div}`)
}


