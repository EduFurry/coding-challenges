import sys

def girar_cifra(texto: str, valor_deslocamento: int) -> str:
    """
    **[PT-BR]**
    Criptografa ou descriptografa um texto aplicando a Cifra de César baseada em Code Points Unicode.
    A descriptografia ocorre ao passar o valor oposto do deslocamento (ex: se o deslocamento for 14, use -14 para descriptografar)

    **[EN]**
    Encrypts or decrypts text by applying a Caesar Cipher based on Unicode Code Points.
    Decryption occurs by passing the opposite offset value (e.g., if offset is 14, use -14 to decrypt).

    Args:
        texto (str):
            - **PT-BR:** O texto de entrada a ser processado.
            - **EN:** The input text to be processed.

        valor_deslocamento (int):
            - **PT-BR:** O valor numérico do deslocamento, que pode ser positivo, negativo ou maior que o limite Unicod
            - **EN:** The shift value, which can be positive, negative, or exceed the Unicode bounds.

    Returns:
        str:
            - **PT-BR:** O texto cifrado ou decifrado resultante.
            - **EN:** The resulting encrypted or decrypted text.
    """
    
    nova_str: str = ""
    for c in texto:
        num_char = ord(c) + valor_deslocamento

        if num_char > sys.maxunicode:
            num_char = num_char % sys.maxunicode
        elif num_char < 0:
            num_char = sys.maxunicode - ((num_char * -1) % sys.maxunicode)

        nova_str += chr(num_char)
    return nova_str


def main() -> None:
    while True:
        try:
            valor_deslocamento: int = int(input("Insira o número de deslocamento (chave) ~> ")) # Enter a number of the dislocation (key)
            break
        except:
            print("Erro, tente novamente.") # Error, try again
            continue

    texto_descriptografado: str = input("Insira um texto ~> ") # Enter a text ~> 
    texto_criptografado = girar_cifra(texto_descriptografado, valor_deslocamento)
    print(texto_criptografado)

    texto_descriptografado = girar_cifra(texto_criptografado, valor_deslocamento * -1)
    print(texto_descriptografado)


if __name__ == "__main__":
    main()
