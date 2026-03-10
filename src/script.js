

// Simulation Logic
function simulate(type) {
    const heart = document.getElementById('icon-heart');
    const eye = document.getElementById('icon-eye');
    const lung = document.getElementById('icon-lung');
    const stomach = document.getElementById('icon-stomach');
    
    const dHeart = document.getElementById('desc-heart');
    const dEye = document.getElementById('desc-eye');
    const dLung = document.getElementById('desc-lung');
    const dStomach = document.getElementById('desc-stomach');
    
    const status = document.getElementById('sim-status');
    status.style.opacity = '1';

    if (type === 'simpatis') {
        status.innerText = "Saraf Simpatis Aktif: Fight or Flight!";
        status.className = "mt-10 text-center text-xl font-bold text-red-500";
        
        heart.style.animation = "heartbeat 0.3s infinite";
        eye.style.transform = "scale(1.5)";
        lung.style.animation = "pulse 0.5s infinite";
        stomach.style.filter = "grayscale(1) opacity(0.5)";
        
        dHeart.innerText = "Berdetak Kencang";
        dEye.innerText = "Pupil Melebar";
        dLung.innerText = "Napas Cepat";
        dStomach.innerText = "Pencernaan Terhenti";
    } else {
        status.innerText = "Saraf Parasimpatis Aktif: Rest and Digest.";
        status.className = "mt-10 text-center text-xl font-bold text-teal-400";
        
        heart.style.animation = "heartbeat 1.5s infinite";
        eye.style.transform = "scale(0.8)";
        lung.style.animation = "pulse 3s infinite";
        stomach.style.filter = "grayscale(0) opacity(1)";
        
        dHeart.innerText = "Berdetak Melambat";
        dEye.innerText = "Pupil Mengecil";
        dLung.innerText = "Napas Teratur";
        dStomach.innerText = "Pencernaan Aktif";
    }
}

// Add CSS keyframes dynamically
const style = document.createElement('style');
style.innerHTML = `
@keyframes heartbeat {
    0% { transform: scale(1); }
    50% { transform: scale(1.2); }
    100% { transform: scale(1); }
}
@keyframes pulse {
    0% { transform: translateY(0); }
    50% { transform: translateY(-5px); }
    100% { transform: translateY(0); }
}
`;
// Initialize everything
window.onload = () => {
    // Other initializations if any
};
