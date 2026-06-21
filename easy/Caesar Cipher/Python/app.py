import sys

def girar_cifra(texto: str, valor_deslocamento: int) -> str:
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
            valor_deslocamento: int = int(input("Insira o número de deslocamento (chave) ~> "))
            break
        except:
            print("Erro, tente novamente.")
            continue

    texto_descriptografado: str = input("Insira um texto ~> ")
    texto_criptografado = girar_cifra(texto_descriptografado, valor_deslocamento)
    print(texto_criptografado)

    texto_descriptografado = girar_cifra(texto_criptografado, valor_deslocamento * -1)
    print(texto_descriptografado)


if __name__ == "__main__":
    main()