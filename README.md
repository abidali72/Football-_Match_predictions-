# NeuroBrain: Autonomous Football Simulation & Match Predictor

A futuristic, completely self-contained probabilistic simulation engine that predicts football match outcomes. Built with vanilla web technologies, NeuroBrain models match dynamics dynamically and deterministically based on team vector inputs, presenting results in a premium, high-tech cyber interface.

## 🚀 Live Demo

To run this application, simply open `index.html` in any modern web browser. There are no build steps, backend dependencies, or API keys required.

## 🛠️ Key Features

- **Seed-Based Deterministic Simulation**: Uses custom Linear Congruential Generator (LCG) Pseudo-Random Number Generation (PRNG) to generate unique yet stable results for match-ups. Matches with the same team names will consistently resolve to the same statistics and outcomes.
- **Dynamic Neural Visualization**: Features an interactive HTML5 Canvas-based neural network animation depicting mock synapse data transmissions while predicting.
- **Intricate Attribute Embeddings**: Evaluates team dynamics using synthetic metrics including Attack (Power), Defense (Guard), and Momentum (Flow).
- **Premium Cyberpunk Aesthetics**: A sleek glassmorphic design utilizing Google Fonts (Orbitron, Inter), fluid glow effects, custom progress trackers, and responsive grids.

## 📁 File Structure

- [index.html](index.html) - Structural markup defining the inputs, simulation logs, and results sections.
- [index.css](index.css) - Modern styling, variable-driven color palettes (cyan/neon details), glassmorphism, responsive grids, and animations.
- [app.js](app.js) - UI event handlers, canvas particle connection logic, status timeline orchestration, and rendering engine.
- [neuro-engine.js](neuro-engine.js) - Seedable random generator, deterministic hash computation, attribute resolution, and softmax-based activation function for match outcomes.

## 🧠 Core Mathematics & Logic

1. **Hashing Vector Inputs**: Team names are converted to a 32-bit integer hash code to serve as seeds.
2. **Deterministic PRNG**: The match seed (`hash(teamA) ^ hash(teamB)`) drives an LCG instance to produce stable match variables (e.g., weather/environment swing factors).
3. **Conflict Resolution**: Team attributes (Attack, Defense, Momentum) are resolved against each other to calculate base scores:
   $$\text{Score}_A = (\text{Attack}_A \times (1 + \text{Momentum}_A)) - (\text{Defense}_B \times \text{EnvFactor})$$
4. **Activation Function**: Scores are converted into match outcome probabilities using a Softmax-like scaling factor:
   $$P(A) = \frac{e^{\text{Score}_A / 10}}{e^{\text{Score}_A / 10} + e^{\text{Score}_B / 10} + e^{\text{DrawBaseline}}}$$

## 💻 Tech Stack

- **Frontend Core**: HTML5, Vanilla JavaScript (ES6)
- **Styling**: Vanilla CSS3
- **Graphics**: HTML5 Canvas API
- **Typography**: Inter & Orbitron via Google Fonts
