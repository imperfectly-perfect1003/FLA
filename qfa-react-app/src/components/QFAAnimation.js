import React, { useEffect, useRef, useState, useCallback } from 'react';
import './QFAAnimation.css';

const QFAAnimation = ({ text = 'HELLO', keyText = 'SECRET', isRunning = false, onStepChange, mode = 'classical' }) => {
  const overviewCanvasRef = useRef(null);
  const circuitCanvasRef = useRef(null);
  const animationRef = useRef(null);
  
  const [currentChar, setCurrentChar] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [qfaState, setQfaState] = useState('q0');
  const [animationData, setAnimationData] = useState(null);

  // Generate animation data
  const generateAnimationData = useCallback((inputText, key, encryptionMode) => {
    const steps = [];
    const totalChars = inputText.length;
    
    for (let charIndex = 0; charIndex < totalChars; charIndex++) {
      const character = inputText[charIndex];
      const keyChar = key[charIndex % key.length];
      
      // Convert to binary
      const charBinary = character.charCodeAt(0).toString(2).padStart(8, '0');
      const keyBinary = keyChar.charCodeAt(0).toString(2).padStart(8, '0');
      
      // Create qubits for this character
      const qubits = [];
      for (let i = 0; i < 8; i++) {
        qubits.push({
          initialState: charBinary[i],
          keyBit: keyBinary[i],
          finalState: charBinary[i] !== keyBinary[i] ? 
            (charBinary[i] === '0' ? '1' : '0') : charBinary[i],
          probability: encryptionMode === 'probabilistic' ? 
            Math.random() * 0.3 + 0.4 : 1.0
        });
      }
      
      // QFA state transitions
      const states = ['q0', 'q1', 'q2', 'q3', 'qf'];
      const stepsPerChar = 20;
      
      for (let step = 0; step < stepsPerChar; step++) {
        const stateIndex = Math.floor((step / stepsPerChar) * states.length);
        const currentState = states[Math.min(stateIndex, states.length - 1)];
        
        steps.push({
          step: charIndex * stepsPerChar + step,
          totalSteps: totalChars * stepsPerChar,
          charIndex,
          character,
          keyChar,
          currentState,
          qubits: qubits.map(q => ({ ...q })),
          progress: ((charIndex * stepsPerChar + step) / (totalChars * stepsPerChar)) * 100
        });
      }
    }
    
    return { steps, totalSteps: steps.length };
  }, []);

  // Animation control functions
  const stopAnimation = useCallback(() => {
    if (animationRef.current) {
      clearTimeout(animationRef.current);
      animationRef.current = null;
    }
  }, []);

  const animateStepNew = useCallback(() => {
    setCurrentStep(prevStep => {
      if (!isRunning || !animationData) return prevStep;
      
      const step = animationData.steps[prevStep];
      if (!step || prevStep >= animationData.steps.length) {
        stopAnimation();
        return prevStep;
      }
      
      setQfaState(step.currentState || 'q0');
      setCurrentChar(step.charIndex || 0);
      
      drawOverview(step);
      drawCircuit(step);
      
      const newStep = prevStep + 1;
      
      if (onStepChange) {
        onStepChange(newStep);
      }
      
      return newStep;
    });
  }, [isRunning, animationData, onStepChange, stopAnimation]);

  const startAnimation = useCallback(() => {
    if (animationRef.current) {
      clearTimeout(animationRef.current);
    }
    
    setCurrentChar(0);
    setCurrentStep(0);
    setQfaState('q0');
    
    const data = generateAnimationData(text, keyText, mode);
    setAnimationData(data);
  }, [text, keyText, mode]);

  const showReadyMessage = () => {
    const overviewCanvas = overviewCanvasRef.current;
    const circuitCanvas = circuitCanvasRef.current;
    
    if (!overviewCanvas || !circuitCanvas) return;
    
    const overviewCtx = overviewCanvas.getContext('2d');
    const circuitCtx = circuitCanvas.getContext('2d');
    
    if (!overviewCtx || !circuitCtx) return;
    
    overviewCtx.clearRect(0, 0, 800, 300);
    circuitCtx.clearRect(0, 0, 800, 400);
    
    // Overview ready message
    overviewCtx.fillStyle = '#00ffff';
    overviewCtx.font = 'bold 24px Arial';
    overviewCtx.textAlign = 'center';
    overviewCtx.fillText('Quantum Animation System Ready', 400, 150);
    
    overviewCtx.fillStyle = '#ffeb3b';
    overviewCtx.font = '16px Arial';
    overviewCtx.fillText(`Mode: ${mode === 'classical' ? 'Classical QFA' : 'Probabilistic QFA'}`, 400, 180);
    overviewCtx.fillText('Click "Start Demo" to begin animation', 400, 200);

    // Circuit ready message  
    circuitCtx.fillStyle = '#ff4081';
    circuitCtx.font = 'bold 20px Arial';
    circuitCtx.textAlign = 'center';
    circuitCtx.fillText('Quantum Circuit Visualization', 400, 200);
    
    circuitCtx.fillStyle = '#ffffff';
    circuitCtx.font = '14px Arial';
    circuitCtx.fillText('Circuit diagram will appear here during animation', 400, 230);
  };

  // Drawing functions
  const drawOverview = (step) => {
    const canvas = overviewCanvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.clearRect(0, 0, 800, 300);
    
    // Background
    ctx.fillStyle = '#1e1e1e';
    ctx.fillRect(0, 0, 800, 300);
    
    // Title
    ctx.fillStyle = '#00ffff';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('QFA State Overview', 400, 30);
    
    // Current character info
    if (step && step.character !== undefined && step.keyChar !== undefined) {
      ctx.fillStyle = '#ffeb3b';
      ctx.font = '16px Arial';
      ctx.fillText(`Processing: '${step.character}' | Key: '${step.keyChar}'`, 400, 55);
      ctx.fillText(`Character ${step.charIndex + 1}/${text.length}`, 400, 75);
    }
    
    // State positions
    const statePositions = {
      'q0': { x: 100, y: 150 },
      'q1': { x: 250, y: 150 },
      'q2': { x: 400, y: 150 },
      'q3': { x: 550, y: 150 },
      'qf': { x: 700, y: 150 }
    };
    
    // Draw states
    Object.keys(statePositions).forEach(stateName => {
      const pos = statePositions[stateName];
      const isActive = step && step.currentState === stateName;
      
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 25, 0, 2 * Math.PI);
      
      if (isActive) {
        ctx.shadowColor = '#00ffff';
        ctx.shadowBlur = 10;
        ctx.fillStyle = '#0066cc';
      } else {
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#333333';
      }
      
      ctx.fill();
      ctx.strokeStyle = '#00ffff';
      ctx.lineWidth = isActive ? 3 : 1;
      ctx.stroke();
      
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#ffffff';
      ctx.font = '14px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(stateName, pos.x, pos.y + 5);
    });
    
    // Draw transitions
    const transitions = [
      { from: 'q0', to: 'q1' },
      { from: 'q1', to: 'q2' },
      { from: 'q2', to: 'q3' },
      { from: 'q3', to: 'qf' }
    ];
    
    transitions.forEach(transition => {
      const fromPos = statePositions[transition.from];
      const toPos = statePositions[transition.to];
      
      ctx.beginPath();
      ctx.strokeStyle = '#666666';
      ctx.lineWidth = 2;
      ctx.moveTo(fromPos.x + 25, fromPos.y);
      ctx.lineTo(toPos.x - 25, toPos.y);
      ctx.stroke();
      
      // Arrow head
      ctx.beginPath();
      ctx.fillStyle = '#666666';
      ctx.moveTo(toPos.x - 25, toPos.y);
      ctx.lineTo(toPos.x - 30, toPos.y - 5);
      ctx.lineTo(toPos.x - 30, toPos.y + 5);
      ctx.fill();
    });
    
    // Progress bar
    if (step && step.totalSteps > 0) {
      const progressWidth = 600;
      const progressX = 100;
      const progressY = 250;
      
      ctx.strokeStyle = '#666666';
      ctx.lineWidth = 2;
      ctx.strokeRect(progressX, progressY, progressWidth, 20);
      
      const progress = (step.step / step.totalSteps) * progressWidth;
      ctx.fillStyle = '#00ffff';
      ctx.fillRect(progressX, progressY, progress, 20);
      
      ctx.fillStyle = '#ffffff';
      ctx.font = '12px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`Progress: ${Math.round((step.step / step.totalSteps) * 100)}%`, 400, 285);
    }
  };

  const drawCircuit = (step) => {
    const canvas = circuitCanvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.clearRect(0, 0, 800, 400);
    
    // Background
    ctx.fillStyle = '#1e1e1e';
    ctx.fillRect(0, 0, 800, 400);
    
    // Title
    ctx.fillStyle = '#ff4081';
    ctx.font = 'bold 18px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Quantum Circuit Diagram', 400, 25);
    
    if (!step || !step.qubits) {
      ctx.fillStyle = '#ffffff';
      ctx.font = '14px Arial';
      ctx.fillText('Waiting for animation data...', 400, 200);
      return;
    }
    
    // Draw quantum circuit
    const qubitCount = 8;
    const startY = 60;
    const qubitSpacing = 35;
    const startX = 80;
    const gateSpacing = 80;
    
    // Draw qubit lines and labels
    for (let i = 0; i < qubitCount; i++) {
      const y = startY + i * qubitSpacing;
      
      // Qubit line
      ctx.strokeStyle = '#666666';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(startX, y);
      ctx.lineTo(700, y);
      ctx.stroke();
      
      // Qubit label
      ctx.fillStyle = '#ffffff';
      ctx.font = '12px Arial';
      ctx.textAlign = 'right';
      ctx.fillText(`|q${i}⟩`, startX - 10, y + 5);
      
      // Initial state
      if (step.qubits[i]) {
        ctx.fillStyle = step.qubits[i].initialState === '1' ? '#ff4081' : '#00ffff';
        ctx.beginPath();
        ctx.arc(startX + 20, y, 8, 0, 2 * Math.PI);
        ctx.fill();
        
        ctx.fillStyle = '#ffffff';
        ctx.font = '10px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(step.qubits[i].initialState, startX + 20, y + 3);
      }
    }
    
    // Draw gates based on mode
    if (mode === 'classical') {
      // Classical QFA gates (XOR operations)
      for (let i = 0; i < qubitCount; i++) {
        if (step.qubits[i] && step.qubits[i].keyBit === '1') {
          const y = startY + i * qubitSpacing;
          const gateX = startX + gateSpacing * 2;
          
          // XOR gate (represented as X gate)
          ctx.strokeStyle = '#ffeb3b';
          ctx.lineWidth = 3;
          ctx.strokeRect(gateX - 15, y - 15, 30, 30);
          
          ctx.fillStyle = '#ffeb3b';
          ctx.font = 'bold 14px Arial';
          ctx.textAlign = 'center';
          ctx.fillText('X', gateX, y + 5);
          
          // Final state
          ctx.fillStyle = step.qubits[i].finalState === '1' ? '#ff4081' : '#00ffff';
          ctx.beginPath();
          ctx.arc(gateX + 60, y, 8, 0, 2 * Math.PI);
          ctx.fill();
          
          ctx.fillStyle = '#ffffff';
          ctx.font = '10px Arial';
          ctx.fillText(step.qubits[i].finalState, gateX + 60, y + 3);
        }
      }
    } else {
      // Probabilistic QFA gates (Hadamard, rotations)
      for (let i = 0; i < qubitCount; i++) {
        const y = startY + i * qubitSpacing;
        
        // Hadamard gate
        const hGateX = startX + gateSpacing;
        ctx.strokeStyle = '#00ff00';
        ctx.lineWidth = 2;
        ctx.strokeRect(hGateX - 12, y - 12, 24, 24);
        
        ctx.fillStyle = '#00ff00';
        ctx.font = 'bold 12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('H', hGateX, y + 4);
        
        // Rotation gate (if key bit is 1)
        if (step.qubits[i] && step.qubits[i].keyBit === '1') {
          const rGateX = startX + gateSpacing * 2;
          ctx.strokeStyle = '#ff4081';
          ctx.lineWidth = 2;
          ctx.strokeRect(rGateX - 15, y - 12, 30, 24);
          
          ctx.fillStyle = '#ff4081';
          ctx.font = 'bold 10px Arial';
          ctx.fillText('Ry(π)', rGateX, y + 3);
        }
        
        // Measurement
        const measureX = startX + gateSpacing * 3;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(measureX, y, 15, 0, Math.PI, false);
        ctx.moveTo(measureX - 10, y);
        ctx.lineTo(measureX + 10, y);
        ctx.moveTo(measureX, y);
        ctx.lineTo(measureX + 7, y - 7);
        ctx.stroke();
      }
      
      // Draw Bloch sphere
      drawBlochSphere(ctx, step);
    }
    
    // Animation progress
    if (step.step !== undefined) {
      ctx.fillStyle = '#ffffff';
      ctx.font = '12px Arial';
      ctx.textAlign = 'left';
      ctx.fillText(`Animation Step: ${step.step}`, 50, 380);
      
      if (step.currentState) {
        ctx.fillText(`QFA State: ${step.currentState}`, 200, 380);
      }
    }
  };

  const drawBlochSphere = (ctx, step) => {
    const centerX = 650;
    const centerY = 150;
    const radius = 60;
    
    // Draw sphere outline
    ctx.strokeStyle = '#666666';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.stroke();
    
    // Draw equator
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, radius, radius * 0.3, 0, 0, 2 * Math.PI);
    ctx.stroke();
    
    // Draw meridian
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI);
    ctx.stroke();
    
    // Draw axes
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1;
    
    // Z axis
    ctx.beginPath();
    ctx.moveTo(centerX, centerY - radius);
    ctx.lineTo(centerX, centerY + radius);
    ctx.stroke();
    
    // X axis
    ctx.beginPath();
    ctx.moveTo(centerX - radius, centerY);
    ctx.lineTo(centerX + radius, centerY);
    ctx.stroke();
    
    // Labels
    ctx.fillStyle = '#ffffff';
    ctx.font = '10px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('|0⟩', centerX, centerY - radius - 10);
    ctx.fillText('|1⟩', centerX, centerY + radius + 15);
    ctx.fillText('|+⟩', centerX + radius + 15, centerY + 3);
    ctx.fillText('|-⟩', centerX - radius - 15, centerY + 3);
    
    // Draw state vector
    if (step && step.qubits && step.qubits[0]) {
      const prob0 = step.qubits[0].initialState === '0' ? 0.7 : 0.3;
      
      const angle = Math.acos(Math.sqrt(prob0));
      const vectorX = centerX + radius * Math.sin(angle) * Math.cos(0);
      const vectorY = centerY - radius * Math.cos(angle);
      
      ctx.strokeStyle = '#ff4081';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(vectorX, vectorY);
      ctx.stroke();
      
      // Vector tip
      ctx.fillStyle = '#ff4081';
      ctx.beginPath();
      ctx.arc(vectorX, vectorY, 4, 0, 2 * Math.PI);
      ctx.fill();
    }
    
    // Title
    ctx.fillStyle = '#ff4081';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Bloch Sphere', centerX, centerY + radius + 30);
  };

  // Effects
  useEffect(() => {
    if (isRunning) {
      startAnimation();
    } else {
      stopAnimation();
      showReadyMessage();
    }

    return () => {
      stopAnimation();
    };
  }, [isRunning, startAnimation, stopAnimation]);

  useEffect(() => {
    if (!isRunning) {
      showReadyMessage();
    }
  }, [mode, text, keyText]);

  // Animation loop effect
  useEffect(() => {
    if (isRunning && animationData && currentStep < animationData.steps.length) {
      const timeoutId = setTimeout(animateStepNew, 150);
      animationRef.current = timeoutId;
      
      return () => {
        clearTimeout(timeoutId);
      };
    } else if (currentStep >= (animationData?.steps.length || 0)) {
      stopAnimation();
    }
  }, [currentStep, isRunning, animationData, animateStepNew, stopAnimation]);

  return (
    <div className="qfa-animation-container">
      <div className="canvas-section">
        <h3>State Overview</h3>
        <canvas
          ref={overviewCanvasRef}
          className="overview-canvas"
          width="800"
          height="300"
          style={{ border: '1px solid #333', marginBottom: '20px' }}
        />
      </div>
      
      <div className="canvas-section">
        <h3>Quantum Circuit</h3>
        <canvas
          ref={circuitCanvasRef}
          className="circuit-canvas"
          width="800"
          height="400"
          style={{ border: '1px solid #333' }}
        />
      </div>
      
      <div className="animation-status">
        <div className="status-item">
          <span>Mode: {mode === 'classical' ? 'Classical QFA' : 'Probabilistic QFA'}</span>
        </div>
        <div className="status-item">
          <span>Character: {currentChar + 1}/{text.length}</span>
        </div>
        <div className="status-item">
          <span>State: {qfaState}</span>
        </div>
        <div className="status-item">
          <span>Step: {currentStep}</span>
        </div>
      </div>
    </div>
  );
};

export default QFAAnimation;