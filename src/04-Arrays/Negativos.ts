import PromptSync from "prompt-sync";
const prompt = PromptSync();

const n = Number(prompt("Quantos menos voce vai digitar?"));

const numeros: number[] = [];

for (let i=0; i < n; i++) {
    const valor =  Number(prompt("Digite um numero negativo: "));
    numeros.push(valor);
}

console.log("Numero negativod:");

numeros.forEach(num => {
    if (num < 0 ) {
        console.log(num);
    }
});