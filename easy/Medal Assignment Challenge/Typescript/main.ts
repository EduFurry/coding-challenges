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
  const str = await rl.question('Pontuação ~> ');
  rl.close();
  return str
}

/**
 * **[PT-BR]**
 * Atribui medalhas ("Medalha de Ouro", "Prata" e "Bronze") e classificações por extenso 
 * aos competidores com base nos seus pontos, mantendo a ordem das posições originais.
 * 
 * **[EN]**
 * Assigns medals ("Gold Medal", "Silver", and "Bronze") and placement strings to
 * competitors based on their scores, preserving the original array positions.
 * 
 * @param list_points
 * - **PT-BR:** Lista com a pontuação de cada competidor.
 * - **EN:** A list containing the scores of each competitor.
 * 
 * @returns 
 * - **PT-BR:** Um novo vetor de strings com as medalhas ou classificações nas posições originais.
 * - **EN:** A new array of strings with medals or placements in their original positions.
 */
function alocarMedalhas(list_points: number[]):string[] {
  if (list_points.length === 0) {
    return [];
  }

  const MEDALHAS = ["Medalha de Ouro", "Medalha de Prata", "Medalha de Bronze"]; // Gold Medal, Silver Medal and Bronze Medal
  const list_points_str: string[] = [];

  const list_idx = list_points.map((_, idx) => idx);
  list_idx.sort((a, b) => list_points[b]! - list_points[a]!); //https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort#sort_returns_the_reference_to_the_same_array

  list_idx.forEach((v, idx) => {
    if (idx < 3) {
      list_points_str[v] = MEDALHAS[idx]!;
    } else {
      list_points_str[v] = String(idx + 1);
    }
  })

  return list_points_str;
}

async function main(): Promise<void> {
  console.log("Insira as pontuações ou digite um valor negativo para finalizar."); // Enter the scores or Enter a negative value to finish.

  let pt: number = 0;
  const list_points: number[] = [];

  while (true) {
    const str: string = await ler();
    pt = Number.parseInt(str);

    if (isNaN(pt)) {
      console.warn("Valor invalido, tente novamente."); // Invalid value, try again.
      continue;

    } else if (pt < 0) {
      break;
    }

    list_points.push(pt);
  }

  console.log(alocarMedalhas(list_points));
}


main()