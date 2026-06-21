## PT-BR:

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

### Instruções

1. Implemente uma função para criar uma cifra de César que desloque as letras por um valor definido pelo usuário.
2. A função deve:

- Criptografar a mensagem deslocando as letras com base na entrada.
- Descriptografar a mensagem revertendo o deslocamento.

3. Garantir que a cifra funcione tanto para letras maiúsculas quanto minúsculas


## EN:

### Description

The Caesar cipher is a basic encryption technique where each letter in a text is replaced by a letter positioned a fixed number of positions below it in the alphabet. This task involves implementing a Caesar cipher that can encrypt and decrypt messages based on a user-defined offset value. The cipher must be able to handle uppercase and lowercase letters and, if necessary, perform an infinite loop through the alphabet.

**Example Input:**

```python
message = "Hello"
offset_value = 3
```

**Example Output:**

```python
Encrypted Text: "Khoor"
Decrypted Text: "Hello"
```

### Instructions

1. Implement a function to create a Caesar cipher that shifts the letters by a user-defined value.
2. The function must:

- Encrypt the message by shifting the letters based on the input.
- Decrypt the message by reversing the shift.

3. Ensure that the cipher works for both uppercase and lowercase letters.
