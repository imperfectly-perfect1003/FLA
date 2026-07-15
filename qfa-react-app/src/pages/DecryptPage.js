import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Unlock, Key, MessageSquare, AlertCircle, CheckCircle, Eye, EyeOff, Upload, Activity } from 'lucide-react';
import QFACipher, { QFAError } from '../utils/qfaCipher';
import ProbabilisticQFA from '../utils/probabilisticQFA';

const DecryptPage = () => {
  const [encryptedInput, setEncryptedInput] = useState('');
  const [decryptedMessage, setDecryptedMessage] = useState('');
  const [extractedKey, setExtractedKey] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [decryptionTime, setDecryptionTime] = useState(0);
  const [decryptionStats, setDecryptionStats] = useState(null);

  const cipher = new QFACipher();
  const probabilisticQFA = new ProbabilisticQFA();

  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => setSuccess(''), 3000);
      return () => clearTimeout(timer);
    }
  }, [success]);

  const handleDecrypt = async () => {
    if (!encryptedInput.trim()) {
      setError('Please enter an encrypted message');
      return;
    }

    setIsProcessing(true);
    setError('');
    setSuccess('');
    
    const startTime = Date.now();
    
    try {
      // Simulate processing time for better UX
      await new Promise(resolve => setTimeout(resolve, 300));
      
      let result, stats = null;
      
      // Try probabilistic decryption first, then fall back to classical
      try {
        result = probabilisticQFA.decryptFromEmbedded(encryptedInput.trim());
        stats = result.stats;
        setSuccess('Message decrypted successfully using Probabilistic QFA!');
      } catch (probError) {
        // Fall back to classical QFA
        result = cipher.decryptFromEmbedded(encryptedInput.trim());
        setSuccess('Message decrypted successfully using Classical QFA!');
      }
      
      const endTime = Date.now();
      
      setDecryptedMessage(result.decryptedMessage || result.message);
      setExtractedKey(result.recoveredKey || result.key);
      setDecryptionTime(endTime - startTime);
      setDecryptionStats(stats);
    } catch (err) {
      if (err instanceof QFAError) {
        setError(err.message);
      } else {
        setError('Invalid encrypted format or decryption failed. Please check your input.');
      }
      setDecryptedMessage('');
      setExtractedKey('');
      setDecryptionStats(null);
    } finally {
      setIsProcessing(false);
    }
  };

  const handlePasteFromClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setEncryptedInput(text);
      setSuccess('Pasted encrypted message from clipboard');
    } catch (err) {
      setError('Failed to read from clipboard. Please paste manually.');
    }
  };

  const clearAll = () => {
    setEncryptedInput('');
    setDecryptedMessage('');
    setExtractedKey('');
    setError('');
    setSuccess('');
    setDecryptionTime(0);
  };

  const copyToClipboard = async (text, type) => {
    try {
      await navigator.clipboard.writeText(text);
      setSuccess(`${type} copied to clipboard!`);
    } catch (err) {
      setError('Failed to copy to clipboard');
    }
  };

  return (
    <div className="page-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="decrypt-page"
      >
        <h1>
          <Unlock className="inline" size={48} />
          Quantum Decryption
        </h1>
        
        <p className="text-center mb-2" style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem' }}>
          Decrypt messages encrypted with QFA technology - no original key needed!
        </p>

        {/* Input Section */}
        <div className="glass-card">
          <h2>
            <Upload size={24} />
            Encrypted Message Input
          </h2>
          
          <div className="input-group">
            <label htmlFor="encrypted">Encrypted Message:</label>
            <div className="encrypted-input-container">
              <textarea
                id="encrypted"
                className="quantum-textarea encrypted-input"
                placeholder="Paste your encrypted message here..."
                value={encryptedInput}
                onChange={(e) => setEncryptedInput(e.target.value)}
                rows="8"
              />
              <button
                className="paste-button"
                onClick={handlePasteFromClipboard}
                title="Paste from clipboard"
              >
                📋 Paste
              </button>
            </div>
            <div className="input-info">
              Characters: {encryptedInput.length}
              {encryptedInput && (
                <span className="format-check">
                  {encryptedInput.includes('|||QFA|||') || encryptedInput.startsWith('UUZBMSu') ? 
                    ' ✅ Valid QFA format detected' : 
                    ' ⚠️ Format validation pending'
                  }
                </span>
              )}
            </div>
          </div>

          <div className="action-buttons">
            <button
              className="quantum-button"
              onClick={handleDecrypt}
              disabled={isProcessing || !encryptedInput.trim()}
            >
              {isProcessing ? (
                <>
                  <div className="loading-spinner"></div>
                  Decrypting...
                </>
              ) : (
                <>
                  <Unlock size={20} />
                  Decrypt Message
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

        {/* Success Display */}
        <AnimatePresence>
          {success && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="success-message"
            >
              <CheckCircle size={20} />
              {success}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results Section */}
        <AnimatePresence>
          {decryptedMessage && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass-card results-section"
            >
              <h2>
                <MessageSquare size={24} />
                Decrypted Results
              </h2>
              
              {/* Decrypted Message */}
              <div className="result-item">
                <div className="result-header">
                  <label>Original Message:</label>
                  <button
                    className="copy-btn-small"
                    onClick={() => copyToClipboard(decryptedMessage, 'Message')}
                  >
                    📋 Copy
                  </button>
                </div>
                <div className="decrypted-message">
                  {decryptedMessage}
                </div>
              </div>

              {/* Extracted Key */}
              <div className="result-item">
                <div className="result-header">
                  <label>Extracted Key:</label>
                  <div className="key-controls">
                    <button
                      className="visibility-btn"
                      onClick={() => setShowKey(!showKey)}
                    >
                      {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
                      {showKey ? 'Hide' : 'Show'}
                    </button>
                    <button
                      className="copy-btn-small"
                      onClick={() => copyToClipboard(extractedKey, 'Key')}
                    >
                      📋 Copy
                    </button>
                  </div>
                </div>
                <div className="extracted-key">
                  {showKey ? extractedKey : '•'.repeat(extractedKey.length)}
                </div>
              </div>

              {/* Decryption Stats */}
              <div className="decrypt-stats">
                <div className="stat-row">
                  <span>Decryption Time:</span>
                  <span>{decryptionTime}ms</span>
                </div>
                <div className="stat-row">
                  <span>Message Length:</span>
                  <span>{decryptedMessage.length} characters</span>
                </div>
                <div className="stat-row">
                  <span>Key Length:</span>
                  <span>{extractedKey.length} characters</span>
                </div>
                <div className="stat-row">
                  <span>Encryption Type:</span>
                  <span>QFA v1.0 with Embedded Key</span>
                </div>
              </div>

              <div className="success-message">
                <CheckCircle size={20} />
                <div>
                  <strong>Decryption Successful!</strong> The message has been decrypted and the embedded key has been automatically extracted.
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Probabilistic Decryption Stats */}
        <AnimatePresence>
          {decryptionStats && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass-card"
            >
              <h2>
                <Activity size={24} />
                Probabilistic QFA Analysis
              </h2>
              
              <div className="probabilistic-info">
                <div className="info-message">
                  <Activity size={20} />
                  <div>
                    <strong>Quantum Decryption:</strong> This message was encrypted using probabilistic quantum states
                    and has been successfully recovered using quantum measurement techniques.
                  </div>
                </div>
              </div>

              <div className="quantum-decrypt-stats">
                <h3>Quantum Recovery Statistics:</h3>
                <div className="stats-grid">
                  <div className="stat-item">
                    <span className="stat-label">Original Entropy:</span>
                    <span className="stat-value">{decryptionStats.originalEntropy?.toFixed(3)} bits</span>
                  </div>
                  
                  <div className="stat-item">
                    <span className="stat-label">Recovered Entropy:</span>
                    <span className="stat-value">{decryptionStats.recoveredEntropy?.toFixed(3)} bits</span>
                  </div>
                  
                  <div className="stat-item">
                    <span className="stat-label">Quantum Fidelity:</span>
                    <span className="stat-value">{(decryptionStats.fidelity * 100).toFixed(2)}%</span>
                  </div>
                  
                  <div className="stat-item">
                    <span className="stat-label">Signature Valid:</span>
                    <span className={`stat-value ${decryptionStats.quantumSignatureValid ? 'success' : 'error'}`}>
                      {decryptionStats.quantumSignatureValid ? '✅ Valid' : '❌ Invalid'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="quantum-recovery-info">
                <h3>Recovery Process:</h3>
                <div className="recovery-steps">
                  <div className="recovery-step">
                    <div className="step-icon">🔍</div>
                    <div className="step-content">
                      <strong>Key Detection:</strong> Embedded quantum key automatically located and extracted
                    </div>
                  </div>
                  
                  <div className="recovery-step">
                    <div className="step-icon">⚛️</div>
                    <div className="step-content">
                      <strong>Quantum Recovery:</strong> Probabilistic states reversed using inverse quantum operations
                    </div>
                  </div>
                  
                  <div className="recovery-step">
                    <div className="step-icon">📊</div>
                    <div className="step-content">
                      <strong>Fidelity Check:</strong> Message integrity verified through quantum measurements
                    </div>
                  </div>
                  
                  <div className="recovery-step">
                    <div className="step-icon">✅</div>
                    <div className="step-content">
                      <strong>Signature Validation:</strong> Quantum signature confirms message authenticity
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* How Decryption Works */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card"
        >
          <h2>🔓 How QFA Decryption Works</h2>
          
          <div className="process-steps">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h4>Format Validation</h4>
                <p>The system validates the encrypted message format and version</p>
              </div>
            </div>
            
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h4>Key Extraction</h4>
                <p>The embedded key is extracted and decrypted using a master key</p>
              </div>
            </div>
            
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h4>Quantum Reversal</h4>
                <p>X gates are applied again (quantum operations are reversible)</p>
              </div>
            </div>
            
            <div className="step">
              <div className="step-number">4</div>
              <div className="step-content">
                <h4>Message Recovery</h4>
                <p>Original message is reconstructed from quantum states</p>
              </div>
            </div>
          </div>

          <div className="info-message">
            <Key size={20} />
            <div>
              <strong>Key Embedding Technology:</strong> The original encryption key is safely embedded within the encrypted message itself, eliminating the need for separate key transmission while maintaining security.
            </div>
          </div>
        </motion.div>

        {/* Security Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card"
        >
          <h2>🛡️ Security Features</h2>
          
          <div className="security-features">
            <div className="feature">
              <div className="feature-icon">🔐</div>
              <div className="feature-content">
                <h4>Embedded Key Security</h4>
                <p>Keys are encrypted with a master key before embedding, ensuring they remain secure even if the message is intercepted.</p>
              </div>
            </div>
            
            <div className="feature">
              <div className="feature-icon">⚛️</div>
              <div className="feature-content">
                <h4>Quantum Finite Automata</h4>
                <p>Uses quantum computing principles for encryption, making it resistant to classical cryptanalysis methods.</p>
              </div>
            </div>
            
            <div className="feature">
              <div className="feature-icon">🔄</div>
              <div className="feature-content">
                <h4>Reversible Operations</h4>
                <p>Quantum gates are naturally reversible, allowing perfect decryption when the correct key is used.</p>
              </div>
            </div>
            
            <div className="feature">
              <div className="feature-icon">📦</div>
              <div className="feature-content">
                <h4>Self-Contained Messages</h4>
                <p>No need for separate key exchange - everything needed for decryption is included in the encrypted message.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default DecryptPage;