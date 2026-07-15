from flask import Flask, render_template, request, jsonify

from classical_qfa_cipher import encrypt_qfa, decrypt_qfa, ciphertext_to_hex
from probabilistic_qfa import prob_encrypt_text, prob_decrypt_text_from_bytes

app = Flask(__name__)

@app.route("/", methods=["GET", "POST"])
def index():
    result = None
    if request.method == "POST":
        plaintext = request.form["plaintext"]
        key = request.form["key"]
        mode = request.form["mode"]

        if mode == "classical":
            # Classical XOR Cipher
            cipher = encrypt_qfa(plaintext, key)
            cipher_hex = ciphertext_to_hex(cipher)
            decrypted = decrypt_qfa(cipher, key)
            result = {
                "mode": "Classical XOR Cipher",
                "plaintext": plaintext,
                "cipher_hex": cipher_hex,
                "decrypted": decrypted,
            }

        elif mode == "pqfa":
            # Probabilistic QFA
            enc_results, chosen_bytes, cipher_hex = prob_encrypt_text(
                plaintext, key, shots=1024, theta=1.047
            )
            per_char_decrypt, recovered_bytes, recovered_text = prob_decrypt_text_from_bytes(
                chosen_bytes, key, shots=1024, theta=1.047
            )
            
            # Calculate fidelity values per character and average fidelity
            fidelities = []
            for i, (counts, probs) in enumerate(per_char_decrypt):
                original_byte = ord(plaintext[i])
                prob_of_original = probs.get(original_byte, 0.0)
                fidelities.append(prob_of_original)
            avg_fidelity = sum(fidelities) / len(fidelities) if fidelities else None

            result = {
                "mode": "Probabilistic QFA",
                "plaintext": plaintext,
                "cipher_hex": cipher_hex,
                "decrypted": recovered_text,
                "fidelities": fidelities,
                "avg_fidelity": avg_fidelity
            }

    return render_template("index.html", result=result)

@app.route("/animation_data", methods=["POST"])
def get_animation_data():
    """Provide step-by-step data for animation"""
    plaintext = request.json.get("plaintext", "")
    key = request.json.get("key", "")
    mode = request.json.get("mode", "classical")
    
    if mode == "classical":
        steps = []
        for i, char in enumerate(plaintext):
            key_char = key[i % len(key)]
            char_binary = format(ord(char), '08b')
            key_binary = format(ord(key_char), '08b')
            
            # XOR operation
            result_binary = ""
            for j in range(8):
                result_bit = '1' if char_binary[j] != key_binary[j] else '0'
                result_binary += result_bit
            
            steps.append({
                'char': char,
                'key_char': key_char,
                'char_binary': char_binary,
                'key_binary': key_binary,
                'result_binary': result_binary,
                'ascii_value': ord(char),
                'key_ascii': ord(key_char),
                'result_ascii': int(result_binary, 2)
            })
        
        return jsonify({'mode': 'classical', 'steps': steps})
    
    elif mode == "pqfa":
        # For probabilistic QFA, provide quantum state information
        steps = []
        for i, char in enumerate(plaintext):
            key_char = key[i % len(key)]
            # Simplified quantum state representation
            steps.append({
                'char': char,
                'key_char': key_char,
                'ascii_value': ord(char),
                'theta': 1.047,  # rotation angle
                'prob_0': 0.5,   # probability of measuring |0⟩
                'prob_1': 0.5    # probability of measuring |1⟩
            })
        
        return jsonify({'mode': 'pqfa', 'steps': steps})

if __name__ == "__main__":
    app.run(debug=True)
