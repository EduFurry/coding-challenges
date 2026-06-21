import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

async function ler() {
  const rl = readline.createInterface({ input, output });
  const str = await rl.question(' ~> ');
  rl.close();
  return str
}

function girar_cifra(texto: string, valor_deslocamento: number) {
  const MAX_UNICODE_CHAR: number = 1114111;
  let nova_str = "";
  for (let i = 0; i < texto.length; i++) {
    //@ts-ignore
    let new_char_cod: number = texto.codePointAt(i) + valor_deslocamento;

    if (new_char_cod > MAX_UNICODE_CHAR) {
      new_char_cod = new_char_cod % MAX_UNICODE_CHAR;
    } else if (new_char_cod < 0) {
      new_char_cod = MAX_UNICODE_CHAR - ((new_char_cod * -1) % MAX_UNICODE_CHAR);
    }

    nova_str += String.fromCodePoint(new_char_cod);
  }
  return nova_str;
}

async function main() {
  let valor_deslocamento: number;

  console.log("Insira o número de deslocamento (chave)");
  do {
    valor_deslocamento = Number.parseInt(await ler());
  } while (isNaN(valor_deslocamento));

  console.log("Insira um texto");
  let texto: string = await ler();
  texto = girar_cifra(texto, valor_deslocamento);
  console.log(texto);

  console.log(girar_cifra(texto, valor_deslocamento * -1));
}

main()