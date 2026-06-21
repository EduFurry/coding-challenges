def main() -> None:
    print("Insira um número positivo para descobrir se é um número perfeito ou não.")  # Enter a positive number to find out if it's a perfect number or not.

    while True:
        try:
            num: int = int(input("~> "))
            if num <= 0:
                continue
            break
        except:
            print("Erro, tente novamente.")  # Error, try again.
            continue

    sum_div: int = 0

    for i in range(1, num // 2 + 1):
        if num % i == 0:
            sum_div += i

    print("É um número perfeito." if sum_div == num else "Não é um número perfeito.")
    # [It's a perfect number.] : [It's not a perfect number.]


if __name__ == "__main__":
    main()
