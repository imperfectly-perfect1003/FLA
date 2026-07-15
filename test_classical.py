from classical_qfa_cipher import encrypt_qfa, decrypt_qfa, ciphertext_to_hex

if __name__ == "__main__":
    text = "HELLO"
    key = "K"
    print("Plaintext:", text)
    cipher = encrypt_qfa(text, key)
    print("Ciphertext (hex):", ciphertext_to_hex(cipher))
    recovered = decrypt_qfa(cipher, key)
    print("Recovered:", recovered)
