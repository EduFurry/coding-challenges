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
  const str = await rl.question(' ~> ');
  rl.close();
  return str
}

/**
 * **[PT-BR]**
 * Criptografa ou descriptografa um texto aplicando a Cifra de César baseada em Code Points Unicode.
 * A descriptografia ocorre ao passar o valor oposto do deslocamento (ex: se o deslocamento for 14, use -14 para reverter).
 * 
 * **[EN]**
 * Encrypts or decrypts text by applying a Caesar Cipher based on Unicode Code Points.
 * Decryption occurs by passing the opposite offset value (e.g., if offset is 14, use -14 to decrypt).
 * 
 * @param texto
 * - **PT-BR:** O texto de entrada a ser processado.
 * - **EN:** The input text to be processed.
 * 
 * @param valor_deslocamento
 * - **PT-BR:** O valor numérico do deslocamento, que pode ser positivo, negativo ou maior que o limite Unicode.
 * - **EN:** The shift value, which can be positive, negative, or exceed the Unicode bounds.
 * 
 * @returns 
 * - **PT-BR:** O texto cifrado ou decifrado resultante.
 * - **EN:** The resulting encrypted or decrypted text.
 */
function girar_cifra(texto: string, valor_deslocamento: number): string {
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

async function main(): Promise<void> {
  let valor_deslocamento: number;

  console.log("Insira o número de deslocamento (chave)"); // Enter a number of the dislocation (key)
  do {
    valor_deslocamento = Number.parseInt(await ler());
  } while (isNaN(valor_deslocamento));

  console.log("Insira um texto"); // Enter a text
  let texto: string = await ler();
  texto = girar_cifra(texto, valor_deslocamento);
  console.log(texto);

  console.log(girar_cifra(texto, valor_deslocamento * -1));
}

main()