"""
Test cases for the Quantum Finite Automata Encryption/Decryption project
This file contains comprehensive test cases that demonstrate the capabilities
of both classical and probabilistic QFA implementations.
"""

from classical_qfa_cipher import encrypt_qfa, decrypt_qfa, ciphertext_to_hex
from probabilistic_qfa import prob_encrypt_text, prob_decrypt_text_from_bytes

def test_classical_qfa_basic():
    """Test basic classical QFA encryption/decryption"""
    print("=" * 60)
    print("TEST 1: Basic Classical QFA Encryption")
    print("=" * 60)
    
    test_cases = [
        ("HELLO", "K"),
        ("WORLD", "SECRET"),
        ("QFA", "KEY"),
        ("A", "B"),
        ("Test123", "MyKey")
    ]
    
    for plaintext, key in test_cases:
        print(f"\nPlaintext: '{plaintext}'")
        print(f"Key: '{key}'")
        
        # Encrypt
        ciphertext = encrypt_qfa(plaintext, key)
        cipher_hex = ciphertext_to_hex(ciphertext)
        print(f"Encrypted (hex): {cipher_hex}")
        
        # Decrypt
        decrypted = decrypt_qfa(ciphertext, key)
        print(f"Decrypted: '{decrypted}'")
        
        # Verify
        success = plaintext == decrypted
        print(f"✅ Success: {success}" if success else f"❌ Failed: {success}")
        
        # Show bit-by-bit process for first character
        if len(plaintext) > 0:
            char = plaintext[0]
            key_char = key[0]
            char_bin = format(ord(char), '08b')
            key_bin = format(ord(key_char), '08b')
            result_bin = ''.join('1' if char_bin[i] != key_bin[i] else '0' for i in range(8))
            
            print(f"  Bit-level for '{char}':")
            print(f"    Char binary:   {char_bin}")
            print(f"    Key binary:    {key_bin}")
            print(f"    XOR result:    {result_bin}")
            print(f"    Result char:   '{chr(int(result_bin, 2))}'")

def test_probabilistic_qfa():
    """Test probabilistic QFA encryption/decryption"""
    print("\n" + "=" * 60)
    print("TEST 2: Probabilistic QFA")
    print("=" * 60)
    
    test_cases = [
        ("HELLO", "K", 1024, 1.047),
        ("QFA", "SECRET", 512, 0.785),
        ("TEST", "KEY", 1024, 1.571)
    ]
    
    for plaintext, key, shots, theta in test_cases:
        print(f"\nPlaintext: '{plaintext}'")
        print(f"Key: '{key}'")
        print(f"Shots: {shots}, Theta: {theta}")
        
        # Encrypt
        enc_results, chosen_bytes, cipher_hex = prob_encrypt_text(plaintext, key, shots, theta)
        print(f"Encrypted (hex): {cipher_hex}")
        
        # Decrypt
        per_char_decrypt, recovered_bytes, recovered_text = prob_decrypt_text_from_bytes(
            chosen_bytes, key, shots, theta
        )
        print(f"Decrypted: '{recovered_text}'")
        
        # Calculate and display fidelity
        fidelities = []
        for i, (counts, probs) in enumerate(per_char_decrypt):
            if i < len(plaintext):
                original_byte = ord(plaintext[i])
                prob_of_original = probs.get(original_byte, 0.0)
                fidelities.append(prob_of_original)
                print(f"  Char '{plaintext[i]}' fidelity: {prob_of_original:.3f}")
        
        avg_fidelity = sum(fidelities) / len(fidelities) if fidelities else 0
        print(f"Average Fidelity: {avg_fidelity:.3f}")
        
        # Success based on fidelity threshold
        success = avg_fidelity > 0.7
        print(f"✅ High Fidelity: {success}" if success else f"⚠️  Lower Fidelity: {not success}")

def test_edge_cases():
    """Test edge cases and special scenarios"""
    print("\n" + "=" * 60)
    print("TEST 3: Edge Cases")
    print("=" * 60)
    
    # Empty string
    print("\n--- Empty String Test ---")
    try:
        result = encrypt_qfa("", "K")
        print(f"Empty string encryption: '{result}' (length: {len(result)})")
    except Exception as e:
        print(f"Empty string error: {e}")
    
    # Single character
    print("\n--- Single Character Test ---")
    single_encrypted = encrypt_qfa("A", "B")
    single_decrypted = decrypt_qfa(single_encrypted, "B")
    print(f"Single char 'A' + key 'B' -> '{single_decrypted}' ✅" if single_decrypted == "A" else "❌")
    
    # Key longer than plaintext
    print("\n--- Long Key Test ---")
    long_key_encrypted = encrypt_qfa("Hi", "VERYLONGKEY")
    long_key_decrypted = decrypt_qfa(long_key_encrypted, "VERYLONGKEY")
    print(f"'Hi' + long key -> '{long_key_decrypted}' ✅" if long_key_decrypted == "Hi" else "❌")
    
    # Plaintext longer than key (cycling)
    print("\n--- Key Cycling Test ---")
    cycling_encrypted = encrypt_qfa("HELLO WORLD", "AB")
    cycling_decrypted = decrypt_qfa(cycling_encrypted, "AB")
    print(f"'HELLO WORLD' + key 'AB' -> '{cycling_decrypted}' ✅" if cycling_decrypted == "HELLO WORLD" else "❌")

def test_security_properties():
    """Test security properties of the encryption"""
    print("\n" + "=" * 60)
    print("TEST 4: Security Properties")
    print("=" * 60)
    
    plaintext = "SECRET MESSAGE"
    key1 = "CORRECT_KEY"
    key2 = "WRONG_KEY"
    
    # Encrypt with correct key
    ciphertext = encrypt_qfa(plaintext, key1)
    print(f"Original: '{plaintext}'")
    print(f"Encrypted: {ciphertext_to_hex(ciphertext)}")
    
    # Decrypt with correct key
    correct_decrypt = decrypt_qfa(ciphertext, key1)
    print(f"Correct key decrypt: '{correct_decrypt}' ✅" if correct_decrypt == plaintext else "❌")
    
    # Decrypt with wrong key
    wrong_decrypt = decrypt_qfa(ciphertext, key2)
    print(f"Wrong key decrypt: '{wrong_decrypt}'")
    print(f"Wrong key produces garbage: ✅" if wrong_decrypt != plaintext else "❌ Security issue!")

def demonstrate_quantum_properties():
    """Demonstrate quantum properties specific to QFA"""
    print("\n" + "=" * 60)
    print("TEST 5: Quantum Properties Demonstration")
    print("=" * 60)
    
    plaintext = "QUANTUM"
    key = "KEY"
    
    print(f"Demonstrating quantum properties with '{plaintext}' and key '{key}'")
    
    # Show reversibility (fundamental quantum property)
    print("\n--- Reversibility ---")
    encrypted = encrypt_qfa(plaintext, key)
    decrypted = decrypt_qfa(encrypted, key)
    double_encrypted = encrypt_qfa(decrypted, key)
    
    print(f"Original:       '{plaintext}'")
    print(f"Encrypted:      {ciphertext_to_hex(encrypted)}")
    print(f"Decrypted:      '{decrypted}'")
    print(f"Re-encrypted:   {ciphertext_to_hex(double_encrypted)}")
    print(f"Reversible: ✅" if encrypted == double_encrypted else "❌")
    
    # Show superposition effects in probabilistic version
    print("\n--- Probabilistic Superposition ---")
    for theta in [0.5, 1.0, 1.5, 2.0]:
        _, _, cipher_hex = prob_encrypt_text("Q", "K", 100, theta)
        print(f"Theta {theta:.1f}: {cipher_hex}")

if __name__ == "__main__":
    print("🔬 QUANTUM FINITE AUTOMATA TEST SUITE")
    print("Testing encryption/decryption implementations")
    
    test_classical_qfa_basic()
    test_probabilistic_qfa()
    test_edge_cases()
    test_security_properties()
    demonstrate_quantum_properties()
    
    print("\n" + "=" * 60)
    print("✅ TEST SUITE COMPLETED")
    print("=" * 60)
    print("\n🎯 Key Findings:")
    print("• Classical QFA provides deterministic encryption/decryption")
    print("• Probabilistic QFA introduces quantum uncertainty")
    print("• Both methods demonstrate quantum reversibility")
    print("• Security depends on key secrecy (symmetric encryption)")
    print("• Fidelity in probabilistic mode varies with quantum parameters")