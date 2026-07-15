# Install: pip install qiskit qiskit-aer

from qiskit import QuantumCircuit
from qiskit_aer import AerSimulator

simulator = AerSimulator()

def char_to_qubits(ch):
    """Convert ASCII char to 8-bit qubits"""
    binary = format(ord(ch), '08b')
    qc = QuantumCircuit(8, 8)
    for i, bit in enumerate(binary):
        if bit == '1':
            qc.x(i)  # Encode '1' as X gate
    return qc

def apply_key_unitary(qc, key_ch):
    """Apply key as XOR unitary operation (X gate for 1s in key)"""
    key_bin = format(ord(key_ch), '08b')
    for i, bit in enumerate(key_bin):
        if bit == '1':
            qc.x(i)
    return qc

def measure_qc(qc):
    """Measure and return the corresponding ASCII char"""
    qc.measure(range(8), range(8))
    job = simulator.run(qc, shots=1)
    result = job.result()
    measured_val = list(result.get_counts().keys())[0]

    # Reverse bitstring (Qiskit outputs little-endian order)
    measured_val = measured_val[::-1]

    return chr(int(measured_val, 2))

def encrypt_qfa(plaintext, key):
    ciphertext = ""
    for i, ch in enumerate(plaintext):
        qc = char_to_qubits(ch)
        qc = apply_key_unitary(qc, key[i % len(key)])
        cipher_ch = measure_qc(qc)
        ciphertext += cipher_ch
    return ciphertext

def decrypt_qfa(ciphertext, key):
    plaintext = ""
    for i, ch in enumerate(ciphertext):
        qc = char_to_qubits(ch)
        qc = apply_key_unitary(qc, key[i % len(key)])  # Apply key again (X is its own inverse)
        plain_ch = measure_qc(qc)
        plaintext += plain_ch
    return plaintext

def ciphertext_to_hex(ciphertext: str) -> str:
    """Convert ciphertext string (may have non-printable chars) into hex view."""
    return " ".join(f"{ord(c):02x}" for c in ciphertext)


# ---------------- Example Run ----------------
if __name__ == "__main__":
    text = "Hello"
    key = "K"

    print("Original Plaintext:", text)

    cipher = encrypt_qfa(text, key)

    # Show ciphertext in hex so it's visible even if chars are unprintable
    cipher_hex = " ".join(f"{ord(c):02x}" for c in cipher)
    print("Encrypted Ciphertext (hex):", cipher_hex)

    decrypted = decrypt_qfa(cipher, key)
    print("Decrypted Plaintext:", decrypted)
