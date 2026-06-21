import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

async function ler(): Promise<string> {
  const rl = readline.createInterface({ input, output });
  const str = await rl.question('~> ');
  rl.close();
  return str
}

async function main(): Promise<void> {
  console.log("Insira um número positivo para descobrir se é um número perfeito ou não.");

  let num: number;

  do {
    num = Number.parseInt(await ler());
  } while (isNaN(num) || num <= 0);

  let sum = 0;
  for (let i = 1; i <= num / 2; i++) {
    if (num % i === 0) {
      sum += i;
    }
  }

  if (sum === num) {
    console.log("É um número perfeito.");
  } else {
    console.log("Não é um número perfeito.");
  }
}

main()