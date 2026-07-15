// Quantum Finite Automata Encryption/Decryption Utilities

class QFAError extends Error {
  constructor(message) {
    super(message);
    this.name = 'QFAError';
  }
}

export class QFACipher {
  constructor() {
    this.keyDelimiter = '|||QFA|||';
    this.versionTag = 'QFA1.0';
  }

  // Convert character to 8-bit binary
  charToBinary(char) {
    return char.charCodeAt(0).toString(2).padStart(8, '0');
  }

  // Convert binary to character
  binaryToChar(binary) {
    return String.fromCharCode(parseInt(binary, 2));
  }

  // Apply quantum XOR operation (X gate for each bit)
  applyQuantumXOR(charBinary, keyBinary) {
    let result = '';
    for (let i = 0; i < 8; i++) {
      // XOR operation: different bits = 1, same bits = 0
      result += charBinary[i] !== keyBinary[i] ? '1' : '0';
    }
    return result;
  }

  // Encrypt a single character
  encryptChar(char, keyChar) {
    const charBinary = this.charToBinary(char);
    const keyBinary = this.charToBinary(keyChar);
    const encryptedBinary = this.applyQuantumXOR(charBinary, keyBinary);
    return this.binaryToChar(encryptedBinary);
  }

  // Decrypt a single character (same as encrypt since XOR is its own inverse)
  decryptChar(encryptedChar, keyChar) {
    return this.encryptChar(encryptedChar, keyChar);
  }

  // Encrypt message and embed key
  encryptWithEmbeddedKey(message, key) {
    if (!message || !key) {
      throw new QFAError('Message and key cannot be empty');
    }

    let encrypted = '';
    for (let i = 0; i < message.length; i++) {
      const keyChar = key[i % key.length];
      encrypted += this.encryptChar(message[i], keyChar);
    }

    // Create embedded format: VERSION|ENCRYPTED_KEY|ENCRYPTED_MESSAGE
    const encryptedKey = this.encryptString(key, 'QFA_MASTER_KEY_2024');
    const embeddedData = `${this.versionTag}${this.keyDelimiter}${encryptedKey}${this.keyDelimiter}${encrypted}`;
    
    // Encode to Base64 for safe transmission
    return btoa(embeddedData);
  }

  // Decrypt message and extract embedded key
  decryptFromEmbedded(embeddedEncrypted) {
    try {
      // Decode from Base64
      const decoded = atob(embeddedEncrypted);
      const parts = decoded.split(this.keyDelimiter);

      if (parts.length !== 3 || parts[0] !== this.versionTag) {
        throw new QFAError('Invalid encrypted format');
      }

      const [version, encryptedKey, encryptedMessage] = parts;
      
      // Decrypt the key
      const key = this.decryptString(encryptedKey, 'QFA_MASTER_KEY_2024');
      
      // Decrypt the message
      let decrypted = '';
      for (let i = 0; i < encryptedMessage.length; i++) {
        const keyChar = key[i % key.length];
        decrypted += this.decryptChar(encryptedMessage[i], keyChar);
      }

      return {
        message: decrypted,
        key: key,
        success: true
      };
    } catch (error) {
      throw new QFAError(`Decryption failed: ${error.message}`);
    }
  }

  // Helper method to encrypt/decrypt strings
  encryptString(text, key) {
    let result = '';
    for (let i = 0; i < text.length; i++) {
      const keyChar = key[i % key.length];
      result += this.encryptChar(text[i], keyChar);
    }
    return result;
  }

  decryptString(encrypted, key) {
    return this.encryptString(encrypted, key); // XOR is its own inverse
  }

  // Generate secure random key
  generateRandomKey(length = 16) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
    let key = '';
    for (let i = 0; i < length; i++) {
      key += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return key;
  }

  // Analyze encryption strength
  analyzeEncryption(message, key) {
    const stats = {
      messageLength: message.length,
      keyLength: key.length,
      keyCoverage: key.length / message.length,
      uniqueChars: new Set(message).size,
      keyComplexity: this.calculateComplexity(key),
      estimatedStrength: 'Low'
    };

    // Calculate estimated strength
    if (stats.keyLength >= 16 && stats.keyComplexity > 0.7) {
      stats.estimatedStrength = 'High';
    } else if (stats.keyLength >= 8 && stats.keyComplexity > 0.5) {
      stats.estimatedStrength = 'Medium';
    }

    return stats;
  }

  calculateComplexity(key) {
    const hasLower = /[a-z]/.test(key);
    const hasUpper = /[A-Z]/.test(key);
    const hasNumbers = /\d/.test(key);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(key);
    
    return (hasLower + hasUpper + hasNumbers + hasSpecial) / 4;
  }
}

// QFA State Machine for educational purposes
export class QFAStateMachine {
  constructor() {
    this.states = ['q0', 'q1', 'q2', 'q3', 'qf'];
    this.currentState = 'q0';
    this.transitions = [];
    this.processedChars = [];
  }

  reset() {
    this.currentState = 'q0';
    this.transitions = [];
    this.processedChars = [];
  }

  processCharacter(char, key) {
    const steps = [];
    
    // q0 -> q1: Accept input
    steps.push({
      from: 'q0',
      to: 'q1',
      action: 'Read character',
      data: { char, key }
    });

    // q1 -> q2: Convert to qubits
    const charBinary = char.charCodeAt(0).toString(2).padStart(8, '0');
    const keyBinary = key.charCodeAt(0).toString(2).padStart(8, '0');
    
    steps.push({
      from: 'q1',
      to: 'q2',
      action: 'Convert to qubits',
      data: { charBinary, keyBinary }
    });

    // q2 -> q3: Apply quantum gates
    let resultBinary = '';
    for (let i = 0; i < 8; i++) {
      resultBinary += charBinary[i] !== keyBinary[i] ? '1' : '0';
    }
    
    steps.push({
      from: 'q2',
      to: 'q3',
      action: 'Apply X gates',
      data: { resultBinary }
    });

    // q3 -> qf: Measure result
    const resultChar = String.fromCharCode(parseInt(resultBinary, 2));
    steps.push({
      from: 'q3',
      to: 'qf',
      action: 'Measure qubits',
      data: { resultChar }
    });

    this.transitions.push(...steps);
    this.processedChars.push({
      original: char,
      key: key,
      result: resultChar,
      steps: steps
    });

    return steps;
  }

  getStateDescription(state) {
    const descriptions = {
      'q0': 'Initial state - Ready to accept input',
      'q1': 'Reading state - Processing character input',
      'q2': 'Processing state - Applying quantum gates',
      'q3': 'Measuring state - Collapsing quantum states',
      'qf': 'Final state - Character processing complete'
    };
    return descriptions[state] || 'Unknown state';
  }
}

export { QFAError };
export default QFACipher;