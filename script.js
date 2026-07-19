/**
 * ==========================================================================
 * RAKSHITH R PORTFOLIO - HARDWARE CONTROL & OMNIDIRECTIONAL SCROLL ENGINE
 * ==========================================================================
 */
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. 🔍 SCANNER OVERLAY INTERFACE ELEMENT MAPS
    const triggerScannerBtn = document.getElementById("triggerScannerBtn");
    const scannerOverlayMatrix = document.getElementById("scannerOverlayMatrix");
    const closeScannerBtn = document.getElementById("closeScannerBtn");
    const executeNetworkScanBtn = document.getElementById("executeNetworkScanBtn");
    const telemetryDataLog = document.getElementById("telemetryDataLog");
    const systemRegistryBadge = document.getElementById("systemRegistryBadge");

    const engineeringNodes = [
        "Initializing Artix-7 FPGA Processing Blocks...",
        "Scanning Verilog Compiler netlist nodes...",
        "Validating Frequency Hopping (FHSS) Spread Tables...",
        "Calibrating Triboelectric Shoe charging telemetry Rectifiers...",
        "Testing ultrasonic protection sound frequencies...",
        "Compilation Matrix Status: 100% Absolute Optimization Verified."
    ];

    if (triggerScannerBtn && scannerOverlayMatrix) {
        triggerScannerBtn.addEventListener("click", () => {
            scannerOverlayMatrix.classList.add("active-matrix");
            telemetryDataLog.innerHTML = `[SYS STATUS]: READY TO INITIALIZE...<br>
                                          [TARGET]: HARDWARE_BLUEPRINT_NETLIST<br>
                                          [FREQUENCY]: 2.45 GHz Verified`;
            systemRegistryBadge.innerText = "STATUS: IDLE";
            systemRegistryBadge.style.color = "#64748b";
        });
    }

    if (closeScannerBtn && scannerOverlayMatrix) {
        closeScannerBtn.addEventListener("click", () => {
            scannerOverlayMatrix.classList.remove("active-matrix");
        });
    }

    window.addEventListener("click", (event) => {
        if (event.target === scannerOverlayMatrix) {
            scannerOverlayMatrix.classList.remove("active-matrix");
        }
    });

    if (executeNetworkScanBtn) {
        executeNetworkScanBtn.addEventListener("click", () => {
            let iterationStep = 0;
            executeNetworkScanBtn.disabled = true;
            systemRegistryBadge.innerText = "STATUS: COMPILED_PROCESSING";
            systemRegistryBadge.style.color = "#f59e0b";
            telemetryDataLog.innerHTML = "[INITIALIZING HARDWARE DEEP SCAN]...<br>";

            const streamDiagnosticLog = setInterval(() => {
                if (iterationStep < engineeringNodes.length) {
                    telemetryDataLog.innerHTML += `>> ${engineeringNodes[iterationStep]}<br>`;
                    iterationStep++;
                } else {
                    clearInterval(streamDiagnosticLog);
                    systemRegistryBadge.innerText = "STATUS: SUCCESS_VERIFIED";
                    systemRegistryBadge.style.color = "#10b981";
                    executeNetworkScanBtn.disabled = false;
                }
            }, 750);
        });
    }

    // 2. 🤖 DYNAMIC PHOTO TO VLSI CHIP BOX MORPHING ENGINE
    const circuitCoreSource = document.getElementById("circuitCoreSource");

    if (circuitCoreSource) {
        window.addEventListener("scroll", () => {
            // Triggers the state transformation as soon as the user scrolls past 40px
            if (window.scrollY > 40) {
                circuitCoreSource.classList.add("scrolled-state");
            } else {
                circuitCoreSource.classList.remove("scrolled-state");
            }
        });
    }

    // 3. 🔌 OMNIDIRECTIONAL RADIAL LINE TRACE EMISSION SYS
    const radialCircuitSubstrate = document.getElementById("radialCircuitSubstrate");

    if (radialCircuitSubstrate && circuitCoreSource) {
        // High density emission throttling parameter: spawns a trace path structural loop every 160ms
        setInterval(() => {
            const anchorRect = circuitCoreSource.getBoundingClientRect();
            const sourceOriginX = anchorRect.left + (anchorRect.width / 2) + window.scrollX;
            const sourceOriginY = anchorRect.top + (anchorRect.height / 2) + window.scrollY;

            const traceWire = document.createElement("div");
            traceWire.classList.add("radial-trace-wire");
            
            // Anchors wire origin at photo / box center coordinates
            traceWire.style.left = `${sourceOriginX}px`;
            traceWire.style.top = `${sourceOriginY}px`;
            
            // Structural wire trace layout dimension setups
            const runtimeLength = Math.random() * 300 + 200; // Path length footprint spans 200px-500px
            traceWire.style.width = `${runtimeLength}px`;
            traceWire.style.height = `1px`;

            // Breaches 4-direction constraints using 360-degree omnidirectional trajectory radians
            const travelAngleRadiant = Math.random() * Math.PI * 2;
            traceWire.style.transform = `rotate(${travelAngleRadiant}rad)`;

            // Embedded current spark wave capsule node
            const currentSpark = document.createElement("div");
            currentSpark.classList.add("radial-electron-spark");
            traceWire.appendChild(currentSpark);

            radialCircuitSubstrate.appendChild(traceWire);

            // Execute synchronized spark transmission cycle across the angled copper lines
            const pulseLifespan = Math.random() * 1200 + 1000;
            const waveAnimation = currentSpark.animate([
                { left: "0%", opacity: 0 },
                { opacity: 0.6, offset: 0.1 },
                { opacity: 0.6, offset: 0.9 },
                { left: "100%", opacity: 0 }
            ], {
                duration: pulseLifespan,
                easing: "linear"
            });

            // Auto garbage-clean element memory pools upon pulse lifecycle termination
            waveAnimation.onfinish = () => {
                traceWire.remove();
            };
        }, 160);
    }
});
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    const successMsg = document.getElementById("formSuccessMessage");

    form.addEventListener("submit", async (e) => {
        e.preventDefault(); // This stops the redirect

        const formData = new FormData(form);
        const response = await fetch(form.action, {
            method: form.method,
            body: formData,
            headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
            form.reset(); // Clear the form
            successMsg.style.display = "block"; // Show your message
            setTimeout(() => { successMsg.style.display = "none"; }, 5000); // Hide after 5 seconds
        } else {
            alert("Oops! There was a problem sending your message.");
        }
    });
});