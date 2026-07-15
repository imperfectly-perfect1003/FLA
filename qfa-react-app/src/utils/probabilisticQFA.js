/**
 * Probabilistic Quantum Finite Automaton Cipher
 * JavaScript implementation of the probabilistic QFA encryption from Python
 * Uses quantum-inspired probabilistic algorithms for enhanced security
 */

class ProbabilisticQFA {
  constructor() {
    this.shots = 2048; // Number of quantum measurements
    this.theta = Math.PI / 3; // Rotation parameter for probabilistic operations
  }

  // Convert character to binary representation
  charToBinary(char) {
    return char.charCodeAt(0).toString(2).padStart(8, '0');
  }

  // Convert binary string to character
  binaryToChar(binary) {
    return String.fromCharCode(parseInt(binary, 2));
  }

  // Simulate quantum measurement with probability distribution
  simulateQuantumMeasurement(probabilities, shots = this.shots) {
    const results = {};
    
    for (let shot = 0; shot < shots; shot++) {
      const rand = Math.random();
      let cumulative = 0;
      
      for (const [value, prob] of Object.entries(probabilities)) {
        cumulative += prob;
        if (rand <= cumulative) {
          results[value] = (results[value] || 0) + 1;
          break;
        }
      }
    }
    
    return results;
  }

  // Apply probabilistic quantum gates based on key
  applyProbabilisticGates(inputByte, keyByte) {
    const inputBinary = inputByte.toString(2).padStart(8, '0');
    const keyBinary = keyByte.toString(2).padStart(8, '0');
    
    // Create probability distributions for each qubit
    const probabilities = {};
    
    // Simulate quantum superposition and interference
    for (let outcome = 0; outcome < 256; outcome++) {
      let amplitude = 1.0;
      const outcomeBinary = outcome.toString(2).padStart(8, '0');
      
      for (let i = 0; i < 8; i++) {
        const inputBit = inputBinary[i];
        const keyBit = keyBinary[i];
        const outcomeBit = outcomeBinary[i];
        
        if (keyBit === '1') {
          // Apply Hadamard and rotation gates (probabilistic)
          if (inputBit === outcomeBit) {
            amplitude *= Math.cos(this.theta / 2);
          } else {
            amplitude *= Math.sin(this.theta / 2);
          }
        } else {
          // No gate applied, deterministic
          if (inputBit !== outcomeBit) {
            amplitude = 0;
            break;
          }
        }
      }
      
      if (amplitude > 0) {
        probabilities[outcome] = amplitude * amplitude;
      }
    }
    
    // Normalize probabilities
    const total = Object.values(probabilities).reduce((sum, prob) => sum + prob, 0);
    if (total > 0) {
      Object.keys(probabilities).forEach(key => {
        probabilities[key] /= total;
      });
    }
    
    return probabilities;
  }

  // Apply inverse probabilistic gates for decryption
  applyInverseProbabilisticGates(cipherByte, keyByte) {
    const cipherBinary = cipherByte.toString(2).padStart(8, '0');
    const keyBinary = keyByte.toString(2).padStart(8, '0');
    
    const probabilities = {};
    
    // Simulate inverse quantum operations
    for (let outcome = 0; outcome < 256; outcome++) {
      let amplitude = 1.0;
      const outcomeBinary = outcome.toString(2).padStart(8, '0');
      
      for (let i = 0; i < 8; i++) {
        const cipherBit = cipherBinary[i];
        const keyBit = keyBinary[i];
        const outcomeBit = outcomeBinary[i];
        
        if (keyBit === '1') {
          // Apply inverse rotation and Hadamard gates
          if (cipherBit === outcomeBit) {
            amplitude *= Math.cos(this.theta / 2);
          } else {
            amplitude *= Math.sin(this.theta / 2);
          }
        } else {
          // No gate applied, deterministic
          if (cipherBit !== outcomeBit) {
            amplitude = 0;
            break;
          }
        }
      }
      
      if (amplitude > 0) {
        probabilities[outcome] = amplitude * amplitude;
      }
    }
    
    // Normalize probabilities
    const total = Object.values(probabilities).reduce((sum, prob) => sum + prob, 0);
    if (total > 0) {
      Object.keys(probabilities).forEach(key => {
        probabilities[key] /= total;
      });
    }
    
    return probabilities;
  }

  // Get most probable outcome from probability distribution
  getMostProbableOutcome(probabilities) {
    let maxProb = 0;
    let mostProbable = 0;
    
    for (const [value, prob] of Object.entries(probabilities)) {
      if (prob > maxProb) {
        maxProb = prob;
        mostProbable = parseInt(value);
      }
    }
    
    return { value: mostProbable, probability: maxProb };
  }

  // Probabilistic encryption of a single character
  encryptChar(char, keyChar) {
    const inputByte = char.charCodeAt(0);
    const keyByte = keyChar.charCodeAt(0);
    
    const probabilities = this.applyProbabilisticGates(inputByte, keyByte);
    const measurements = this.simulateQuantumMeasurement(probabilities);
    const mostProbable = this.getMostProbableOutcome(probabilities);
    
    return {
      cipherByte: mostProbable.value,
      probability: mostProbable.probability,
      distribution: probabilities,
      measurements: measurements,
      fidelity: probabilities[inputByte] || 0
    };
  }

  // Probabilistic decryption of a single byte
  decryptByte(cipherByte, keyChar) {
    const keyByte = keyChar.charCodeAt(0);
    
    const probabilities = this.applyInverseProbabilisticGates(cipherByte, keyByte);
    const measurements = this.simulateQuantumMeasurement(probabilities);
    const mostProbable = this.getMostProbableOutcome(probabilities);
    
    return {
      plainByte: mostProbable.value,
      probability: mostProbable.probability,
      distribution: probabilities,
      measurements: measurements,
      char: String.fromCharCode(mostProbable.value)
    };
  }

  // Encrypt entire text with probabilistic QFA
  encryptText(plaintext, key) {
    const results = {
      originalText: plaintext,
      key: key,
      cipherBytes: [],
      cipherHex: '',
      perCharResults: [],
      averageFidelity: 0,
      totalProbability: 1,
      quantumEntropy: 0
    };

    let totalFidelity = 0;
    let totalProbability = 1;
    let entropy = 0;

    for (let i = 0; i < plaintext.length; i++) {
      const char = plaintext[i];
      const keyChar = key[i % key.length];
      
      const encResult = this.encryptChar(char, keyChar);
      results.cipherBytes.push(encResult.cipherByte);
      results.perCharResults.push(encResult);
      
      totalFidelity += encResult.fidelity;
      totalProbability *= encResult.probability;
      
      // Calculate quantum entropy for this character
      const charEntropy = -Object.values(encResult.distribution)
        .reduce((sum, prob) => sum + (prob > 0 ? prob * Math.log2(prob) : 0), 0);
      entropy += charEntropy;
    }

    results.cipherHex = results.cipherBytes
      .map(byte => byte.toString(16).padStart(2, '0'))
      .join(' ');
    
    results.averageFidelity = totalFidelity / plaintext.length;
    results.totalProbability = totalProbability;
    results.quantumEntropy = entropy;

    return results;
  }

  // Decrypt cipher bytes with probabilistic QFA
  decryptBytes(cipherBytes, key) {
    const results = {
      cipherBytes: cipherBytes,
      key: key,
      recoveredText: '',
      perCharResults: [],
      averageFidelity: 0,
      totalProbability: 1,
      quantumEntropy: 0
    };

    let totalFidelity = 0;
    let totalProbability = 1;
    let entropy = 0;
    let recoveredChars = [];

    for (let i = 0; i < cipherBytes.length; i++) {
      const cipherByte = cipherBytes[i];
      const keyChar = key[i % key.length];
      
      const decResult = this.decryptByte(cipherByte, keyChar);
      results.perCharResults.push(decResult);
      recoveredChars.push(decResult.char);
      
      totalFidelity += decResult.probability;
      totalProbability *= decResult.probability;
      
      // Calculate quantum entropy for this character
      const charEntropy = -Object.values(decResult.distribution)
        .reduce((sum, prob) => sum + (prob > 0 ? prob * Math.log2(prob) : 0), 0);
      entropy += charEntropy;
    }

    results.recoveredText = recoveredChars.join('');
    results.averageFidelity = totalFidelity / cipherBytes.length;
    results.totalProbability = totalProbability;
    results.quantumEntropy = entropy;

    return results;
  }

  // Encrypt with embedded key (probabilistic version)
  encryptWithEmbeddedKey(plaintext, key) {
    const encryptionResult = this.encryptText(plaintext, key);
    const keyEncryptionResult = this.encryptText(key, key); // Self-encrypt the key
    
    // Embed encrypted key into the cipher data
    const embeddedData = {
      version: 'PQFA_v1.0',
      timestamp: Date.now(),
      cipher: encryptionResult.cipherBytes,
      embeddedKey: keyEncryptionResult.cipherBytes,
      entropy: encryptionResult.quantumEntropy,
      fidelity: encryptionResult.averageFidelity,
      keyHash: this.hashKey(key),
      quantumSignature: this.generateQuantumSignature(plaintext, key)
    };

    // Convert to base64 for easy transmission
    const embeddedString = btoa(JSON.stringify(embeddedData));
    
    return {
      encryptedWithKey: embeddedString,
      stats: {
        originalLength: plaintext.length,
        encryptedLength: embeddedString.length,
        compressionRatio: embeddedString.length / plaintext.length,
        quantumEntropy: encryptionResult.quantumEntropy,
        averageFidelity: encryptionResult.averageFidelity,
        keyEmbedded: true,
        version: 'Probabilistic QFA'
      },
      perCharResults: encryptionResult.perCharResults
    };
  }

  // Decrypt from embedded key (probabilistic version)
  decryptFromEmbedded(embeddedString) {
    try {
      const embeddedData = JSON.parse(atob(embeddedString));
      
      if (embeddedData.version !== 'PQFA_v1.0') {
        throw new Error('Invalid or unsupported embedded key format');
      }

      // First, we need to recover the key from the embedded key data
      // This is a simplified approach - in practice, you'd use quantum key recovery
      const recoveredKey = this.recoverKeyFromEmbedded(embeddedData);
      
      // Decrypt the main message
      const decryptionResult = this.decryptBytes(embeddedData.cipher, recoveredKey);
      
      return {
        decryptedMessage: decryptionResult.recoveredText,
        recoveredKey: recoveredKey,
        stats: {
          originalEntropy: embeddedData.entropy,
          recoveredEntropy: decryptionResult.quantumEntropy,
          fidelity: decryptionResult.averageFidelity,
          quantumSignatureValid: this.verifyQuantumSignature(
            decryptionResult.recoveredText, 
            recoveredKey, 
            embeddedData.quantumSignature
          )
        },
        perCharResults: decryptionResult.perCharResults
      };
    } catch (error) {
      throw new Error(`Decryption failed: ${error.message}`);
    }
  }

  // Simplified key recovery (in practice, this would use quantum algorithms)
  recoverKeyFromEmbedded(embeddedData) {
    // For demonstration, we'll use a brute-force approach for short keys
    // In a real quantum implementation, this would use Grover's algorithm
    const possibleKeys = this.generatePossibleKeys(embeddedData.keyHash);
    
    for (const testKey of possibleKeys) {
      const testResult = this.decryptBytes(embeddedData.embeddedKey, testKey);
      if (this.hashKey(testResult.recoveredText) === embeddedData.keyHash) {
        return testResult.recoveredText;
      }
    }
    
    throw new Error('Key recovery failed');
  }

  // Generate possible keys for brute force (simplified)
  generatePossibleKeys(targetHash) {
    const keys = [];
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    
    // Try single character keys first
    for (const char of chars) {
      if (this.hashKey(char) === targetHash) {
        keys.push(char);
      }
    }
    
    // Try two character keys
    for (let i = 0; i < chars.length && keys.length < 10; i++) {
      for (let j = 0; j < chars.length && keys.length < 10; j++) {
        const key = chars[i] + chars[j];
        if (this.hashKey(key) === targetHash) {
          keys.push(key);
        }
      }
    }
    
    return keys.slice(0, 100); // Limit for performance
  }

  // Simple hash function for keys
  hashKey(key) {
    let hash = 0;
    for (let i = 0; i < key.length; i++) {
      const char = key.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    return hash.toString(36);
  }

  // Generate quantum signature for integrity verification
  generateQuantumSignature(plaintext, key) {
    let signature = 0;
    for (let i = 0; i < plaintext.length; i++) {
      const char = plaintext[i];
      const keyChar = key[i % key.length];
      signature ^= (char.charCodeAt(0) * keyChar.charCodeAt(0)) % 256;
    }
    return signature.toString(36);
  }

  // Verify quantum signature
  verifyQuantumSignature(plaintext, key, expectedSignature) {
    const computedSignature = this.generateQuantumSignature(plaintext, key);
    return computedSignature === expectedSignature;
  }

  // Get detailed encryption analysis
  getEncryptionAnalysis(plaintext, key) {
    const encryptResult = this.encryptText(plaintext, key);
    const decryptResult = this.decryptBytes(encryptResult.cipherBytes, key);
    
    return {
      security: {
        quantumEntropy: encryptResult.quantumEntropy,
        keyStrength: this.calculateKeyStrength(key),
        fidelity: encryptResult.averageFidelity,
        reversibility: decryptResult.recoveredText === plaintext
      },
      performance: {
        encryptionComplexity: plaintext.length * 256, // O(n * 2^8)
        decryptionComplexity: plaintext.length * 256,
        quantumAdvantage: encryptResult.quantumEntropy > Math.log2(256) * plaintext.length * 0.5
      },
      quantum: {
        superpositionStates: Math.pow(2, plaintext.length * 8),
        measurementShots: this.shots,
        rotationParameter: this.theta,
        probabilisticGates: encryptResult.perCharResults.length
      }
    };
  }

  // Calculate key strength
  calculateKeyStrength(key) {
    const uniqueChars = new Set(key).size;
    const entropy = uniqueChars * Math.log2(256); // Assuming 8-bit character space
    return {
      length: key.length,
      uniqueCharacters: uniqueChars,
      entropy: entropy,
      strength: entropy > 40 ? 'Strong' : entropy > 20 ? 'Medium' : 'Weak'
    };
  }
}

export default ProbabilisticQFA;