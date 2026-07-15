# Install: pip install qiskit qiskit-aer
from qiskit import QuantumCircuit
from qiskit_aer import AerSimulator
import math
from collections import Counter

simulator = AerSimulator()

def char_to_qubits(qc, ch):
    """Encode ASCII char into 8 qubits of qc (apply X where bit == '1')."""
    binary = format(ord(ch), '08b')  # msb..lsb string
    for i, bit in enumerate(binary):
        if bit == '1':
            qc.x(i)

def reverse_measured_bitstr(bitstr):
    """Qiskit measurement strings are little-endian; reverse to get MSB..LSB."""
    return bitstr[::-1]

def counts_to_int_counts(q_counts):
    """Convert qiskit counts (bitstrings) into integer->count using MSB..LSB order."""
    converted = {}
    for bstr, cnt in q_counts.items():
        b = reverse_measured_bitstr(bstr)
        val = int(b, 2)
        converted[val] = cnt
    return converted

def apply_key_unitary_prob(qc, key_ch, theta=math.pi/3):
    """
    Apply a probabilistic key-dependent unitary to each qubit.
    Strategy: for each key bit == '1', do H then Ry(theta). 
    This makes amplitude spread and introduces probabilities.
    """
    key_bin = format(ord(key_ch), '08b')
    for i, bit in enumerate(key_bin):
        if bit == '1':
            qc.h(i)
            qc.ry(theta, i)

def apply_key_unitary_prob_inverse(qc, key_ch, theta=math.pi/3):
    """
    Inverse of apply_key_unitary_prob: undo operations in reverse.
    Since H = H^-1 and Ry(theta)^-1 = Ry(-theta), we apply Ry(-theta) then H.
    """
    key_bin = format(ord(key_ch), '08b')
    for i, bit in enumerate(key_bin):
        if bit == '1':
            qc.ry(-theta, i)
            qc.h(i)

def measure_distribution(qc, shots=1024):
    """Measure qc (adds classical bits if needed) and return integer->count distribution."""
    # ensure a classical register: if qc already has classical regs, measurement may duplicate;
    # We build a copy to measure so original qc isn't modified by repeated measurements.
    qc_measure = qc.copy()
    qc_measure.measure(range(8), range(8))
    job = simulator.run(qc_measure, shots=shots)
    result = job.result()
    q_counts = result.get_counts()
    int_counts = counts_to_int_counts(q_counts)
    return int_counts

def normalize_counts(counts_dict):
    total = sum(counts_dict.values())
    return {k: v / total for k, v in counts_dict.items()}

# ----- High-level API -----

def prob_encrypt_char(ch, key_ch, shots=1024, theta=math.pi/3):
    """
    Probabilistic encryption for a single character:
    - Encodes the char into 8 qubits
    - Applies key-dependent probabilistic unitary
    - Measures many times to produce a distribution of ciphertext bytes
    Returns: (int->count distribution), normalized probabilities
    """
    qc = QuantumCircuit(8, 8)
    char_to_qubits(qc, ch)
    apply_key_unitary_prob(qc, key_ch, theta=theta)
    int_counts = measure_distribution(qc, shots=shots)
    probs = normalize_counts(int_counts)
    return int_counts, probs

def prob_decrypt_char_from_byte(cipher_byte, key_ch, shots=1024, theta=math.pi/3):
    """
    Decrypt when we have a classical ciphertext byte (0..255).
    - Encode the classical byte as computational basis on qubits
    - Apply inverse key unitary
    - Measure many times to obtain distribution over recovered plaintext bytes
    """
    qc = QuantumCircuit(8, 8)
    # encode cipher byte into qubits
    bstr = format(cipher_byte, '08b')
    # bstr is MSB..LSB; apply X on positions where bit == '1'
    for i, bit in enumerate(bstr):
        if bit == '1':
            qc.x(i)
    # apply inverse of probabilistic key unitary
    apply_key_unitary_prob_inverse(qc, key_ch, theta=theta)
    int_counts = measure_distribution(qc, shots=shots)
    probs = normalize_counts(int_counts)
    return int_counts, probs

def prob_encrypt_text(plaintext, key, shots=1024, theta=math.pi/3):
    """
    Encrypt a plaintext string probabilistically.
    For each plaintext char, returns:
      - raw counts dictionary (int->count)
      - normalized probability dict
      - most probable ciphertext byte (int)
    Also returns a printable hex string for the chosen most-probable ciphertext bytes.
    """
    per_char_results = []
    chosen_bytes = []
    for i, ch in enumerate(plaintext):
        key_ch = key[i % len(key)]
        counts, probs = prob_encrypt_char(ch, key_ch, shots=shots, theta=theta)
        # pick most probable ciphertext byte
        if probs:
            chosen = max(probs.items(), key=lambda kv: kv[1])[0]
        else:
            chosen = 0
        per_char_results.append((counts, probs))
        chosen_bytes.append(chosen)
    # make hex string for readability
    cipher_hex = " ".join(f"{b:02x}" for b in chosen_bytes)
    return per_char_results, chosen_bytes, cipher_hex

def prob_decrypt_text_from_bytes(chosen_bytes, key, shots=1024, theta=math.pi/3):
    """
    Decrypt a list of chosen ciphertext bytes (ints) using key: returns
    - per char distributions of recovered plaintext (counts, probs)
    - chosen most probable plaintext bytes for each char
    - recovered plaintext string (using most probable)
    """
    recovered_bytes = []
    per_char = []
    for i, cbyte in enumerate(chosen_bytes):
        key_ch = key[i % len(key)]
        counts, probs = prob_decrypt_char_from_byte(cbyte, key_ch, shots=shots, theta=theta)
        per_char.append((counts, probs))
        if probs:
            chosen_plain = max(probs.items(), key=lambda kv: kv[1])[0]
        else:
            chosen_plain = 0
        recovered_bytes.append(chosen_plain)
    plaintext = "".join(chr(b) for b in recovered_bytes)
    return per_char, recovered_bytes, plaintext

# ----- Example run and fidelity measurement -----

if __name__ == "__main__":
    text = "HI"
    key = "K"
    shots = 2048
    theta = math.pi / 3  # rotation parameter that controls "probabilisticness"
    print("Original Plaintext:", text)
    # Encrypt (probabilistic)
    enc_results, chosen_bytes, cipher_hex = prob_encrypt_text(text, key, shots=shots, theta=theta)
    print("Chosen (most-probable) Ciphertext (hex):", cipher_hex)

    # For visibility: print top 3 ciphertext outcomes per char
    for idx, (counts, probs) in enumerate(enc_results):
        top3 = Counter(counts).most_common(3)
        print(f"Char {idx} ('{text[idx]}') encryption top outcomes (byte, count):", top3)

    # Decrypt using chosen bytes (simulate classical storage/transmission of chosen ciphertext)
    per_char_decrypt, recovered_bytes, recovered_text = prob_decrypt_text_from_bytes(chosen_bytes, key, shots=shots, theta=theta)
    print("Decrypted Plaintext (most-probable):", recovered_text)

    # Show top 3 recovered plaintext outcomes per char
    for idx, (counts, probs) in enumerate(per_char_decrypt):
        top3 = Counter(counts).most_common(3)
        print(f"Char {idx} decrypt top outcomes (byte, count):", top3)

    # Fidelity: how often (fraction of shots) did decryption produce original byte when decrypting the chosen ciphertext?
    # We'll approximate fidelity by decrypting the *actual chosen byte* and checking probability mass on original.
    fidelities = []
    for i, (counts, probs) in enumerate(per_char_decrypt):
        original_byte = ord(text[i])
        prob_of_original = probs.get(original_byte, 0.0)
        fidelities.append(prob_of_original)
    avg_fidelity = sum(fidelities) / len(fidelities) if fidelities else 0.0
    print(f"Per-character fidelity (probability recovered original): {fidelities}")
    print(f"Average fidelity: {avg_fidelity:.4f}")
