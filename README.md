# 🚆 RailPulse AI — Maximizing Railway Section Throughput Using AI-Powered Precise Train Control

> **Next-Generation Railway Operations Command & Control Center (OCC) Digital Twin**  
> *Engineered for High-Density Mixed-Traffic Corridors (High-Speed Express + Suburban + Heavy Haul Freight)*

---

## 📌 1. Problem Statement

In high-density mixed-traffic railway corridors, section capacity is severely constrained by:
1. **Rigid 4-Aspect Fixed-Block Signalling**: Static 1.5–4.5 km headway buffers force artificial separations regardless of train speed, braking capability, or gradient, capping line capacity at ~65%.
2. **Speed & Mass Heterogeneity**: Fast trains (e.g. Vande Bharat, 160 km/h) caught behind slow freight (75 km/h) cause cascading phantom jams.
3. **Manual Human Dispatching**: Solving multi-train precedence, overtaking, and crossing on multi-track corridors with passing loops is NP-hard.
4. **Energy Waste from Stop-and-Go Cycles**: Repeated braking and acceleration waste massive amounts of traction electricity.

---

## 💡 2. The RailPulse AI Solution

RailPulse AI transforms legacy corridors into an autonomous, high-throughput digital pipeline:

```
                      CORRIDOR SENSOR TELEMETRY (GPS + Axle Counters)
                                           ↓
                 ETCS-INSPIRED VIRTUAL MOVING BLOCK (S_safe)
                                           ↓
                      REAL-TIME CONFLICT DETECTION (15-Min Horizon)
                                           ↓
                 CONSTRAINT-AWARE MULTI-OBJECTIVE DISPATCH OPTIMIZER
                                           ↓
                 CONSTRAINT-BASED SIMULATION SAFETY VALIDATOR
                                           ↓
                        ┌──────────────────┴──────────────────┐
                        ↓                                     ↓
             AUTONOMOUS ATO / DAS                  EXPLAINABLE AI REASONING
         (Driver Advisory Speed Profile)         (Loop Overtake / Precedence)
```

---

## 🔬 3. Mathematical Formulation & Physics

### A. Dynamic Safe Braking Envelope ($S_{safe}$)
Dynamic separation buffer computed continuously per train based on speed, braking rating, and gradient:
$$\begin{aligned}
S_{safe}(v) &= \frac{v^2}{2 \cdot a_{eff}} + v \cdot t_{reaction} + S_{margin} \\
a_{eff} &= a_{brake} - g \cdot \sin(\theta_{gradient})
\end{aligned}$$

### B. Multi-Objective Dispatch Optimization ($\min Z$)
Mathematical objective function minimizing delay, traction energy, and headway penalties:
$$\min Z = \sum_{i \in \text{Trains}} \left[ w_i \cdot \text{Delay}_i + \alpha \cdot \text{Energy}_i + \beta \cdot \text{HeadwayPenalty}_i \right] + \sum \text{ConflictPenalties}$$
- **Precedence Weights ($w_i$)**: Vande Bharat ($w=10$), Intercity Express ($w=8$), Suburban Commuter ($w=6$), Heavy Freight ($w=3$).
- **Modeled Constraints**:
  - Distance separation: $d_{ij} \ge S_{safe}(v_i)$
  - Loop capacity: Single-occupancy per passing loop siding (Silver Oak & Riverbed Loops)
  - Track speed limits & Temporary Speed Restrictions (TSR)

---

## 📊 4. Simulation Benchmark & Model Assumptions

> **Note on Methodology**: Baseline values represent **synthetic simulation assumptions** derived from standard 4-Aspect Automatic Block Signalling (ABS) physics (1.5 km block lengths, 4.5 km clear green buffers, and FCFS dispatching), rather than field telemetry from railway administrations.

| Operational Metric | Simulated Baseline (4-Aspect FCFS) | RailPulse AI (Moving Block + Solver) | Net Impact |
| :--- | :--- | :--- | :--- |
| **Section Throughput** | 14 – 18 Trains/Hour | **24 – 28 Trains/Hour** | **+85.7% Throughput** |
| **Average Delay** | 14.7 Minutes | **3.2 Minutes** | **-78.2% Delay Cut** |
| **Minimum Headway** | 11.2 Minutes (Modeled 4.5 km Buffer) | **3.2 Minutes (Dynamic Safe $S_{safe}$)** | **-68.5% Headway Buffer** |
| **Unresolved Conflicts** | 7 (Stop-and-wait) | **0 (Autonomous Loop Bypass)** | **Zero Phantom Stoppages** |
| **Traction Energy** | Modeled Stop-and-Go Acceleration | **Green-Wave Eco-Coasting** | **-28.4% kWh Saved** |
| **Line Capacity** | 138% (Modeled Congestion) | **84.2% (Fluid Optimal Flow)** | **Optimal Utilization** |

---

## 🛡️ 5. Constraint-Based Safety Validation Layer

Within the simulated railway environment, every AI-proposed dispatch decision is evaluated against modeled physical and topological constraints prior to execution:
1. **Kinematic Headway Clearance**: Verifies tailboard separation $\ge S_{safe}(v)$ using gradient-compensated braking equations.
2. **Loop Occupancy Verification**: Enforces single-train physical capacity on passing loop sidings.
3. **Speed Boundary Supervision**: Prevents exceeding vehicle traction ratings or track Temporary Speed Restrictions (TSR).
4. **Interlocking & Turnout Clearance**: Confirms switch alignment within the corridor simulation model.

---

## 🤖 6. Dispatcher AI Copilot (NLP Pipeline)

The system features an intelligent Natural Language Processing (NLP) Copilot with Web Speech voice synthesis:
```
Judge's Natural Language ➔ Intent Extraction ➔ Structured Command ➔ Safety Validation ➔ Optimizer Execution ➔ Simulation Update
```
- **Example Command**: `"Prioritize the express train and send the freight train through the next available loop."`
- **Output**: Generates a structured dispatch confirmation card with safety verification and delay savings.

---

## 🕹️ 7. Operational Scenarios

1. **Scenario 1: High-Density Mixed Traffic Rush (Default)**: Speed differential resolution between high-speed express and heavy freight.
2. **Scenario 2: Down-Line Blockage & Single-Line Bypass**: Bidirectional single-line working on UP track with interlocking loop crossings.
3. **Scenario 3: Capacity Surge (6 Trains in Corridor)**: High-frequency convoy testing minimum headway thresholds with zero phantom jams.

---

## 💻 8. Technology Stack

- **Frontend Core**: HTML5 Semantic Markup, Vanilla CSS3 (Glassmorphism & Cyber-Rail dark mode theme), Modular ES6+ JavaScript.
- **Visual Engines**: High-Performance 2D Canvas (Digital Twin & Marey Stringline Graph).
- **Audio & Speech**: Web Audio API Sound Synthesizer & Web Speech API Voice Dispatcher.
- **Backend / Server**: Lightweight Python Multi-Interface HTTP Server with CORS.

---

## 🚀 9. How to Run Locally

### Option 1: Python Live Server
```bash
cd scratch/railpulse-ai
python server.py
```
Open your browser at: `http://localhost:8080` (or `http://<your-lan-ip>:8080` on mobile/tablet).

### Option 2: Standalone Single-File Version (Zero Setup)
Simply double-click `railpulse-standalone.html` in any web browser.

---

## 🧭 10. How to Use This Project

1. **Launch the App**: Start `python server.py` and open `http://localhost:8080`, or open `railpulse-standalone.html` directly in your browser.
2. **Sign In at the Simulated OCC Gate**:
   - Click **1-CLICK DEMO ACCESS** to enter immediately as Chief Controller, **or** select a role preset (auto-fills simulated credentials):
     - **Chief Controller**: `OCC-CHIEF-01` / `railpulse2026`
     - **Section Dispatcher**: `DISPATCHER-GQ` / `dispatch2026`
     - **Safety Auditor**: `SAFETY-AUDITOR-04` / `safety2026`
   - Click **ENTER SIMULATED OCC TWIN** to open the command dashboard.
3. **Control the Simulation** (top bar):
   - Toggle between **ETCS-INSPIRED MOVING BLOCK** and **FIXED BLOCK** to see headway and signal behavior change in real time.
   - Use **PAUSE / RESUME** and **1x / 2x / 5x** buttons to control simulation speed.
   - Choose a scenario from the dropdown (`Mixed Traffic Rush`, `Single-Line Bypass`, or `Capacity Surge (6 Trains)`).
   - Toggle **Audio** for OCC chimes and voice announcements, or click **LOCK OCC** to return to the login screen.
4. **Explore the Digital Twin & Marey Diagram** (left panels):
   - Toggle **Braking Envelope**, **Signals**, and **Gradients** overlays using the canvas toolbar.
   - Drag the corridor canvas to pan, and click any train to inspect its speed, target DAS speed, position, tonnage, and advisory message.
   - Monitor the **Marey / Stringline Diagram** below it to track space-time trajectories and AI lookahead paths.
5. **Test Disruptions & Inspect AI Decisions** (top-right panel):
   - Use the **Disruption Sandbox** buttons: **+5m Train Delay**, **Inject TSR 30km/h**, and **Inject Sudden Surge Train**.
   - Watch **Solver Convergence Telemetry**, the **Optimizer Decision Flow Pipeline**, **Evaluated Candidate Branches**, and **Predicted Conflicts & Resolution**.
6. **Use the Dispatcher AI Copilot** (bottom of top-right panel):
   - Type a command and click **SEND**. Example commands:
     - `"prioritize express and send freight to loop"` (loop overtake with safety check)
     - `"slow freight to 40 km/h"` (issue DAS speed advisory)
     - `"delay freight by 5 min"` (inject train delay)
     - `"status report"` (query corridor status)
7. **Audit Benchmarks, Formulas & Export Reports**:
   - Click any KPI card (`Section Throughput`, `Headway Compression`, `Delay Eliminated`, `Capacity Utilized`, or traction energy) or **FORMULA AUDIT** to inspect live mathematical derivations.
   - Click **COMPARE BASELINE VS AI** for a side-by-side comparison table.
   - Click **▶ START JUDGE DEMO** to run the 60-second automated walkthrough.
   - Click **PITCH DOSSIER** → **Export Official Pitch Report (PDF / Print)** to generate a printable report.

---

## 🎯 11. Uses of the Project

- **Railway Operations & Dispatch Prototyping**: Visualizes how dynamic moving-block headways, passing-loop overtakes, and Driver Advisory Speed (DAS) profiles could relieve congestion on mixed-traffic corridors.
- **Disruption & What-If Analysis**: Lets users inject train delays, Temporary Speed Restrictions (TSR), and surge trains to observe conflict detection and rescheduling behavior safely in software.
- **Education & Concept Demonstration**: Clearly illustrates railway signalling concepts (4-aspect fixed block vs. ETCS-inspired virtual moving block), braking physics, gradient effects, and Marey (stringline) diagrams.
- **Hackathon & Stakeholder Presentations**: Provides a ready-to-present interactive digital twin with a 1-click guided demo, explainable decision traces, KPI formula audits, and printable pitch dossier exports.
- **Human-in-the-Loop Copilot Prototyping**: Demonstrates how natural-language dispatcher instructions can pass through intent parsing and a constraint-based safety gate before modifying simulation state.

---

## ✅ 12. Advantages

- **Zero Backend Setup & Lightweight**: Runs with standard Python's built-in HTTP server or directly from the standalone HTML file—no external runtime packages, database, or build pipeline required.
- **Interactive Real-Time Visualization**: Combines a 2D Digital Twin corridor canvas (braking envelopes, signals, gradients, passing loops) with a live Marey stringline diagram in one dashboard.
- **Explainable Decision Trace**: Shows solver telemetry, evaluated candidate branches, safety-check pass/fail reasons, and live mathematical formulas for KPIs rather than acting as a black box.
- **Built-In Safety Validation Gate**: Checks every AI-proposed or copilot-issued dispatch action against 5 modeled constraints (braking separation, loop length/occupancy, gradient/adhesion deceleration, speed/TSR bounds, and direction/interlocking alignment).
- **Direct Baseline Comparison**: Contrasts modeled conventional 4-aspect fixed-block FCFS operation against moving-block AI control with side-by-side metrics and a disruption sandbox.
- **Accessibility for Non-Technical Viewers**: Includes a 60-second automated demo, natural-language copilot commands, optional Web Speech voice readouts, and printable PDF report export.

---

## ⚠️ 13. Disadvantages & Limitations

- **Synthetic Simulation Only (Not Field-Validated)**: Performance figures (throughput, headway, delay, energy) are derived from modeled assumptions in software, not real-world railway telemetry or certified interlocking hardware.
- **Not a Production Safety System**: The 5-check validator only evaluates simplified equations in the simulation; it cannot be connected to physical signalling, switches, KAVACH, or ETCS equipment.
- **Client-Side Heuristic Optimizer & Rule-Based NLP**: Despite referencing MILP concepts in the UI/formulation, the optimizer runs lightweight in-browser candidate evaluation heuristics, and the copilot uses keyword/regex matching rather than a true optimization solver or LLM—so unusual phrasing may not be parsed accurately.
- **Single Hardcoded Corridor Topology**: The simulation currently models one fixed 24.0 km Golden Quad layout (4 stations, 2 passing loops); the corridor selector on the login screen does not load distinct track maps.
- **Simulated Authentication Only**: Login credentials are hardcoded client-side for role presets and stored in browser `sessionStorage` with no real backend security, authentication, or access control.
- **No Data Persistence**: Simulation history, conflict logs, and injected disruptions live purely in memory and reset on page refresh or scenario reload.
- **Simplified Physics & Network Scope**: Does not model weather/wet-rail adhesion changes, traction substation power limits, real wireless handover latency, crew scheduling, or multi-section corridor handoffs.
- **Minor Browser/Maintenance Constraints**: Full typography (`Inter`, `JetBrains Mono`) loads from Google Fonts (requires internet), Web Speech synthesis availability varies by browser, and `railpulse-standalone.html` is a separate bundled copy that must be regenerated after source edits.

---

## 🔮 14. Future Scope

1. **Integration with Indian Railways KAVACH / European ETCS Level 3 / CBTC** specifications.
2. **Multi-Section Corridor Coordination**: Inter-section handoffs and regional network dispatching.
3. **Driver Advisory Cab Displays**: Real-time cab-signalling tablets for locomotive pilots.
