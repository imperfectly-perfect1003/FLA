class QuantumCircuitVisualizer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.canvas = null;
        this.ctx = null;
        this.setupCanvas();
    }

    setupCanvas() {
        this.canvas = document.createElement('canvas');
        this.canvas.width = 800;
        this.canvas.height = 500;
        this.canvas.style.border = '2px solid #ff4081';
        this.canvas.style.borderRadius = '10px';
        this.canvas.style.backgroundColor = '#0a0a0a';
        this.ctx = this.canvas.getContext('2d');
        
        if (this.container) {
            this.container.innerHTML = '';
            this.container.appendChild(this.canvas);
        }
    }

    // Draw quantum circuit for encryption
    drawEncryptionCircuit(charData, step = 0) {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Title
        this.ctx.fillStyle = '#ffffff';
        this.ctx.font = 'bold 18px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(`Quantum Encryption: '${charData.char}' + Key '${charData.key_char}'`, 400, 30);
        
        // Input information
        this.ctx.fillStyle = '#ffeb3b';
        this.ctx.font = '14px Arial';
        this.ctx.textAlign = 'left';
        this.ctx.fillText(`Input: ${charData.char} (ASCII: ${charData.ascii_value}, Binary: ${charData.char_binary})`, 20, 60);
        this.ctx.fillText(`Key: ${charData.key_char} (ASCII: ${charData.key_ascii}, Binary: ${charData.key_binary})`, 20, 80);
        
        const startY = 120;
        const qubitSpacing = 40;
        const wireLength = 600;
        
        // Draw 8 qubits (one for each bit)
        for (let i = 0; i < 8; i++) {
            const y = startY + i * qubitSpacing;
            
            // Qubit label
            this.ctx.fillStyle = '#ffffff';
            this.ctx.font = '14px Arial';
            this.ctx.textAlign = 'right';
            this.ctx.fillText(`q${i}`, 80, y + 5);
            
            // Quantum wire
            this.ctx.beginPath();
            this.ctx.moveTo(90, y);
            this.ctx.lineTo(90 + wireLength, y);
            this.ctx.strokeStyle = step >= i ? '#00ffff' : '#333333';
            this.ctx.lineWidth = 2;
            this.ctx.stroke();
            
            // Initial state
            this.drawQuantumState(120, y, charData.char_binary[i], step >= i);
            
            // X gate (if key bit is 1)
            if (charData.key_binary[i] === '1') {
                this.drawXGate(300, y, step >= i + 8);
                
                // Final state after X gate
                const finalBit = charData.result_binary[i];
                this.drawQuantumState(500, y, finalBit, step >= i + 16);
                
                // Connection lines
                if (step >= i + 8) {
                    this.drawConnectionLine(150, y, 270, y);
                    this.drawConnectionLine(330, y, 470, y);
                }
            } else {
                // No gate, direct connection
                this.drawQuantumState(500, y, charData.char_binary[i], step >= i + 8);
                if (step >= i + 8) {
                    this.drawConnectionLine(150, y, 470, y);
                }
            }
            
            // Measurement
            if (step >= i + 24) {
                this.drawMeasurement(600, y, charData.result_binary[i]);
            }
        }
        
        // Result display
        if (step >= 32) {
            this.ctx.fillStyle = '#00ff00';
            this.ctx.font = 'bold 16px Arial';
            this.ctx.textAlign = 'left';
            this.ctx.fillText(`Output: ${String.fromCharCode(charData.result_ascii)} (ASCII: ${charData.result_ascii})`, 20, 460);
            this.ctx.fillText(`Binary: ${charData.result_binary}`, 20, 480);
        }
    }

    drawQuantumState(x, y, state, active = false) {
        const radius = 15;
        
        // Glow effect for active state
        if (active) {
            this.ctx.shadowColor = state === '1' ? '#ff4081' : '#00ff00';
            this.ctx.shadowBlur = 10;
        }
        
        // State circle
        this.ctx.beginPath();
        this.ctx.arc(x, y, radius, 0, 2 * Math.PI);
        this.ctx.fillStyle = state === '1' ? '#ff4081' : '#333333';
        this.ctx.fill();
        this.ctx.strokeStyle = '#ffffff';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();
        
        this.ctx.shadowBlur = 0;
        
        // State label
        this.ctx.fillStyle = '#ffffff';
        this.ctx.font = 'bold 12px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(`|${state}⟩`, x, y + 4);
    }

    drawXGate(x, y, active = false) {
        const size = 25;
        
        if (active) {
            this.ctx.shadowColor = '#00ff00';
            this.ctx.shadowBlur = 15;
        }
        
        // Gate box
        this.ctx.fillStyle = active ? '#00ff00' : '#444444';
        this.ctx.fillRect(x - size/2, y - size/2, size, size);
        this.ctx.strokeStyle = '#ffffff';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(x - size/2, y - size/2, size, size);
        
        this.ctx.shadowBlur = 0;
        
        // X label
        this.ctx.fillStyle = active ? '#000000' : '#ffffff';
        this.ctx.font = 'bold 16px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('X', x, y + 5);
    }

    drawConnectionLine(x1, y, x2, y, animated = false) {
        this.ctx.beginPath();
        this.ctx.moveTo(x1, y);
        this.ctx.lineTo(x2, y);
        this.ctx.strokeStyle = animated ? '#00ffff' : '#666666';
        this.ctx.lineWidth = animated ? 3 : 2;
        
        if (animated) {
            this.ctx.shadowColor = '#00ffff';
            this.ctx.shadowBlur = 5;
        }
        
        this.ctx.stroke();
        this.ctx.shadowBlur = 0;
    }

    drawMeasurement(x, y, result) {
        // Measurement box
        this.ctx.fillStyle = '#ffff00';
        this.ctx.fillRect(x - 20, y - 15, 40, 30);
        this.ctx.strokeStyle = '#ffffff';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(x - 20, y - 15, 40, 30);
        
        // Measurement symbol
        this.ctx.fillStyle = '#000000';
        this.ctx.font = 'bold 12px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('M', x, y - 2);
        
        // Result
        this.ctx.fillStyle = '#ffff00';
        this.ctx.fillText(result, x, y + 12);
    }
}

// Enhanced quantum animator with circuit visualization
class EnhancedQuantumAnimator extends QuantumAnimator {
    constructor(containerId) {
        super(containerId);
        this.circuitVisualizer = new QuantumCircuitVisualizer(containerId + '-circuit');
        this.currentStep = 0;
        this.maxSteps = 0;
        this.animationData = null;
    }

    setupCanvas() {
        super.setupCanvas();
        
        // Create circuit container
        const circuitContainer = document.createElement('div');
        circuitContainer.id = this.container.id + '-circuit';
        circuitContainer.style.marginTop = '20px';
        
        if (this.container) {
            this.container.appendChild(circuitContainer);
        }
        
        this.circuitVisualizer = new QuantumCircuitVisualizer(circuitContainer.id);
    }

    async animateClassicalEncryption(plaintext, key) {
        if (this.isAnimating) return;
        
        // Get detailed animation data from server
        try {
            const response = await fetch('/animation_data', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    plaintext: plaintext,
                    key: key,
                    mode: 'classical'
                })
            });
            
            this.animationData = await response.json();
        } catch (error) {
            console.error('Failed to fetch animation data:', error);
            return;
        }
        
        this.isAnimating = true;
        this.currentStep = 0;
        this.maxSteps = this.animationData.steps.length * 40; // 40 steps per character
        
        const animate = () => {
            if (!this.isAnimating) return;
            
            const charIndex = Math.floor(this.currentStep / 40);
            const stepInChar = this.currentStep % 40;
            
            if (charIndex < this.animationData.steps.length) {
                const charData = this.animationData.steps[charIndex];
                
                // Draw the quantum circuit
                this.circuitVisualizer.drawEncryptionCircuit(charData, stepInChar);
                
                // Draw overview animation in main canvas
                this.drawOverviewAnimation(plaintext, key, charIndex, stepInChar);
                
                this.currentStep++;
                
                if (this.currentStep < this.maxSteps) {
                    setTimeout(() => requestAnimationFrame(animate), 100);
                } else {
                    this.isAnimating = false;
                }
            }
        };
        
        animate();
    }

    drawOverviewAnimation(plaintext, key, charIndex, step) {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Title
        this.ctx.fillStyle = '#ffffff';
        this.ctx.font = 'bold 20px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('Classical QFA Encryption Overview', this.canvas.width / 2, 30);
        
        // Progress bar
        const progress = (charIndex + step / 40) / plaintext.length;
        const progressWidth = 600;
        const progressHeight = 20;
        const progressX = (this.canvas.width - progressWidth) / 2;
        const progressY = 60;
        
        this.ctx.fillStyle = '#333333';
        this.ctx.fillRect(progressX, progressY, progressWidth, progressHeight);
        
        this.ctx.fillStyle = '#00ff00';
        this.ctx.fillRect(progressX, progressY, progressWidth * progress, progressHeight);
        
        this.ctx.strokeStyle = '#ffffff';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(progressX, progressY, progressWidth, progressHeight);
        
        // Character processing display
        for (let i = 0; i < plaintext.length; i++) {
            const x = 100 + i * 80;
            const y = 150;
            
            // Character box
            this.ctx.fillStyle = i === charIndex ? '#ff4081' : (i < charIndex ? '#00ff00' : '#333333');
            this.ctx.fillRect(x - 20, y - 20, 40, 40);
            this.ctx.strokeStyle = '#ffffff';
            this.ctx.lineWidth = 2;
            this.ctx.strokeRect(x - 20, y - 20, 40, 40);
            
            // Character text
            this.ctx.fillStyle = '#ffffff';
            this.ctx.font = 'bold 16px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText(plaintext[i], x, y + 5);
            
            // Key character below
            this.ctx.fillStyle = '#ffeb3b';
            this.ctx.font = '12px Arial';
            this.ctx.fillText(`Key: ${key[i % key.length]}`, x, y + 50);
        }
        
        // Current operation description
        if (charIndex < plaintext.length) {
            const stepDescriptions = [
                'Loading quantum states...',
                'Applying quantum gates...',
                'Measuring qubits...',
                'Recording result...'
            ];
            
            const descIndex = Math.floor(step / 10);
            const description = stepDescriptions[Math.min(descIndex, stepDescriptions.length - 1)];
            
            this.ctx.fillStyle = '#00ffff';
            this.ctx.font = 'bold 16px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText(`Processing '${plaintext[charIndex]}': ${description}`, this.canvas.width / 2, 250);
        }
    }
}

// Update global functions
function initializeEnhancedAnimations() {
    quantumAnimator = new EnhancedQuantumAnimator('animation-container');
}