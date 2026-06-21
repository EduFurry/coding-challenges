### Descrição

A cifra de César é uma técnica básica de criptografia onde cada letra em um texto é substituída por uma letra posicionada um número fixo de posições abaixo no alfabeto. Esta tarefa envolve a implementação de uma cifra de César que possa criptografar e descriptografar mensagens com base em um valor de deslocamento definido pelo usuário. A cifra deve ser capaz de lidar com letras maiúsculas e minúsculas e, se necessário, realizar o loop infinito no alfabeto.

**Exemplo de Entrada:**

```python
mensagem = "Hello"
valor_deslocamento = 3
```

**Exemplo de Saída:**

```python
Texto Criptografado: "Khoor"
Texto Descriptografado: "Hello"
```

**Instruções:**

1. Implemente uma função para criar uma cifra de César que desloque as letras por um valor definido pelo usuário.
2. A função deve:

- Criptografar a mensagem deslocando as letras com base na entrada.
- Descriptografar a mensagem revertendo o deslocamento.

3. Garantir que a cifra funcione tanto para letras maiúsculas quanto minúsculas
