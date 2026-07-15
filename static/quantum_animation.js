class QuantumAnimator {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.canvas = null;
        this.ctx = null;
        this.animationId = null;
        this.isAnimating = false;
        this.setupCanvas();
    }

    setupCanvas() {
        this.canvas = document.createElement('canvas');
        this.canvas.width = 800;
        this.canvas.height = 400;
        this.canvas.style.border = '2px solid #ff4081';
        this.canvas.style.borderRadius = '10px';
        this.canvas.style.backgroundColor = '#1a1a1a';
        this.ctx = this.canvas.getContext('2d');
        
        if (this.container) {
            this.container.innerHTML = '';
            this.container.appendChild(this.canvas);
        }
    }

    // Convert character to binary visualization
    charToBinary(char) {
        return char.charCodeAt(0).toString(2).padStart(8, '0');
    }

    // Draw a qubit in superposition or definite state
    drawQubit(x, y, state, label, glowing = false) {
        const radius = 20;
        
        // Glow effect for active operations
        if (glowing) {
            this.ctx.shadowColor = '#00ffff';
            this.ctx.shadowBlur = 15;
        }
        
        // Qubit circle
        this.ctx.beginPath();
        this.ctx.arc(x, y, radius, 0, 2 * Math.PI);
        this.ctx.fillStyle = state === '1' ? '#ff4081' : '#333333';
        this.ctx.fill();
        this.ctx.strokeStyle = '#ffffff';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();
        
        // Reset shadow
        this.ctx.shadowBlur = 0;
        
        // State text
        this.ctx.fillStyle = '#ffffff';
        this.ctx.font = '14px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(state, x, y + 5);
        
        // Label
        this.ctx.fillStyle = '#ffeb3b';
        this.ctx.font = '12px Arial';
        this.ctx.fillText(label, x, y + 35);
    }

    // Draw quantum gate
    drawQuantumGate(x, y, gateType, active = false) {
        const width = 30;
        const height = 30;
        
        if (active) {
            this.ctx.shadowColor = '#00ff00';
            this.ctx.shadowBlur = 10;
        }
        
        // Gate box
        this.ctx.fillStyle = active ? '#00ff00' : '#444444';
        this.ctx.fillRect(x - width/2, y - height/2, width, height);
        this.ctx.strokeStyle = '#ffffff';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(x - width/2, y - height/2, width, height);
        
        this.ctx.shadowBlur = 0;
        
        // Gate text
        this.ctx.fillStyle = '#ffffff';
        this.ctx.font = '16px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(gateType, x, y + 5);
    }

    // Draw quantum wire/connection
    drawWire(x1, y1, x2, y2, active = false) {
        this.ctx.beginPath();
        this.ctx.moveTo(x1, y1);
        this.ctx.lineTo(x2, y2);
        this.ctx.strokeStyle = active ? '#00ffff' : '#666666';
        this.ctx.lineWidth = active ? 3 : 2;
        
        if (active) {
            this.ctx.shadowColor = '#00ffff';
            this.ctx.shadowBlur = 5;
        }
        
        this.ctx.stroke();
        this.ctx.shadowBlur = 0;
    }

    // Animate classical encryption process
    animateClassicalEncryption(plaintext, key) {
        if (this.isAnimating) return;
        
        this.isAnimating = true;
        let currentChar = 0;
        let step = 0;
        const steps = ['input', 'convert', 'xor', 'output'];
        let stepProgress = 0;

        const animate = () => {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            
            // Title
            this.ctx.fillStyle = '#ffffff';
            this.ctx.font = '20px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText('Classical QFA Encryption Process', this.canvas.width / 2, 30);
            
            if (currentChar < plaintext.length) {
                const char = plaintext[currentChar];
                const keyChar = key[currentChar % key.length];
                const charBinary = this.charToBinary(char);
                const keyBinary = this.charToBinary(keyChar);
                
                // Current character info
                this.ctx.fillStyle = '#ffeb3b';
                this.ctx.font = '16px Arial';
                this.ctx.textAlign = 'left';
                this.ctx.fillText(`Processing: '${char}' (ASCII: ${char.charCodeAt(0)}) with key '${keyChar}'`, 50, 70);
                
                // Draw 8 qubits representing the character
                for (let i = 0; i < 8; i++) {
                    const x = 100 + i * 80;
                    const y = 150;
                    
                    // Input state
                    this.drawQubit(x, y, charBinary[i], `q${i}`, step === 1 && i === stepProgress);
                    
                    // XOR gate (key bit)
                    if (keyBinary[i] === '1') {
                        this.drawQuantumGate(x, y + 80, 'X', step === 2 && i === stepProgress);
                        this.drawWire(x, y + 20, x, y + 60, step === 2 && i === stepProgress);
                    }
                    
                    // Output state after XOR
                    if (step >= 2) {
                        const outputBit = keyBinary[i] === '1' ? (charBinary[i] === '0' ? '1' : '0') : charBinary[i];
                        this.drawQubit(x, y + 160, outputBit, '', step === 3 && i === stepProgress);
                        if (keyBinary[i] === '1') {
                            this.drawWire(x, y + 100, x, y + 140, step === 3 && i === stepProgress);
                        } else {
                            this.drawWire(x, y + 20, x, y + 140, step === 3 && i === stepProgress);
                        }
                    }
                }
                
                // Progress through steps
                stepProgress++;
                if (stepProgress >= 8) {
                    stepProgress = 0;
                    step++;
                    if (step >= steps.length) {
                        step = 0;
                        currentChar++;
                        if (currentChar >= plaintext.length) {
                            this.isAnimating = false;
                            return;
                        }
                    }
                }
            }
            
            if (this.isAnimating) {
                this.animationId = requestAnimationFrame(animate);
            }
        };
        
        animate();
    }

    // Animate probabilistic QFA process
    animateProbabilisticQFA(plaintext, key) {
        if (this.isAnimating) return;
        
        this.isAnimating = true;
        let currentChar = 0;
        let step = 0;
        let angle = 0;

        const animate = () => {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            
            // Title
            this.ctx.fillStyle = '#ffffff';
            this.ctx.font = '20px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText('Probabilistic QFA Process', this.canvas.width / 2, 30);
            
            if (currentChar < plaintext.length) {
                const char = plaintext[currentChar];
                const keyChar = key[currentChar % key.length];
                
                // Current character info
                this.ctx.fillStyle = '#ffeb3b';
                this.ctx.font = '16px Arial';
                this.ctx.textAlign = 'left';
                this.ctx.fillText(`Processing: '${char}' with key '${keyChar}'`, 50, 70);
                
                // Draw Bloch sphere representation
                const centerX = 400;
                const centerY = 200;
                const sphereRadius = 80;
                
                // Draw sphere
                this.ctx.beginPath();
                this.ctx.arc(centerX, centerY, sphereRadius, 0, 2 * Math.PI);
                this.ctx.strokeStyle = '#666666';
                this.ctx.lineWidth = 2;
                this.ctx.stroke();
                
                // Draw equator
                this.ctx.beginPath();
                this.ctx.ellipse(centerX, centerY, sphereRadius, sphereRadius / 3, 0, 0, 2 * Math.PI);
                this.ctx.strokeStyle = '#444444';
                this.ctx.stroke();
                
                // Draw state vector (rotating)
                const stateX = centerX + Math.cos(angle) * sphereRadius * 0.7;
                const stateY = centerY + Math.sin(angle) * sphereRadius * 0.7;
                
                this.ctx.beginPath();
                this.ctx.moveTo(centerX, centerY);
                this.ctx.lineTo(stateX, stateY);
                this.ctx.strokeStyle = '#ff4081';
                this.ctx.lineWidth = 3;
                this.ctx.stroke();
                
                // Draw state point
                this.ctx.beginPath();
                this.ctx.arc(stateX, stateY, 5, 0, 2 * Math.PI);
                this.ctx.fillStyle = '#ff4081';
                this.ctx.fill();
                
                // Probability text
                const prob0 = Math.cos(angle / 2) ** 2;
                const prob1 = Math.sin(angle / 2) ** 2;
                
                this.ctx.fillStyle = '#00ff00';
                this.ctx.font = '14px Arial';
                this.ctx.textAlign = 'left';
                this.ctx.fillText(`P(|0⟩) = ${prob0.toFixed(3)}`, 50, 300);
                this.ctx.fillText(`P(|1⟩) = ${prob1.toFixed(3)}`, 50, 320);
                
                // Measurement visualization
                if (step % 60 > 45) {  // Measurement flash
                    this.ctx.fillStyle = 'rgba(255, 255, 0, 0.5)';
                    this.ctx.fillRect(centerX - sphereRadius, centerY - sphereRadius, 
                                    sphereRadius * 2, sphereRadius * 2);
                    
                    this.ctx.fillStyle = '#ffff00';
                    this.ctx.font = '16px Arial';
                    this.ctx.textAlign = 'center';
                    this.ctx.fillText('MEASUREMENT', centerX, centerY + 120);
                }
                
                angle += 0.1;
                step++;
                
                if (step >= 120) {  // Complete one character cycle
                    step = 0;
                    angle = 0;
                    currentChar++;
                    if (currentChar >= plaintext.length) {
                        this.isAnimating = false;
                        return;
                    }
                }
            }
            
            if (this.isAnimating) {
                this.animationId = requestAnimationFrame(animate);
            }
        };
        
        animate();
    }

    stopAnimation() {
        this.isAnimating = false;
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
    }

    clear() {
        if (this.ctx) {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
    }
}

// Global animator instance
let quantumAnimator = null;

// Initialize animation functions
function initializeAnimations() {
    quantumAnimator = new QuantumAnimator('animation-container');
}

function startClassicalAnimation(plaintext, key) {
    if (quantumAnimator) {
        quantumAnimator.stopAnimation();
        quantumAnimator.animateClassicalEncryption(plaintext, key);
    }
}

function startProbabilisticAnimation(plaintext, key) {
    if (quantumAnimator) {
        quantumAnimator.stopAnimation();
        quantumAnimator.animateProbabilisticQFA(plaintext, key);
    }
}

function stopAnimation() {
    if (quantumAnimator) {
        quantumAnimator.stopAnimation();
        quantumAnimator.clear();
    }
}