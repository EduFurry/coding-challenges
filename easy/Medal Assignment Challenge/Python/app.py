def alocarMedalhas(list_points: list[int]) -> list[str]:
    """
    **[PT-BR]**
    Atribui medalhas ("Medalha de Ouro", "Prata" e "Bronze") e classificações por extenso
    aos competidores com base nos seus pontos, mantendo a ordem das posições originais.

    **[EN]**
    Assigns medals ("Gold Medal", "Silver", and "Bronze") and placement strings to
    competitors based on their scores, preserving the original list positions.

    Args:
        list_points (list[int]):
            - **PT-BR:** Lista com a pontuação de cada competidor.
            - **EN:** A list containing the scores of each competitor.

    Returns:
        list[str]:
            - **PT-BR:** Uma nova lista de strings com as medalhas ou classificações nas posições originais.
            - **EN:** A new list of strings with medals or placements in their original positions.
    """

    length_list_points = len(list_points)
    if not length_list_points:
        return []

    MEDALHAS: list[str] = ["Medalha de Ouro", "Medalha de Prata", "Medalha de Bronze"] # Gold Medal, Silver Medal and Bronze Medal
    list_points_str: list[str] = [""] * length_list_points
    list_points_idx: list[int] = list(range(length_list_points))

    list_points_idx = sorted(list_points_idx, key=list_points.__getitem__, reverse=True)  # https://docs.python.org/3.13/howto/sorting.html?ref=allthings.how#odds-and-ends

    for v, idx in enumerate(list_points_idx):
        if idx < 3:
            list_points_str[v] = MEDALHAS[idx]
        else:
            list_points_str[v] = str(idx + 1)

    return list_points_str


def main() -> None:
    list_points: list[int] = []

    print("Insira as pontuações ou digite um valor negativo para finalizar") # Enter the scores or Enter a negative value to finish.

    while True:
        try:
            pt: int = int(input("Pontuação ~> ")) # Score ~>
            if pt < 0:
                break
        except:
            print("Erro: Valor inválido, tente novamente...") # Error: invalid value, try again...
            continue

        list_points.append(pt)

    print(alocarMedalhas(list_points))


if __name__ == "__main__":
    main()
