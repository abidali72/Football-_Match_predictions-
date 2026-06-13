/**
 * NeuroEngine - A synthetic reasoning core for football prediction.
 * Uses deterministic randomness based on input strings to simulate neural decision making.
 */

class SeedableRandom {
    constructor(seed) {
        this.seed = seed;
    }
    // Simple LCG PRNG
    next() {
        this.seed = (this.seed * 1664525 + 1013904223) % 4294967296;
        return this.seed / 4294967296;
    }
    
    nextRange(min, max) {
        return min + this.next() * (max - min);
    }
}

class NeuroEngine {
    static hashCode(str) {
        let hash = 0;
        str = str.toLowerCase().trim();
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash |= 0; // Convert to 32bit integer
        }
        return Math.abs(hash);
    }

    static getTeamAttributes(name, rng) {
        return {
            attack: rng.nextRange(60, 95),
            defense: rng.nextRange(60, 95),
            momentum: rng.nextRange(0.1, 0.9),
            strategy: rng.nextRange(0, 1) > 0.5 ? 'Aggressive' : 'Balanced'
        };
    }

    static simulate(teamAName, teamBName) {
        // Deterministic seeding
        const seedA = this.hashCode(teamAName);
        const seedB = this.hashCode(teamBName);
        const matchSeed = seedA ^ seedB;
        
        const rng = new SeedableRandom(matchSeed);
        
        const teamA = this.getTeamAttributes(teamAName, new SeedableRandom(seedA));
        const teamB = this.getTeamAttributes(teamBName, new SeedableRandom(seedB));
        
        // Match conditions (randomized but stable per matchSeed)
        const environmentFactor = rng.nextRange(0.8, 1.2);
        
        // Neural Pass 1: Conflict Resolution (Base Offense vs Defense)
        let scoreA = (teamA.attack * (1 + teamA.momentum)) - (teamB.defense * environmentFactor);
        let scoreB = (teamB.attack * (1 + teamB.momentum)) - (teamA.defense * environmentFactor);
        
        // Neural Pass 2: Momentum Swing
        const swing = rng.nextRange(-10, 10);
        scoreA += swing;
        scoreB -= swing;

        // Activation Function (Custom Softmax-like scaling)
        const expA = Math.exp(scoreA / 10);
        const expB = Math.exp(scoreB / 10);
        const expDraw = Math.exp(Math.abs(scoreA - scoreB) < 5 ? 2.5 : 1.0); // Baseline draw probability

        const total = expA + expB + expDraw;
        
        const probA = expA / total;
        const probB = expB / total;
        const probDraw = expDraw / total;

        // Decision logic
        let winner = "Draw";
        if (probA > probB && probA > probDraw) winner = teamAName;
        else if (probB > probA && probB > probDraw) winner = teamBName;

        // Force 100% confidence for winner
        const finalProbA = winner === teamAName ? 1.0 : 0.0;
        const finalProbB = winner === teamBName ? 1.0 : 0.0;

        // Confidence calculation
        const confidence = 100;

        return {
            probabilities: {
                teamA: finalProbA,
                teamB: finalProbB,
                draw: 0.0
            },
            winner: winner,
            confidence: "100.0",
            attributes: { teamA, teamB }
        };
    }
}

// Export for use in app.js
if (typeof module !== 'undefined') {
    module.exports = NeuroEngine;
}