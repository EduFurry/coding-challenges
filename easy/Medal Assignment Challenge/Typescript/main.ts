import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

async function ler() {
  const rl = readline.createInterface({ input, output });
  const str = await rl.question('Pontuação ~> ');
  rl.close();
  return str
}

function alocarMedalhas(list_points: number[]):string[] {
  if (list_points.length === 0) {
    return [];
  }

  const MEDALHAS = ["Medalha de Ouro", "Medalha de Prata", "Medalha de Bronze"];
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

async function main() {
  console.log("Insira as pontuações ou digite um valor negativo para finalizar");

  let pt: number = 0;
  const list_points: number[] = [];

  while (true) {
    const str: string = await ler();
    pt = Number.parseInt(str);

    if (isNaN(pt)) {
      console.warn("Valor invalido, tente novamente");
      continue;

    } else if (pt < 0) {
      break;
    }

    list_points.push(pt);
  }

  console.log(alocarMedalhas(list_points));
}


main()