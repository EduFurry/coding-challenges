def alocarMedalhas(list_points: list[int]) -> list[str]:
    length_list_points = len(list_points)
    if not length_list_points:
        return []

    MEDALHAS: list[str] = ["Medalha de Ouro", "Medalha de Prata", "Medalha de Bronze"]
    list_points_str: list[str] = [''] * length_list_points
    list_points_idx: list[int] = list(range(length_list_points))
    
    list_points_idx = sorted(list_points_idx, key=list_points.__getitem__, reverse=True) #https://docs.python.org/3.13/howto/sorting.html?ref=allthings.how#odds-and-ends

    for v, idx in enumerate(list_points_idx):
        if idx < 3 :
            list_points_str[v] = MEDALHAS[idx]
        else:
            list_points_str[v] = str(idx+1)

    return list_points_str


def main() -> None:
    list_points: list[int] = []

    print("Insira as pontuações ou digite um valor negativo para finalizar")

    while True:
        try:
            pt: int = int(input("Pontuação ~> "))
            if pt < 0:
                break
        except:
            print("Erro: Valor inválido, tente novamente...")
            continue

        list_points.append(pt)

    print(alocarMedalhas(list_points))


if __name__ == "__main__":
    main()
