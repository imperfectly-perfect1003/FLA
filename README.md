# Quantum Finite Automata Encryption Project 🔬⚡

A comprehensive implementation and visualization of **Quantum Finite Automata (QFA)** for encryption and decryption processes, featuring both classical and probabilistic approaches with interactive animations.

## 🎯 Project Overview

This project demonstrates how quantum computing principles can be applied to encryption through:

1. **Classical QFA Cipher** - Deterministic quantum gate-based encryption
2. **Probabilistic QFA** - Quantum superposition-based encryption with uncertainty
3. **Interactive Visualizations** - Real-time animations showing quantum processes
4. **Web Interface** - Flask-based frontend for easy experimentation

## 🚀 Features

### 🔐 Encryption Methods

#### Classical QFA Cipher
- Uses quantum X gates (Pauli-X) for bit-flipping operations
- Implements XOR encryption at the quantum level
- Deterministic and reversible encryption/decryption
- Perfect fidelity (100% accuracy)

#### Probabilistic QFA  
- Leverages quantum superposition and measurement uncertainty
- Uses rotation gates (RY) to create probabilistic states
- Variable fidelity based on quantum parameters
- Demonstrates quantum measurement effects

### 🎨 Visualizations

#### Quantum Circuit Animation
- Step-by-step visualization of quantum gates
- Real-time qubit state representation
- Interactive circuit diagrams
- Measurement process demonstration

#### Process Flow Animation
- Character-by-character encryption visualization
- Progress tracking and status indicators
- Binary representation displays
- Key operation highlights

## 📁 Project Structure

```
FLA-project/
├── app.py                      # Flask web application
├── classical_qfa_cipher.py     # Classical QFA implementation
├── probabilistic_qfa.py        # Probabilistic QFA implementation
├── comprehensive_tests.py      # Complete test suite
├── templates/
│   └── index.html             # Main web interface
├── static/
│   ├── style.css              # Styling
│   ├── quantum_animation.js   # Basic animations
│   └── enhanced_animation.js  # Advanced circuit visualizations
└── requirements.txt           # Python dependencies
```

## 🛠️ Installation & Setup

### Prerequisites
- Python 3.8+
- Pip package manager

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd FLA-project
   ```

2. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the application**
   ```bash
   python app.py
   ```

4. **Open in browser**
   Navigate to `http://localhost:5000`

## 🎮 Usage Guide

### Web Interface

1. **Enter Text**: Input the plaintext you want to encrypt
2. **Set Key**: Provide an encryption key (any string)
3. **Choose Mode**: Select Classical or Probabilistic QFA
4. **Start Animation**: Click "🚀 Start Animation" to visualize the process
5. **View Results**: See encrypted output and decryption verification

### Animation Controls

- **🚀 Start Animation**: Begin the quantum process visualization
- **⏹️ Stop Animation**: Halt the current animation
- **👣 Step Mode**: Step through the process manually
- **Reset**: Clear all inputs and restart

### Test Cases

Run comprehensive tests:
```bash
python comprehensive_tests.py
```

## 🔬 Quantum Concepts Demonstrated

### 1. Quantum States
- **|0⟩ and |1⟩**: Basic qubit states representing binary bits
- **Superposition**: Qubits existing in multiple states simultaneously
- **Measurement**: Collapsing quantum states to classical bits

### 2. Quantum Gates
- **X Gate (Pauli-X)**: Quantum NOT gate for bit-flipping
- **RY Gate**: Rotation around Y-axis for probabilistic states
- **Measurement Gate**: Quantum-to-classical conversion

### 3. Quantum Properties
- **Reversibility**: All quantum operations are reversible
- **Uncertainty**: Probabilistic outcomes in measurement
- **Superposition**: Multiple states existing simultaneously

## 📊 Test Cases Examples

### Classical QFA Tests
```python
# Basic encryption/decryption
plaintext = "HELLO"
key = "KEY"
encrypted = encrypt_qfa(plaintext, key)
decrypted = decrypt_qfa(encrypted, key)
# Result: decrypted == plaintext ✅

# Edge cases
encrypt_qfa("", "K")           # Empty string
encrypt_qfa("A", "LONGKEY")    # Single char with long key
encrypt_qfa("LONG TEXT", "AB") # Key cycling
```

### Probabilistic QFA Tests
```python
# Probabilistic encryption with fidelity analysis
plaintext = "QUANTUM"
key = "SECRET"
shots = 1024
theta = 1.047

results = prob_encrypt_text(plaintext, key, shots, theta)
# Includes probability distributions and fidelity measurements
```

## 🎯 Educational Value

This project teaches:

1. **Quantum Computing Fundamentals**
   - Qubit states and superposition
   - Quantum gates and circuits
   - Measurement and uncertainty

2. **Cryptography Concepts**
   - Symmetric encryption
   - Key-based security
   - XOR operations

3. **Quantum Algorithms**
   - Finite automata in quantum context
   - Probabilistic vs deterministic algorithms
   - Quantum advantage and limitations

## 🔧 Technical Implementation

### Classical QFA Algorithm
```python
def encrypt_character(char, key_char):
    # Convert to 8-bit quantum states
    char_qubits = char_to_qubits(char)
    
    # Apply X gates based on key bits
    for i, key_bit in enumerate(key_binary):
        if key_bit == '1':
            apply_x_gate(char_qubits[i])
    
    # Measure and return result
    return measure_qubits(char_qubits)
```

### Probabilistic QFA Algorithm
```python
def prob_encrypt_character(char, key_char, theta):
    # Create superposition state
    qubits = create_superposition(char, theta)
    
    # Apply rotation based on key
    apply_rotation(qubits, key_char, theta)
    
    # Measure with probability distribution
    return measure_probabilistic(qubits)
```

## 📈 Performance Metrics

### Classical QFA
- **Fidelity**: 100% (perfect accuracy)
- **Speed**: O(n) where n = text length
- **Deterministic**: Same input always produces same output

### Probabilistic QFA
- **Fidelity**: Variable (60-95% typical range)
- **Speed**: O(n × shots) where shots = measurement samples
- **Probabilistic**: Multiple runs may produce different results

## 🎨 Animation Features

### Visual Elements
- **Qubits**: Colored circles representing |0⟩ and |1⟩ states
- **Gates**: Boxes showing quantum operations
- **Wires**: Connections between quantum components
- **Measurements**: Detection of final states

### Educational Highlights
- **Step-by-step progression**: See each quantum operation
- **State visualization**: Track qubit changes in real-time
- **Process explanation**: Understand what's happening at each step
- **Interactive controls**: Pause, resume, and step through

## 🏆 Project Achievements

✅ **Complete QFA Implementation**: Both classical and probabilistic versions  
✅ **Interactive Visualizations**: Real-time quantum process animations  
✅ **Web Interface**: User-friendly Flask application  
✅ **Comprehensive Testing**: Edge cases and security analysis  
✅ **Educational Content**: Clear explanations and demonstrations  
✅ **Quantum Accuracy**: Proper implementation of quantum principles  

## 🔮 Future Enhancements

- **3D Bloch Sphere Visualization**: Enhanced quantum state representation
- **Multi-qubit Entanglement**: Advanced quantum correlations
- **Quantum Error Correction**: Noise and error handling
- **Performance Benchmarks**: Speed and accuracy comparisons
- **Advanced Quantum Algorithms**: Additional QFA variants

## 👥 Contributing

Contributions welcome! Areas for improvement:
- Additional quantum algorithms
- Enhanced visualizations
- Performance optimizations
- Educational content expansion
- Bug fixes and testing

## 📄 License

This project is created for educational purposes as part of Formal Language and Automata coursework.

## 📞 Contact

For questions or collaboration opportunities, please reach out through the course platform.

---

**"Exploring the fascinating intersection of quantum mechanics and computer science through practical encryption demonstrations."** 🌟