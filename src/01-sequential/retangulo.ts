import PromptSync from "prompt-sync";
const prompt = PromptSync();

const base = Number(prompt("Base do retngulo: "));
const altura = Number(prompt("Base do retangulo: "));

const area = base * altura;
const perimetro = 2 * (base + altura);
const diagonal = Math.sqrt(Math.pow(base,2) + Math.pow(altura,2));

console.log(`Area: ${area.toFixed(4)}`);
console.log(`Perímetro: ${perimetro.toFixed(4)}`);
console.log(`Diagonal: ${diagonal.toFixed(4)}`);