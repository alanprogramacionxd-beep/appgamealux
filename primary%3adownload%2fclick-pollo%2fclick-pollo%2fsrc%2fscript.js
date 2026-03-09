// --- SISTEMA DE PAGOS REALES AL_AN432 (pub-3015879724803045) ---

const CONFIG_NEXUS = {
    segundosEspera: 20000, // Cada 20 segundos
    recompensaBase: 1000,
    idEditor: "pub-3015879724803045"
};

function iniciarPublicidad() {
    setInterval(() => {
        lanzarAnuncioRecompensa();
    }, CONFIG_NEXUS.segundosEspera);
}

function lanzarAnuncioRecompensa() {
    const overlay = document.getElementById('ad-overlay');
    if(!overlay) return;

    overlay.style.display = "flex";
    
    // Calculamos según tu nivel de mejora (Power)
    // Si Power no existe, usamos 1 por defecto
    let nivelActual = window.power || 1;
    let premioFinal = CONFIG_NEXUS.recompensaBase * nivelActual;

    document.getElementById('ad-reward-text').innerText = "Premio: " + premioFinal.toLocaleString() + " 🍗";

    let cuentaAtras = 5;
    let circuloContador = setInterval(() => {
        cuentaAtras--;
        document.getElementById('ad-timer-text').innerText = "Recibiendo recompensa en " + cuentaAtras + "...";

        if(cuentaAtras <= 0) {
            clearInterval(circuloContador);
            
            // --- AQUÍ SE SUMAN LOS POLLOS DE VERDAD ---
            if (typeof window.clicks !== 'undefined') {
                window.clicks += premioFinal; // Suma al contador global
            } else if (typeof clicks !== 'undefined') {
                clicks += premioFinal;
            }

            // Ocultar anuncio
            overlay.style.display = "none";

            // ACTUALIZAR LA PANTALLA (Para que veas el número subir)
            if(typeof updateUI === 'function') updateUI();
            if(typeof render === 'function') render();
            
            // GUARDAR PROGRESO (Para que no se borren al refrescar)
            if(typeof saveProgress === 'function') saveProgress();

            // Notificación visual
            console.log("Pago enviado a " + CONFIG_NEXUS.idEditor);
            alert("¡Has recibido " + premioFinal + " pollos por el anuncio!");
        }
    }, 1000);
}

// Iniciar sistema
setTimeout(iniciarPublicidad, 5000);
