import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Play, Pause, RotateCcw, ChevronRight, Lightbulb, Zap, Shield, Cpu, Unlock } from 'lucide-react';
import QFAAnimation from '../components/QFAAnimation';

const LearnPage = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [animationState, setAnimationState] = useState('stopped');
  const [currentStep, setCurrentStep] = useState(0);
  const [demoText, setDemoText] = useState('HELLO');
  const [demoKey, setDemoKey] = useState('SECRET');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BookOpen },
    { id: 'qfa', label: 'QFA Theory', icon: Cpu },
    { id: 'probabilistic', label: 'Probabilistic QFA', icon: Zap },
    { id: 'encryption', label: 'Encryption Process', icon: Shield },
    { id: 'advantages', label: 'Advantages', icon: Lightbulb },
    { id: 'demo', label: 'Interactive Demo', icon: Play }
  ];

  const startAnimation = () => {
    setAnimationState('running');
  };

  const pauseAnimation = () => {
    setAnimationState('paused');
  };

  const resetAnimation = () => {
    setAnimationState('stopped');
    setCurrentStep(0);
  };

  return (
    <div className="page-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="learn-page"
      >
        <h1>
          <BookOpen className="inline" size={48} />
          Learn QFA Cryptography
        </h1>
        
        <p className="text-center mb-2" style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem' }}>
          Master the concepts of Quantum Finite Automata and modern cryptography
        </p>

        {/* Tab Navigation */}
        <div className="glass-card">
          <div className="tab-navigation">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <Icon size={20} />
                  <span>{tab.label}</span>
                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="activeTabIndicator"
                      className="tab-indicator"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div className="glass-card">
                <h2>🌟 What is Quantum Finite Automata Cryptography?</h2>
                
                <div className="overview-content">
                  <div className="overview-section">
                    <h3>🔬 The Science</h3>
                    <p>
                      Quantum Finite Automata (QFA) cryptography combines the principles of quantum computing 
                      with classical automata theory to create a revolutionary encryption system. Unlike 
                      traditional encryption methods, QFA leverages quantum mechanical properties like 
                      superposition and quantum gate operations.
                    </p>
                  </div>

                  <div className="overview-section">
                    <h3>🎯 Key Innovation: Embedded Key Technology</h3>
                    <p>
                      Our QFA implementation features groundbreaking embedded key technology. Instead of 
                      requiring separate key exchange, the encryption key is securely embedded within 
                      the encrypted message itself. This eliminates key distribution challenges while 
                      maintaining cryptographic security.
                    </p>
                  </div>

                  <div className="overview-section">
                    <h3>🚀 Why It Matters</h3>
                    <ul className="feature-list">
                      <li>🔐 <strong>Enhanced Security:</strong> Quantum-resistant encryption methods</li>
                      <li>📦 <strong>Self-Contained:</strong> No separate key transmission needed</li>
                      <li>🔄 <strong>Reversible:</strong> Perfect decryption through quantum properties</li>
                      <li>⚡ <strong>Efficient:</strong> Fast encryption/decryption processes</li>
                      <li>🌐 <strong>Universal:</strong> Works across all digital platforms</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="glass-card">
                <h2>📚 Learning Path</h2>
                
                <div className="learning-path">
                  {[
                    { title: "QFA Theory", desc: "Understand quantum finite automata concepts", icon: "⚛️" },
                    { title: "Encryption Process", desc: "Learn how QFA encrypts messages", icon: "🔐" },
                    { title: "Key Embedding", desc: "Discover embedded key technology", icon: "🔑" },
                    { title: "Advantages", desc: "Explore benefits over traditional methods", icon: "🎯" },
                    { title: "Interactive Demo", desc: "Practice with live examples", icon: "🚀" }
                  ].map((item, index) => (
                    <div key={index} className="learning-step">
                      <div className="step-icon">{item.icon}</div>
                      <div className="step-content">
                        <h4>{item.title}</h4>
                        <p>{item.desc}</p>
                      </div>
                      <ChevronRight className="step-arrow" />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'qfa' && (
            <motion.div
              key="qfa"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div className="glass-card">
                <h2>⚛️ Quantum Finite Automata Theory</h2>
                
                <div className="theory-content">
                  <div className="concept-section">
                    <h3>🎯 What is a Finite Automaton?</h3>
                    <p>
                      A finite automaton is a computational model consisting of:
                    </p>
                    <ul>
                      <li><strong>States:</strong> A finite set of conditions (q₀, q₁, q₂, ...)</li>
                      <li><strong>Alphabet:</strong> Input symbols the machine can read</li>
                      <li><strong>Transitions:</strong> Rules for moving between states</li>
                      <li><strong>Start State:</strong> Initial condition</li>
                      <li><strong>Accept States:</strong> Final conditions</li>
                    </ul>
                  </div>

                  <div className="concept-section">
                    <h3>🌊 Quantum Enhancement</h3>
                    <p>
                      Quantum Finite Automata enhance classical automata with quantum properties:
                    </p>
                    
                    <div className="quantum-features">
                      <div className="feature-card">
                        <div className="feature-icon">|0⟩|1⟩</div>
                        <h4>Quantum States</h4>
                        <p>Information encoded in qubits that can exist in superposition</p>
                      </div>
                      
                      <div className="feature-card">
                        <div className="feature-icon">⊕</div>
                        <h4>Quantum Gates</h4>
                        <p>Reversible operations that manipulate quantum information</p>
                      </div>
                      
                      <div className="feature-card">
                        <div className="feature-icon">📏</div>
                        <h4>Measurement</h4>
                        <p>Collapse quantum states to classical information</p>
                      </div>
                    </div>
                  </div>

                  <div className="concept-section">
                    <h3>🏗️ QFA State Machine</h3>
                    <div className="state-diagram">
                      <div className="state-visualization">
                        <div className="state-row">
                          <div className="state q0">q₀</div>
                          <div className="arrow">→</div>
                          <div className="state q1">q₁</div>
                          <div className="arrow">→</div>
                          <div className="state q2">q₂</div>
                          <div className="arrow">→</div>
                          <div className="state q3">q₃</div>
                          <div className="arrow">→</div>
                          <div className="state qf">qf</div>
                        </div>
                        
                        <div className="state-labels">
                          <div className="label">Initial</div>
                          <div className="label">Reading</div>
                          <div className="label">Processing</div>
                          <div className="label">Measuring</div>
                          <div className="label">Final</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="concept-section">
                    <h3>🔬 Mathematical Foundation</h3>
                    <div className="math-content">
                      <div className="math-block">
                        <h4>Qubit Representation:</h4>
                        <div className="formula">|ψ⟩ = α|0⟩ + β|1⟩</div>
                        <p>Where α and β are probability amplitudes</p>
                      </div>
                      
                      <div className="math-block">
                        <h4>X Gate Operation:</h4>
                        <div className="formula">X|0⟩ = |1⟩, X|1⟩ = |0⟩</div>
                        <p>Pauli-X gate flips qubit states (quantum NOT)</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'probabilistic' && (
            <motion.div
              key="probabilistic"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div className="glass-card">
                <h2>🌊 Probabilistic Quantum Finite Automata</h2>
                
                <div className="theory-content">
                  <div className="concept-section">
                    <h3>🎭 What Makes it Probabilistic?</h3>
                    <p>
                      Probabilistic QFA extends classical QFA by introducing quantum superposition and interference:
                    </p>
                    <ul>
                      <li><strong>Quantum Superposition:</strong> Each qubit exists in multiple states simultaneously</li>
                      <li><strong>Probability Amplitudes:</strong> Complex numbers that determine measurement outcomes</li>
                      <li><strong>Quantum Interference:</strong> Amplitudes can constructively or destructively interfere</li>
                      <li><strong>Non-deterministic Results:</strong> Multiple encryption outcomes for the same input</li>
                    </ul>
                  </div>

                  <div className="concept-section">
                    <h3>⚛️ Quantum Gates in Probabilistic Mode</h3>
                    
                    <div className="quantum-features">
                      <div className="feature-card">
                        <div className="feature-icon">H</div>
                        <h4>Hadamard Gate</h4>
                        <p>Creates superposition: |0⟩ → (|0⟩ + |1⟩)/√2</p>
                      </div>
                      
                      <div className="feature-card">
                        <div className="feature-icon">Rᵧ</div>
                        <h4>Rotation Gate</h4>
                        <p>Introduces phase: Rᵧ(θ) rotates qubit by angle θ</p>
                      </div>
                      
                      <div className="feature-card">
                        <div className="feature-icon">📊</div>
                        <h4>Measurement</h4>
                        <p>Collapses superposition with probabilistic outcomes</p>
                      </div>
                    </div>
                  </div>

                  <div className="concept-section">
                    <h3>🔄 Probabilistic Encryption Process</h3>
                    <div className="process-steps">
                      <div className="step">
                        <div className="step-number">1</div>
                        <div className="step-content">
                          <h4>Quantum State Preparation</h4>
                          <p>Convert input character to 8-qubit quantum register</p>
                        </div>
                      </div>
                      
                      <div className="step">
                        <div className="step-number">2</div>
                        <div className="step-content">
                          <h4>Key-Dependent Gates</h4>
                          <p>Apply H and Rᵧ(π/3) gates based on key bits</p>
                        </div>
                      </div>
                      
                      <div className="step">
                        <div className="step-number">3</div>
                        <div className="step-content">
                          <h4>Quantum Measurement</h4>
                          <p>Measure 2048 times to build probability distribution</p>
                        </div>
                      </div>
                      
                      <div className="step">
                        <div className="step-number">4</div>
                        <div className="step-content">
                          <h4>Most Probable Outcome</h4>
                          <p>Select cipher byte with highest probability</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="concept-section">
                    <h3>📈 Probability Distribution Analysis</h3>
                    <div className="probability-explanation">
                      <p>
                        Each character encryption produces a probability distribution over all possible cipher bytes (0-255).
                        The quantum interference patterns create unique distributions that enhance security:
                      </p>
                      
                      <div className="math-content">
                        <div className="math-block">
                          <h4>Amplitude Calculation:</h4>
                          <div className="formula">α = cos(θ/2) for matching bits, sin(θ/2) for flipped bits</div>
                        </div>
                        
                        <div className="math-block">
                          <h4>Probability:</h4>
                          <div className="formula">P(outcome) = |α|²</div>
                        </div>
                        
                        <div className="math-block">
                          <h4>Quantum Entropy:</h4>
                          <div className="formula">H = -Σ P(i) log₂ P(i)</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="concept-section">
                    <h3>🔍 Security Advantages</h3>
                    <div className="advantages-grid">
                      <div className="advantage-card">
                        <div className="advantage-icon">🌊</div>
                        <h4>Quantum Uncertainty</h4>
                        <p>Same input produces different outputs, making pattern analysis harder</p>
                      </div>
                      
                      <div className="advantage-card">
                        <div className="advantage-icon">📊</div>
                        <h4>Higher Entropy</h4>
                        <p>Quantum superposition increases information entropy</p>
                      </div>
                      
                      <div className="advantage-card">
                        <div className="advantage-icon">🔬</div>
                        <h4>Quantum Fidelity</h4>
                        <p>Built-in error detection through fidelity measurements</p>
                      </div>
                      
                      <div className="advantage-card">
                        <div className="advantage-icon">⚛️</div>
                        <h4>Future-Proof</h4>
                        <p>Quantum properties provide resistance to quantum attacks</p>
                      </div>
                    </div>
                  </div>

                  <div className="concept-section">
                    <h3>🧮 Example: Character 'H' with Key 'K'</h3>
                    <div className="example-calculation">
                      <div className="calc-step">
                        <strong>Input:</strong> 'H' = 72 = 01001000₂
                      </div>
                      <div className="calc-step">
                        <strong>Key:</strong> 'K' = 75 = 01001011₂
                      </div>
                      <div className="calc-step">
                        <strong>Gates Applied:</strong> H and Rᵧ on qubits 0, 1, 3 (where key bit = 1)
                      </div>
                      <div className="calc-step">
                        <strong>Result:</strong> Probability distribution over 256 possible outputs
                      </div>
                      <div className="calc-step">
                        <strong>Most Probable:</strong> One cipher byte selected from distribution
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'encryption' && (
            <motion.div
              key="encryption"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div className="glass-card">
                <h2>🔐 QFA Encryption Process</h2>
                
                <div className="process-visualization">
                  <div className="process-step">
                    <div className="step-header">
                      <div className="step-number">1</div>
                      <h3>Character to Qubits</h3>
                    </div>
                    <div className="step-content">
                      <p>Each character is converted to 8 qubits (quantum bits):</p>
                      <div className="conversion-example">
                        <div className="char-example">
                          <span className="char">'H'</span>
                          <span className="ascii">(ASCII 72)</span>
                          <span className="binary">01001000</span>
                          <span className="qubits">|0⟩|1⟩|0⟩|0⟩|1⟩|0⟩|0⟩|0⟩</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="process-step">
                    <div className="step-header">
                      <div className="step-number">2</div>
                      <h3>Key-Based Gate Application</h3>
                    </div>
                    <div className="step-content">
                      <p>X gates are applied based on key bits:</p>
                      <div className="gate-example">
                        <div className="gate-row">
                          <span>Character: 01001000</span>
                        </div>
                        <div className="gate-row">
                          <span>Key: 01010011</span>
                        </div>
                        <div className="gate-row gates">
                          <span>Gates: -X-X--XX</span>
                        </div>
                        <div className="gate-row result">
                          <span>Result: 00011011</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="process-step">
                    <div className="step-header">
                      <div className="step-number">3</div>
                      <h3>Key Embedding</h3>
                    </div>
                    <div className="step-content">
                      <p>The encryption key is embedded securely within the message:</p>
                      <div className="embedding-process">
                        <div className="embed-step">
                          <span className="embed-label">1. Encrypt Key:</span>
                          <span className="embed-desc">Key encrypted with master key</span>
                        </div>
                        <div className="embed-step">
                          <span className="embed-label">2. Package:</span>
                          <span className="embed-desc">Version + Encrypted Key + Encrypted Message</span>
                        </div>
                        <div className="embed-step">
                          <span className="embed-label">3. Encode:</span>
                          <span className="embed-desc">Base64 encoding for safe transmission</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="process-step">
                    <div className="step-header">
                      <div className="step-number">4</div>
                      <h3>Measurement & Output</h3>
                    </div>
                    <div className="step-content">
                      <p>Quantum states are measured to produce the final encrypted result:</p>
                      <div className="measurement-example">
                        <div className="measurement-row">
                          <span>Quantum States → Classical Bits → Characters</span>
                        </div>
                        <div className="measurement-flow">
                          |0⟩|0⟩|0⟩|1⟩|1⟩|0⟩|1⟩|1⟩ → 00011011 → ASCII 27 → ␛
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass-card">
                <h2>🔄 Decryption Process</h2>
                
                <div className="decryption-info">
                  <div className="decrypt-feature">
                    <Lightbulb className="feature-icon" />
                    <div>
                      <h4>Reversible Operations</h4>
                      <p>Quantum operations are naturally reversible - applying the same X gates twice returns to the original state.</p>
                    </div>
                  </div>
                  
                  <div className="decrypt-feature">
                    <Shield className="feature-icon" />
                    <div>
                      <h4>Automatic Key Extraction</h4>
                      <p>The embedded key is automatically extracted and used for decryption - no manual key entry required.</p>
                    </div>
                  </div>
                  
                  <div className="decrypt-feature">
                    <Zap className="feature-icon" />
                    <div>
                      <h4>Perfect Recovery</h4>
                      <p>When decryption is successful, the original message is recovered with 100% fidelity.</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'advantages' && (
            <motion.div
              key="advantages"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div className="glass-card">
                <h2>🚀 Advantages of QFA Cryptography</h2>
                
                <div className="advantages-grid">
                  <div className="advantage-card">
                    <div className="advantage-icon">🔐</div>
                    <h3>Enhanced Security</h3>
                    <ul>
                      <li>Quantum-resistant algorithms</li>
                      <li>Multiple layers of encryption</li>
                      <li>Protected against classical attacks</li>
                      <li>Future-proof security model</li>
                    </ul>
                  </div>

                  <div className="advantage-card">
                    <div className="advantage-icon">📦</div>
                    <h3>Self-Contained Messages</h3>
                    <ul>
                      <li>No separate key exchange needed</li>
                      <li>Embedded key technology</li>
                      <li>Simplified distribution</li>
                      <li>Reduced attack vectors</li>
                    </ul>
                  </div>

                  <div className="advantage-card">
                    <div className="advantage-icon">⚡</div>
                    <h3>Efficient Processing</h3>
                    <ul>
                      <li>Fast encryption/decryption</li>
                      <li>Linear time complexity</li>
                      <li>Minimal computational overhead</li>
                      <li>Scalable to large messages</li>
                    </ul>
                  </div>

                  <div className="advantage-card">
                    <div className="advantage-icon">🔄</div>
                    <h3>Perfect Reversibility</h3>
                    <ul>
                      <li>Quantum gate reversibility</li>
                      <li>100% message recovery</li>
                      <li>No information loss</li>
                      <li>Mathematically guaranteed</li>
                    </ul>
                  </div>

                  <div className="advantage-card">
                    <div className="advantage-icon">🌐</div>
                    <h3>Universal Compatibility</h3>
                    <ul>
                      <li>Works on any platform</li>
                      <li>Standard text encoding</li>
                      <li>Cross-platform support</li>
                      <li>Easy integration</li>
                    </ul>
                  </div>

                  <div className="advantage-card">
                    <div className="advantage-icon">🎯</div>
                    <h3>User-Friendly</h3>
                    <ul>
                      <li>Simple encryption process</li>
                      <li>Automatic key management</li>
                      <li>No technical expertise required</li>
                      <li>Intuitive interface</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="glass-card">
                <h2>🆚 QFA vs Traditional Cryptography</h2>
                
                <div className="comparison-table">
                  <div className="comparison-header">
                    <div className="comparison-cell">Feature</div>
                    <div className="comparison-cell qfa">QFA Cryptography</div>
                    <div className="comparison-cell traditional">Traditional Methods</div>
                  </div>
                  
                  {[
                    {
                      feature: "Key Distribution",
                      qfa: "✅ Embedded in message",
                      traditional: "❌ Separate channel required"
                    },
                    {
                      feature: "Quantum Resistance",
                      qfa: "✅ Quantum-based security",
                      traditional: "❌ Vulnerable to quantum attacks"
                    },
                    {
                      feature: "Message Integrity", 
                      qfa: "✅ Perfect reversibility",
                      traditional: "⚠️ Possible data corruption"
                    },
                    {
                      feature: "Setup Complexity",
                      qfa: "✅ Simple one-step process",
                      traditional: "❌ Complex key management"
                    },
                    {
                      feature: "Future Security",
                      qfa: "✅ Quantum-era ready",
                      traditional: "❌ May become obsolete"
                    }
                  ].map((row, index) => (
                    <div key={index} className="comparison-row">
                      <div className="comparison-cell feature">{row.feature}</div>
                      <div className="comparison-cell qfa">{row.qfa}</div>
                      <div className="comparison-cell traditional">{row.traditional}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'demo' && (
            <motion.div
              key="demo"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div className="glass-card">
                <h2>🚀 Interactive QFA Demo</h2>
                
                <div className="demo-controls">
                  <div className="demo-inputs">
                    <div className="input-group">
                      <label>Demo Text:</label>
                      <input
                        type="text"
                        className="quantum-input"
                        value={demoText}
                        onChange={(e) => setDemoText(e.target.value.toUpperCase())}
                        placeholder="Enter text to encrypt..."
                      />
                    </div>
                    
                    <div className="input-group">
                      <label>Demo Key:</label>
                      <input
                        type="text"
                        className="quantum-input"
                        value={demoKey}
                        onChange={(e) => setDemoKey(e.target.value.toUpperCase())}
                        placeholder="Enter encryption key..."
                      />
                    </div>
                  </div>

                  <div className="animation-controls">
                    <button
                      className="quantum-button"
                      onClick={startAnimation}
                      disabled={!demoText || !demoKey}
                    >
                      <Play size={20} />
                      Start Demo
                    </button>
                    
                    <button
                      className="secondary-button"
                      onClick={pauseAnimation}
                      disabled={animationState !== 'running'}
                    >
                      <Pause size={20} />
                      Pause
                    </button>
                    
                    <button
                      className="secondary-button"
                      onClick={resetAnimation}
                    >
                      <RotateCcw size={20} />
                      Reset
                    </button>
                  </div>
                </div>

                <div className="animation-container">
                  <QFAAnimation 
                    text={demoText}
                    keyText={demoKey}
                    isRunning={animationState === 'running'}
                    onStepChange={setCurrentStep}
                  />
                </div>

                <div className="animation-info">
                  <div className="info-panel">
                    <h4>🎯 What You're Seeing:</h4>
                    <ul>
                      <li><strong>State Diagram:</strong> Shows QFA state transitions (q₀ → q₁ → q₂ → q₃ → qf)</li>
                      <li><strong>Qubit Grid:</strong> Visualizes 8 qubits for each character bit</li>
                      <li><strong>Quantum Gates:</strong> X gates applied based on key bits</li>
                      <li><strong>Real-time Processing:</strong> Character-by-character encryption</li>
                    </ul>
                  </div>

                  <div className="step-indicator">
                    <span>Current Step: {currentStep}</span>
                    <span>Animation: {animationState}</span>
                  </div>
                </div>
              </div>

              <div className="glass-card">
                <h2>📖 Understanding the Animation</h2>
                
                <div className="animation-guide">
                  <div className="guide-section">
                    <h3>🎨 Visual Elements</h3>
                    <div className="legend">
                      <div className="legend-item">
                        <div className="legend-color qubit-0"></div>
                        <span>|0⟩ Qubit State (Binary 0)</span>
                      </div>
                      <div className="legend-item">
                        <div className="legend-color qubit-1"></div>
                        <span>|1⟩ Qubit State (Binary 1)</span>
                      </div>
                      <div className="legend-item">
                        <div className="legend-color x-gate"></div>
                        <span>Active X Gate (Quantum XOR)</span>
                      </div>
                      <div className="legend-item">
                        <div className="legend-color active-state"></div>
                        <span>Current QFA State</span>
                      </div>
                    </div>
                  </div>

                  <div className="guide-section">
                    <h3>⏱️ Timing Breakdown</h3>
                    <div className="timing-info">
                      <div className="timing-row">
                        <span>Character Input:</span>
                        <span>2 seconds</span>
                      </div>
                      <div className="timing-row">
                        <span>Qubit Conversion:</span>
                        <span>2 seconds</span>
                      </div>
                      <div className="timing-row">
                        <span>Gate Operations:</span>
                        <span>8 seconds (1s per qubit)</span>
                      </div>
                      <div className="timing-row">
                        <span>Measurement:</span>
                        <span>2 seconds</span>
                      </div>
                      <div className="timing-total">
                        <span>Total per Character:</span>
                        <span>~14 seconds</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quick Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card quick-nav"
        >
          <h2>🎯 Quick Actions</h2>
          <div className="quick-actions">
            <a href="/encrypt" className="quick-action-btn">
              <Shield size={24} />
              <span>Try Encryption</span>
            </a>
            <a href="/decrypt" className="quick-action-btn">
              <Unlock size={24} />
              <span>Try Decryption</span>
            </a>
            <button 
              className="quick-action-btn"
              onClick={() => setActiveTab('demo')}
            >
              <Play size={24} />
              <span>Watch Demo</span>
            </button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default LearnPage;