import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

/**
 * **[PT-BR]**
 * Interface básica para ler valores do terminal.
 * 
 * **[EN]**
 * A basic interface for reading values from the terminal.
 * 
 * @returns 
 * - **PT-BR:** Uma Promise que resolve com a string digitada pelo usuário.
 * - **EN:** A Promise that resolves with the string entered by the user.
 */
async function ler(): Promise<string> {
  const rl = readline.createInterface({ input, output });
  const str = await rl.question('~> ');
  rl.close();
  return str
}

async function main(): Promise<void> {
  console.log("Insira um número positivo para descobrir se é um número perfeito ou não."); // Enter a positive number to find out if it's a perfect number or not.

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
    console.log("É um número perfeito."); // It's a perfect number.
  } else {
    console.log("Não é um número perfeito.");// It's not a perfect number.
  }
}

main()