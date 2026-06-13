/**
 * app.js - UI Orchestration & Neural Visualization
 */

document.addEventListener('DOMContentLoaded', () => {
    const teamAInput = document.getElementById('teamA');
    const teamBInput = document.getElementById('teamB');
    const predictBtn = document.getElementById('predictBtn');
    const resetBtn = document.getElementById('resetBtn');
    
    const reasoningSection = document.getElementById('reasoningSection');
    const resultsSection = document.getElementById('resultsSection');
    const thoughtLogs = document.getElementById('thoughtLogs');
    const processStatus = document.getElementById('processStatus');
    const progressBar = document.getElementById('progressBar');
    
    let canvas, ctx;
    let particles = [];

    // Initialize Canvas for Neural Visualization
    function initCanvas() {
        canvas = document.getElementById('neuralCanvas');
        ctx = canvas.getContext('2d');
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        
        createParticles();
        animate();
    }

    function createParticles() {
        particles = [];
        for (let i = 0; i < 20; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 1.5,
                vy: (Math.random() - 0.5) * 1.5,
                radius: Math.random() * 2 + 1
            });
        }
    }

    function animate() {
        if (!canvas) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        ctx.strokeStyle = 'rgba(0, 242, 255, 0.15)';
        ctx.lineWidth = 0.5;
        
        particles.forEach((p, i) => {
            p.x += p.vx;
            p.y += p.vy;
            
            if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
            if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
            
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(0, 242, 255, 0.5)';
            ctx.fill();
            
            // Connect lines
            for (let j = i + 1; j < particles.length; j++) {
                const p2 = particles[j];
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx*dx + dy*dy);
                
                if (dist < 100) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.stroke();
                }
            }
        });
        
        requestAnimationFrame(animate);
    }

    async function runSimulation() {
        const nameA = teamAInput.value.trim();
        const nameB = teamBInput.value.trim();

        if (!nameA || !nameB) {
            alert("Please provide both team names.");
            return;
        }

        // Setup UI
        predictBtn.disabled = true;
        reasoningSection.classList.remove('hidden');
        resultsSection.classList.add('hidden');
        thoughtLogs.innerHTML = '';
        initCanvas();

        const logs = [
            { t: 0, msg: "Initializing Neuro Core..." },
            { t: 800, msg: `Encoding Vector: [${nameA}]` },
            { t: 1500, msg: `Encoding Vector: [${nameB}]` },
            { t: 2200, msg: "Running Match Synapse Simulation..." },
            { t: 3000, msg: "Evaluating Attack-Defense Conflict Layers..." },
            { t: 4000, msg: "Synthesizing Momentum Probabilities..." },
            { t: 4800, msg: "Finalizing Decision Vector." }
        ];

        // Simulate reasoning time
        for (let i = 0; i < logs.length; i++) {
            await new Promise(r => setTimeout(r, logs[i].t - (i > 0 ? logs[i-1].t : 0)));
            addLog(logs[i].msg);
            processStatus.innerText = logs[i].msg;
            progressBar.style.width = `${((i + 1) / logs.length) * 100}%`;
        }

        // Get actual result from engine
        const result = NeuroEngine.simulate(nameA, nameB);
        displayResults(result, nameA, nameB);
    }

    function addLog(msg) {
        const div = document.createElement('div');
        div.className = 'log-entry';
        div.innerHTML = `<span>[${new Date().toLocaleTimeString([], {hour12: false})}]</span> ${msg}`;
        thoughtLogs.appendChild(div);
        thoughtLogs.scrollTop = thoughtLogs.scrollHeight;
    }

    function displayResults(data, nameA, nameB) {
        reasoningSection.classList.add('hidden');
        resultsSection.classList.remove('hidden');
        
        document.getElementById('winnerName').innerText = `RESULT: ${data.winner.toUpperCase()}`;
        document.getElementById('confidenceVal').innerText = `${data.confidence}%`;
        
        // Update bars
        const pbA = (data.probabilities.teamA * 100).toFixed(1);
        const pbB = (data.probabilities.teamB * 100).toFixed(1);
        const pbD = (data.probabilities.draw * 100).toFixed(1);

        document.getElementById('barA').style.width = `${pbA}%`;
        document.getElementById('barB').style.width = `${pbB}%`;
        document.getElementById('barDraw').style.width = `${pbD}%`;

        document.getElementById('labelA').innerText = `${nameA}: ${pbA}%`;
        document.getElementById('labelB').innerText = `${nameB}: ${pbB}%`;
        document.getElementById('labelDraw').innerText = `Draw: ${pbD}%`;

        // Stats
        const statGrids = document.getElementById('statGrids');
        statGrids.innerHTML = `
            <div class="stat-card">
                <h4>${nameA}</h4>
                <div class="stat-row"><span>Power</span><span>${data.attributes.teamA.attack.toFixed(0)}</span></div>
                <div class="stat-row"><span>Guard</span><span>${data.attributes.teamA.defense.toFixed(0)}</span></div>
                <div class="stat-row"><span>Flow</span><span>${(data.attributes.teamA.momentum * 100).toFixed(0)}%</span></div>
            </div>
            <div class="stat-card">
                <h4>${nameB}</h4>
                <div class="stat-row"><span>Power</span><span>${data.attributes.teamB.attack.toFixed(0)}</span></div>
                <div class="stat-row"><span>Guard</span><span>${data.attributes.teamB.defense.toFixed(0)}</span></div>
                <div class="stat-row"><span>Flow</span><span>${(data.attributes.teamB.momentum * 100).toFixed(0)}%</span></div>
            </div>
        `;
        
        predictBtn.disabled = false;
    }

    predictBtn.addEventListener('click', runSimulation);
    resetBtn.addEventListener('click', () => {
        resultsSection.classList.add('hidden');
        teamAInput.value = '';
        teamBInput.value = '';
        progressBar.style.width = '0%';
    });
});