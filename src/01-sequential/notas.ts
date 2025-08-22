import PromptSync from "prompt-sync";
const prompt = PromptSync();

const nota1 = Number(prompt("Digite a primeira nota: "));
const nota2 = Number(prompt("Digite a segunda nota: "));

const notaFinal = nota1 + nota2;

console.log(`Nota final = ${notaFinal.toFixed(1)}`);

if (notaFinal < 60) {
    console.log ("Reprovado");
}