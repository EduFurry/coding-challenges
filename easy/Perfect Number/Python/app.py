def main() -> None:
    print("Insira um número positivo para descobrir se é um número perfeito ou não.")

    while True:
        try:
            num: int = int(input("~> "))
            if num <= 0:
                continue
            break
        except:
            print("Erro, tente novamente.")
            continue

    sum_div: int = 0

    for i in range(1, num // 2 + 1):
        if num % i == 0:
            sum_div += i

    print("É um número perfeito." if sum_div == num else "Não é um número perfeito.")


if __name__ == "__main__":
    main()
