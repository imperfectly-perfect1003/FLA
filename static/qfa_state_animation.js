// Quantum Finite Automaton State Visualization
class QFAStateAnimator {
    constructor(containerId) {
        this.containerId = containerId;
        this.container = null;
        this.canvas = null;
        this.ctx = null;
        this.animationId = null;
        this.isAnimating = false;
        
        // QFA States
        this.states = {
            q0: { x: 150, y: 200, label: 'q₀ (Initial)', color: '#00ff00' },
            q1: { x: 350, y: 120, label: 'q₁ (Reading)', color: '#ffeb3b' },
            q2: { x: 550, y: 200, label: 'q₂ (Processing)', color: '#ff4081' },
            q3: { x: 750, y: 120, label: 'q₃ (Measuring)', color: '#00ffff' },
            qf: { x: 950, y: 200, label: 'qf (Final)', color: '#9c27b0' }
        };
        
        this.currentState = 'q0';
        this.transitions = [];
        this.currentStep = 0;
        this.inputString = '';
        this.keyString = '';
        this.currentChar = 0;
        this.currentBit = 0;
        this.qubits = [];
        this.setupCanvas();
    }

    setupCanvas() {
        this.container = document.getElementById(this.containerId);
        if (!this.container) {
            console.error(`Container ${this.containerId} not found!`);
            return;
        }

        this.container.innerHTML = '';
        
        // Create main canvas for QFA visualization
        this.canvas = document.createElement('canvas');
        this.canvas.width = 1200;
        this.canvas.height = 600;
        this.canvas.style.border = '3px solid #00ffff';
        this.canvas.style.borderRadius = '15px';
        this.canvas.style.backgroundColor = '#0a0a0a';
        this.canvas.style.display = 'block';
        this.canvas.style.margin = '0 auto';
        this.ctx = this.canvas.getContext('2d');

        this.container.appendChild(this.canvas);
        this.showInitialState();
    }

    showInitialState() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Title
        this.ctx.fillStyle = '#ffffff';
        this.ctx.font = 'bold 24px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('Quantum Finite Automaton - Encryption Process', 600, 30);
        
        // Draw all states
        this.drawAllStates();
        
        // Instructions
        this.ctx.fillStyle = '#ffeb3b';
        this.ctx.font = '16px Arial';
        this.ctx.fillText('Enter plaintext and key, then start animation to see QFA state transitions', 600, 560);
    }

    drawAllStates() {
        // Draw state transitions (edges)
        this.drawTransition('q0', 'q1', 'input char', false);
        this.drawTransition('q1', 'q2', 'convert to qubits', false);
        this.drawTransition('q2', 'q3', 'apply gates', false);
        this.drawTransition('q3', 'qf', 'measure', false);
        this.drawTransition('qf', 'q1', 'next char', false);

        // Draw states
        Object.keys(this.states).forEach(stateKey => {
            const isActive = stateKey === this.currentState;
            this.drawState(stateKey, isActive);
        });
    }

    drawState(stateKey, isActive = false) {
        const state = this.states[stateKey];
        const radius = 40;
        
        // Glow effect for active state
        if (isActive) {
            this.ctx.shadowColor = state.color;
            this.ctx.shadowBlur = 20;
        }
        
        // State circle
        this.ctx.beginPath();
        this.ctx.arc(state.x, state.y, radius, 0, 2 * Math.PI);
        this.ctx.fillStyle = isActive ? state.color : '#333333';
        this.ctx.fill();
        this.ctx.strokeStyle = state.color;
        this.ctx.lineWidth = isActive ? 4 : 2;
        this.ctx.stroke();
        
        // Final state double circle
        if (stateKey === 'qf') {
            this.ctx.beginPath();
            this.ctx.arc(state.x, state.y, radius - 8, 0, 2 * Math.PI);
            this.ctx.strokeStyle = state.color;
            this.ctx.lineWidth = 2;
            this.ctx.stroke();
        }
        
        this.ctx.shadowBlur = 0;
        
        // State label
        this.ctx.fillStyle = '#ffffff';
        this.ctx.font = 'bold 14px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(stateKey, state.x, state.y + 5);
        
        // State description
        this.ctx.fillStyle = state.color;
        this.ctx.font = '12px Arial';
        this.ctx.fillText(state.label, state.x, state.y + 65);
    }

    drawTransition(fromState, toState, label, isActive = false) {
        const from = this.states[fromState];
        const to = this.states[toState];
        
        // Calculate arrow position
        const dx = to.x - from.x;
        const dy = to.y - from.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const unitX = dx / distance;
        const unitY = dy / distance;
        
        const startX = from.x + unitX * 40;
        const startY = from.y + unitY * 40;
        const endX = to.x - unitX * 40;
        const endY = to.y - unitY * 40;
        
        // Draw arrow
        this.ctx.beginPath();
        this.ctx.moveTo(startX, startY);
        this.ctx.lineTo(endX, endY);
        this.ctx.strokeStyle = isActive ? '#00ff00' : '#666666';
        this.ctx.lineWidth = isActive ? 4 : 2;
        
        if (isActive) {
            this.ctx.shadowColor = '#00ff00';
            this.ctx.shadowBlur = 10;
        }
        
        this.ctx.stroke();
        this.ctx.shadowBlur = 0;
        
        // Arrow head
        const arrowLength = 15;
        const arrowAngle = Math.PI / 6;
        
        this.ctx.beginPath();
        this.ctx.moveTo(endX, endY);
        this.ctx.lineTo(
            endX - arrowLength * Math.cos(Math.atan2(dy, dx) - arrowAngle),
            endY - arrowLength * Math.sin(Math.atan2(dy, dx) - arrowAngle)
        );
        this.ctx.moveTo(endX, endY);
        this.ctx.lineTo(
            endX - arrowLength * Math.cos(Math.atan2(dy, dx) + arrowAngle),
            endY - arrowLength * Math.sin(Math.atan2(dy, dx) + arrowAngle)
        );
        this.ctx.strokeStyle = isActive ? '#00ff00' : '#666666';
        this.ctx.stroke();
        
        // Transition label
        const midX = (startX + endX) / 2;
        const midY = (startY + endY) / 2;
        
        this.ctx.fillStyle = isActive ? '#00ff00' : '#aaaaaa';
        this.ctx.font = '12px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(label, midX, midY - 10);
    }

    async startQFAAnimation(plaintext, key) {
        if (this.isAnimating) {
            this.stopAnimation();
        }

        this.inputString = plaintext.toUpperCase();
        this.keyString = key.toUpperCase();
        this.currentChar = 0;
        this.currentBit = 0;
        this.currentStep = 0;
        this.currentState = 'q0';
        this.isAnimating = true;
        
        console.log('Starting QFA animation for:', this.inputString, 'with key:', this.keyString);
        
        // Initialize qubits for first character
        if (this.inputString.length > 0) {
            this.initializeQubits();
        }
        
        this.animateStep();
    }

    initializeQubits() {
        const char = this.inputString[this.currentChar];
        const keyChar = this.keyString[this.currentChar % this.keyString.length];
        const charBinary = char.charCodeAt(0).toString(2).padStart(8, '0');
        const keyBinary = keyChar.charCodeAt(0).toString(2).padStart(8, '0');
        
        this.qubits = [];
        for (let i = 0; i < 8; i++) {
            this.qubits.push({
                initialState: charBinary[i],
                currentState: charBinary[i],
                keyBit: keyBinary[i],
                finalState: charBinary[i] !== keyBinary[i] ? (charBinary[i] === '0' ? '1' : '0') : charBinary[i],
                processed: false
            });
        }
    }

    animateStep() {
        if (!this.isAnimating) return;

        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Title with current character info
        this.ctx.fillStyle = '#ffffff';
        this.ctx.font = 'bold 20px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(`QFA Processing: Character ${this.currentChar + 1}/${this.inputString.length}`, 600, 25);
        
        if (this.currentChar < this.inputString.length) {
            const char = this.inputString[this.currentChar];
            const keyChar = this.keyString[this.currentChar % this.keyString.length];
            
            this.ctx.fillStyle = '#ffeb3b';
            this.ctx.font = '16px Arial';
            this.ctx.fillText(`Input: '${char}' | Key: '${keyChar}'`, 600, 45);
        }

        // Draw current state of QFA
        this.drawCurrentQFAState();
        
        // Draw qubit visualization
        this.drawQubitGrid();
        
        // Update state based on step
        this.updateQFAState();
        
        this.currentStep++;
        
        // Continue animation
        if (this.isAnimating && this.currentChar < this.inputString.length) {
            this.animationId = setTimeout(() => this.animateStep(), 800);
        } else if (this.currentChar >= this.inputString.length) {
            this.finishAnimation();
        }
    }

    drawCurrentQFAState() {
        // Determine active transition
        let activeTransition = null;
        let activeState = this.currentState;
        
        const stepInCycle = this.currentStep % 32; // Each character takes 32 steps
        
        if (stepInCycle < 4) {
            activeState = 'q0';
            if (stepInCycle >= 2) activeTransition = { from: 'q0', to: 'q1', label: 'read input' };
        } else if (stepInCycle < 8) {
            activeState = 'q1';
            if (stepInCycle >= 6) activeTransition = { from: 'q1', to: 'q2', label: 'convert to qubits' };
        } else if (stepInCycle < 24) {
            activeState = 'q2';
            if (stepInCycle >= 22) activeTransition = { from: 'q2', to: 'q3', label: 'apply quantum gates' };
        } else if (stepInCycle < 28) {
            activeState = 'q3';
            if (stepInCycle >= 26) activeTransition = { from: 'q3', to: 'qf', label: 'measure qubits' };
        } else {
            activeState = 'qf';
            if (stepInCycle >= 30 && this.currentChar < this.inputString.length - 1) {
                activeTransition = { from: 'qf', to: 'q1', label: 'next character' };
            }
        }
        
        this.currentState = activeState;
        
        // Draw transitions first
        this.drawTransition('q0', 'q1', 'read input', 
            activeTransition && activeTransition.from === 'q0' && activeTransition.to === 'q1');
        this.drawTransition('q1', 'q2', 'convert to qubits',
            activeTransition && activeTransition.from === 'q1' && activeTransition.to === 'q2');
        this.drawTransition('q2', 'q3', 'apply gates',
            activeTransition && activeTransition.from === 'q2' && activeTransition.to === 'q3');
        this.drawTransition('q3', 'qf', 'measure',
            activeTransition && activeTransition.from === 'q3' && activeTransition.to === 'qf');
        
        if (this.currentChar < this.inputString.length - 1) {
            this.drawTransition('qf', 'q1', 'next char',
                activeTransition && activeTransition.from === 'qf' && activeTransition.to === 'q1');
        }
        
        // Draw states
        Object.keys(this.states).forEach(stateKey => {
            const isActive = stateKey === activeState;
            this.drawState(stateKey, isActive);
        });
        
        // State description
        const stateDescriptions = {
            'q0': 'Waiting for input character',
            'q1': 'Reading character and converting to binary',
            'q2': 'Applying quantum gates based on key',
            'q3': 'Measuring quantum states',
            'qf': 'Character processing complete'
        };
        
        this.ctx.fillStyle = '#00ffff';
        this.ctx.font = 'bold 16px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(`State: ${stateDescriptions[activeState]}`, 600, 530);
    }

    drawQubitGrid() {
        const startX = 100;
        const startY = 300;
        const qubitSize = 35;
        const spacing = 120;
        
        // Title for qubit section
        this.ctx.fillStyle = '#ffffff';
        this.ctx.font = 'bold 16px Arial';
        this.ctx.textAlign = 'left';
        this.ctx.fillText('Quantum State Evolution:', startX, startY - 20);
        
        if (this.qubits.length === 0) return;
        
        const stepInCycle = this.currentStep % 32;
        const char = this.inputString[this.currentChar];
        const keyChar = this.keyString[this.currentChar % this.keyString.length];
        
        // Character info
        this.ctx.fillStyle = '#ffeb3b';
        this.ctx.font = '14px Arial';
        this.ctx.fillText(`Processing: '${char}' (${char.charCodeAt(0)}) XOR '${keyChar}' (${keyChar.charCodeAt(0)})`, startX, startY);
        
        // Draw 8 qubits in a row
        for (let i = 0; i < 8; i++) {
            const x = startX + i * spacing;
            const y = startY + 60;
            
            // Qubit label
            this.ctx.fillStyle = '#ffffff';
            this.ctx.font = '12px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText(`Qubit ${i}`, x, y - 40);
            
            // Initial state (always visible)
            this.drawQubit(x, y - 20, this.qubits[i].initialState, 'Initial', false);
            
            // Current processing state
            if (stepInCycle >= 8) { // After entering q2 state
                const isProcessing = stepInCycle >= 8 + i * 2 && stepInCycle < 10 + i * 2;
                this.drawQubit(x, y, this.qubits[i].currentState, 'Current', isProcessing);
                
                // Show gate operation if key bit is 1
                if (this.qubits[i].keyBit === '1' && stepInCycle >= 8 + i * 2) {
                    this.drawQuantumGate(x, y + 20, 'X', isProcessing);
                }
            }
            
            // Final state (after measurement)
            if (stepInCycle >= 24) { // After entering q3 state
                const isMeasuring = stepInCycle >= 24 + i && stepInCycle < 26 + i;
                this.drawQubit(x, y + 40, this.qubits[i].finalState, 'Final', isMeasuring);
            }
            
            // Key bit indicator
            this.ctx.fillStyle = this.qubits[i].keyBit === '1' ? '#ff4081' : '#666666';
            this.ctx.font = 'bold 12px Arial';
            this.ctx.fillText(`Key: ${this.qubits[i].keyBit}`, x, y + 70);
        }
        
        // Operation explanation
        if (stepInCycle >= 8 && stepInCycle < 24) {
            this.ctx.fillStyle = '#00ff00';
            this.ctx.font = '14px Arial';
            this.ctx.textAlign = 'left';
            this.ctx.fillText('Applying X gates where key bit = 1 (XOR operation)', startX, startY + 180);
        } else if (stepInCycle >= 24) {
            this.ctx.fillStyle = '#00ffff';
            this.ctx.fillText('Measuring final quantum states', startX, startY + 180);
            
            // Show result
            let resultBinary = '';
            for (let i = 0; i < 8; i++) {
                resultBinary += this.qubits[i].finalState;
            }
            const resultChar = String.fromCharCode(parseInt(resultBinary, 2));
            this.ctx.fillStyle = '#ffeb3b';
            this.ctx.fillText(`Result: '${resultChar}' (Binary: ${resultBinary})`, startX, startY + 200);
        }
    }

    drawQubit(x, y, state, label, active = false) {
        const radius = 15;
        
        if (active) {
            this.ctx.shadowColor = state === '1' ? '#ff4081' : '#00ff00';
            this.ctx.shadowBlur = 15;
        }
        
        // Qubit circle
        this.ctx.beginPath();
        this.ctx.arc(x, y, radius, 0, 2 * Math.PI);
        this.ctx.fillStyle = state === '1' ? '#ff4081' : '#333333';
        this.ctx.fill();
        this.ctx.strokeStyle = active ? '#ffffff' : '#666666';
        this.ctx.lineWidth = active ? 3 : 1;
        this.ctx.stroke();
        
        this.ctx.shadowBlur = 0;
        
        // State text
        this.ctx.fillStyle = '#ffffff';
        this.ctx.font = 'bold 11px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(`|${state}⟩`, x, y + 3);
        
        // Label
        this.ctx.fillStyle = '#aaaaaa';
        this.ctx.font = '10px Arial';
        this.ctx.fillText(label, x + 25, y + 3);
    }

    drawQuantumGate(x, y, gateType, active = false) {
        const size = 20;
        
        if (active) {
            this.ctx.shadowColor = '#00ff00';
            this.ctx.shadowBlur = 10;
        }
        
        // Gate box
        this.ctx.fillStyle = active ? '#00ff00' : '#444444';
        this.ctx.fillRect(x - size/2, y - size/2, size, size);
        this.ctx.strokeStyle = '#ffffff';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(x - size/2, y - size/2, size, size);
        
        this.ctx.shadowBlur = 0;
        
        // Gate text
        this.ctx.fillStyle = active ? '#000000' : '#ffffff';
        this.ctx.font = 'bold 12px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(gateType, x, y + 4);
    }

    updateQFAState() {
        const stepInCycle = this.currentStep % 32;
        
        // Advance to next character after complete cycle
        if (stepInCycle === 31) {
            this.currentChar++;
            if (this.currentChar < this.inputString.length) {
                this.initializeQubits();
                this.currentState = 'q0';
            }
        }
    }

    finishAnimation() {
        this.isAnimating = false;
        
        this.ctx.fillStyle = '#00ff00';
        this.ctx.font = 'bold 20px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('🎉 QFA Encryption Complete! 🎉', 600, 280);
        
        this.ctx.fillStyle = '#ffeb3b';
        this.ctx.font = '16px Arial';
        this.ctx.fillText('All characters have been processed through the quantum finite automaton', 600, 310);
    }

    stopAnimation() {
        this.isAnimating = false;
        if (this.animationId) {
            clearTimeout(this.animationId);
        }
        this.currentChar = 0;
        this.currentStep = 0;
        this.currentState = 'q0';
        this.showInitialState();
    }

    // Decryption animation (same process, different explanation)
    async startDecryptionAnimation(ciphertext, key) {
        // Same process as encryption since XOR is its own inverse
        await this.startQFAAnimation(ciphertext, key);
        
        // Update titles to show it's decryption
        this.ctx.fillStyle = '#ffffff';
        this.ctx.font = 'bold 24px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('Quantum Finite Automaton - Decryption Process', 600, 30);
    }
}

// Global QFA animator
let qfaAnimator = null;

// Initialize QFA animation system
function initializeQFAAnimations() {
    console.log('Initializing QFA animations...');
    qfaAnimator = new QFAStateAnimator('animation-container');
    console.log('QFA animations initialized!');
}

function startQFAEncryptionAnimation(plaintext, key) {
    console.log('Starting QFA encryption animation:', plaintext, key);
    if (qfaAnimator) {
        qfaAnimator.startQFAAnimation(plaintext, key);
    } else {
        console.error('QFA animator not initialized!');
    }
}

function startQFADecryptionAnimation(ciphertext, key) {
    console.log('Starting QFA decryption animation:', ciphertext, key);
    if (qfaAnimator) {
        qfaAnimator.startDecryptionAnimation(ciphertext, key);
    } else {
        console.error('QFA animator not initialized!');
    }
}

function stopQFAAnimation() {
    console.log('Stopping QFA animation...');
    if (qfaAnimator) {
        qfaAnimator.stopAnimation();
    }
}