from probabilistic_qfa import prob_encrypt_text, prob_decrypt_text_from_bytes

if __name__ == "__main__":
    text = "HELLO"
    key = "K"

    enc_results, chosen_bytes, cipher_hex = prob_encrypt_text(
        text, key, shots=1024, theta=1.047
    )
    print("Plaintext:", text)
    print("Ciphertext (hex):", cipher_hex)

    per_char_decrypt, recovered_bytes, recovered_text = prob_decrypt_text_from_bytes(
        chosen_bytes, key, shots=1024, theta=1.047
    )
    print("Decrypted:", recovered_text)
