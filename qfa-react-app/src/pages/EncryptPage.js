import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Copy, Key, MessageSquare, Shield, AlertCircle, CheckCircle, Shuffle, Activity, RefreshCw, Zap } from 'lucide-react';
import QFACipher from '../utils/qfaCipher';
import ProbabilisticQFA from '../utils/probabilisticQFA';

const EncryptPage = () => {
  const [message, setMessage] = useState('');
  const [key, setKey] = useState('');
  const [encryptedResult, setEncryptedResult] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [error, setError] = useState('');
  const [showStats, setShowStats] = useState(false);
  const [encryptionStats, setEncryptionStats] = useState(null);
  const [encryptionMode, setEncryptionMode] = useState('classical'); // 'classical' or 'probabilistic'
  const [probabilisticResults, setProbabilisticResults] = useState(null);

  const cipher = new QFACipher();
  const probabilisticQFA = new ProbabilisticQFA();

  useEffect(() => {
    if (copySuccess) {
      const timer = setTimeout(() => setCopySuccess(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [copySuccess]);

  const generateRandomKey = () => {
    const newKey = cipher.generateRandomKey(16);
    setKey(newKey);
  };

  const handleEncrypt = async () => {
    if (!message.trim()) {
      setError('Please enter a message to encrypt');
      return;
    }

    if (!key.trim()) {
      setError('Please enter an encryption key');
      return;
    }

    setIsProcessing(true);
    setError('');
    
    try {
      // Simulate processing time for better UX
      await new Promise(resolve => setTimeout(resolve, 500));
      
      let encrypted, stats;
      
      if (encryptionMode === 'probabilistic') {
        // Use Probabilistic QFA
        const result = probabilisticQFA.encryptWithEmbeddedKey(message, key);
        const analysis = probabilisticQFA.getEncryptionAnalysis(message, key);
        
        encrypted = result.encryptedWithKey;
        stats = {
          ...result.stats,
          quantumEntropy: analysis.security.quantumEntropy.toFixed(3),
          fidelity: (analysis.security.fidelity * 100).toFixed(2) + '%',
          superpositionStates: analysis.quantum.superpositionStates,
          measurementShots: analysis.quantum.measurementShots,
          encryptionMode: 'Probabilistic QFA',
          estimatedStrength: analysis.security.keyStrength.strength,
          keyComplexity: analysis.security.keyStrength.entropy / 100, // Normalize to 0-1
          messageLength: message.length,
          keyLength: key.length,
          keyCoverage: 1.0, // Full coverage in probabilistic mode
          uniqueChars: new Set(message).size
        };
        
        setProbabilisticResults(result.perCharResults);
      } else {
        // Use Classical QFA
        encrypted = cipher.encryptWithEmbeddedKey(message, key);
        stats = cipher.analyzeEncryption(message, key);
        stats.encryptionMode = 'Classical QFA';
      }
      
      setEncryptedResult(encrypted);
      setEncryptionStats(stats);
      setShowStats(true);
    } catch (err) {
      setError(err.message || 'Encryption failed');
    } finally {
      setIsProcessing(false);
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(encryptedResult);
      setCopySuccess(true);
    } catch (err) {
      setError('Failed to copy to clipboard');
    }
  };

  const clearAll = () => {
    setMessage('');
    setKey('');
    setEncryptedResult('');
    setError('');
    setShowStats(false);
    setEncryptionStats(null);
  };

  return (
    <div className="page-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="encrypt-page"
      >
        <h1>
          <Lock className="inline" size={48} />
          Quantum Encryption
        </h1>
        
        <p className="text-center mb-2" style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem' }}>
          Secure your messages using Quantum Finite Automata encryption with embedded key technology
        </p>

        {/* Encryption Mode Selector */}
        <div className="glass-card">
          <h2>
            <Zap size={24} />
            Encryption Mode
          </h2>
          
          <div className="mode-selector">
            <div className="mode-options">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`mode-option ${encryptionMode === 'classical' ? 'active' : ''}`}
                onClick={() => setEncryptionMode('classical')}
              >
                <Shield size={20} />
                <div>
                  <div className="mode-title">Classical QFA</div>
                  <div className="mode-desc">Deterministic quantum gates</div>
                </div>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`mode-option ${encryptionMode === 'probabilistic' ? 'active' : ''}`}
                onClick={() => setEncryptionMode('probabilistic')}
              >
                <Activity size={20} />
                <div>
                  <div className="mode-title">Probabilistic QFA</div>
                  <div className="mode-desc">Quantum superposition & interference</div>
                </div>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Input Section */}
        <div className="glass-card">
          <h2>
            <MessageSquare size={24} />
            Message Input
          </h2>
          
          <div className="input-group mb-2">
            <label htmlFor="message">Your Message:</label>
            <textarea
              id="message"
              className="quantum-textarea"
              placeholder="Enter your secret message here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows="6"
            />
            <div className="input-info">
              Characters: {message.length} | Estimated size: {Math.ceil(message.length * 1.33)}B
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="key">Encryption Key:</label>
            <div className="key-input-container">
              <input
                id="key"
                type="text"
                className="quantum-input"
                placeholder="Enter your encryption key..."
                value={key}
                onChange={(e) => setKey(e.target.value)}
              />
              <button
                className="secondary-button key-gen-btn"
                onClick={generateRandomKey}
                title="Generate Random Key"
              >
                <Shuffle size={16} />
                Generate
              </button>
            </div>
            <div className="input-info">
              Key length: {key.length} | Strength: {
                key.length >= 16 ? 'Strong' : 
                key.length >= 8 ? 'Medium' : 
                key.length > 0 ? 'Weak' : 'None'
              }
            </div>
          </div>

          <div className="action-buttons">
            <button
              className="quantum-button"
              onClick={handleEncrypt}
              disabled={isProcessing || !message.trim() || !key.trim()}
            >
              {isProcessing ? (
                <>
                  <div className="loading-spinner"></div>
                  Processing...
                </>
              ) : (
                <>
                  <Lock size={20} />
                  Encrypt Message
                </>
              )}
            </button>
            
            <button
              className="secondary-button"
              onClick={clearAll}
            >
              Clear All
            </button>
          </div>
        </div>

        {/* Error Display */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="error-message"
            >
              <AlertCircle size={20} />
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results Section */}
        <AnimatePresence>
          {encryptedResult && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass-card"
            >
              <h2>
                <Shield size={24} />
                Encrypted Result
              </h2>
              
              <div className="result-container">
                <div className="encrypted-output">
                  <label>Encrypted Message (with embedded key):</label>
                  <div className="encrypted-text">
                    {encryptedResult}
                  </div>
                  <button
                    className="copy-button"
                    onClick={copyToClipboard}
                  >
                    {copySuccess ? (
                      <>
                        <CheckCircle size={16} />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy size={16} />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="info-message">
                <Shield size={20} />
                <div>
                  <strong>Secure Format:</strong> This encrypted message contains your key safely embedded within it.
                  Share this code with your recipient - they won't need the original key to decrypt it!
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Encryption Stats */}
        <AnimatePresence>
          {showStats && encryptionStats && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass-card"
            >
              <h2>
                <Key size={24} />
                Encryption Analysis
              </h2>
              
              <div className="stats-grid">
                <div className="stat-item">
                  <div className="stat-label">Message Length</div>
                  <div className="stat-value">{encryptionStats.messageLength || 0} chars</div>
                </div>
                
                <div className="stat-item">
                  <div className="stat-label">Key Length</div>
                  <div className="stat-value">{encryptionStats.keyLength || 0} chars</div>
                </div>
                
                <div className="stat-item">
                  <div className="stat-label">Key Coverage</div>
                  <div className="stat-value">{((encryptionStats.keyCoverage || 0) * 100).toFixed(1)}%</div>
                </div>
                
                <div className="stat-item">
                  <div className="stat-label">Unique Characters</div>
                  <div className="stat-value">{encryptionStats.uniqueChars || 0}</div>
                </div>
                
                <div className="stat-item">
                  <div className="stat-label">Key Complexity</div>
                  <div className="stat-value">{((encryptionStats.keyComplexity || 0) * 100).toFixed(0)}%</div>
                </div>
                
                <div className="stat-item">
                  <div className="stat-label">Security Level</div>
                  <div className={`stat-value ${encryptionStats.estimatedStrength?.toLowerCase() || 'unknown'}`}>
                    {encryptionStats.estimatedStrength || 'N/A'}
                  </div>
                </div>
              </div>
              
              <div className="security-tips">
                <h3>💡 Security Tips:</h3>
                <ul>
                  <li>Use longer keys (16+ characters) for better security</li>
                  <li>Include uppercase, lowercase, numbers, and symbols in your key</li>
                  <li>Never share your original key - only share the encrypted result</li>
                  <li>Store your keys securely for future reference</li>
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Probabilistic Results */}
        <AnimatePresence>
          {encryptionMode === 'probabilistic' && probabilisticResults && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass-card"
            >
              <h2>
                <Activity size={24} />
                Probabilistic Quantum Analysis
              </h2>
              
              <div className="probabilistic-info">
                <div className="info-message">
                  <Activity size={20} />
                  <div>
                    <strong>Quantum Superposition:</strong> Each character exists in multiple states simultaneously,
                    providing enhanced security through quantum uncertainty.
                  </div>
                </div>
              </div>

              <div className="char-analysis">
                <h3>Per-Character Quantum States:</h3>
                <div className="char-grid">
                  {probabilisticResults.map((result, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="char-result"
                    >
                      <div className="char-header">
                        <span className="char-display">'{message[index]}'</span>
                        <span className="char-index">Char #{index + 1}</span>
                      </div>
                      
                      <div className="quantum-stats">
                        <div className="quantum-stat">
                          <span className="stat-label">Cipher Byte:</span>
                          <span className="stat-value">{result.cipherByte} (0x{result.cipherByte.toString(16).padStart(2, '0')})</span>
                        </div>
                        
                        <div className="quantum-stat">
                          <span className="stat-label">Probability:</span>
                          <span className="stat-value">{(result.probability * 100).toFixed(2)}%</span>
                        </div>
                        
                        <div className="quantum-stat">
                          <span className="stat-label">Fidelity:</span>
                          <span className="stat-value">{(result.fidelity * 100).toFixed(2)}%</span>
                        </div>
                        
                        <div className="quantum-stat">
                          <span className="stat-label">Quantum States:</span>
                          <span className="stat-value">{Object.keys(result.distribution).length}</span>
                        </div>
                      </div>

                      <div className="probability-bar">
                        <div 
                          className="probability-fill" 
                          style={{ width: `${result.probability * 100}%` }}
                        ></div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {encryptionStats && (
                <div className="quantum-summary">
                  <h3>Quantum Encryption Summary:</h3>
                  <div className="summary-grid">
                    <div className="summary-item">
                      <span className="summary-label">Total Superposition States:</span>
                      <span className="summary-value">{encryptionStats.superpositionStates?.toLocaleString() || 'N/A'}</span>
                    </div>
                    
                    <div className="summary-item">
                      <span className="summary-label">Quantum Entropy:</span>
                      <span className="summary-value">{encryptionStats.quantumEntropy || 'N/A'} bits</span>
                    </div>
                    
                    <div className="summary-item">
                      <span className="summary-label">Average Fidelity:</span>
                      <span className="summary-value">{encryptionStats.fidelity || 'N/A'}</span>
                    </div>
                    
                    <div className="summary-item">
                      <span className="summary-label">Measurement Shots:</span>
                      <span className="summary-value">{encryptionStats.measurementShots?.toLocaleString() || 'N/A'}</span>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* How it Works */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card"
        >
          <h2>🔬 How QFA Encryption Works</h2>
          
          <div className="process-steps">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h4>Character Processing</h4>
                <p>Each character is converted to 8-bit quantum states (qubits)</p>
              </div>
            </div>
            
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h4>Quantum Gates</h4>
                <p>X gates are applied based on key bits (quantum XOR operation)</p>
              </div>
            </div>
            
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h4>Key Embedding</h4>
                <p>Your key is encrypted and embedded within the message for secure sharing</p>
              </div>
            </div>
            
            <div className="step">
              <div className="step-number">4</div>
              <div className="step-content">
                <h4>Base64 Encoding</h4>
                <p>The result is encoded for safe transmission across any platform</p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default EncryptPage;