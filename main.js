// Activar animaciones al hacer scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
    });
}, { threshold: 0.2 });

document.querySelectorAll('.reveal').forEach(card => observer.observe(card));

// Botón de interacción
document.getElementById('loveButton').addEventListener('click', () => {
    const mensajes = [
        "¡Yeimy, eres mi canción favorita! 🎶",
        "Contigo todo es un hit, mi amor.",
        "Te quiero más de lo que Paulo quiere a sus barras.",
        "Eres el beat que le falta a mi vida."
    ];
    const aleatorio = mensajes[Math.floor(Math.random() * mensajes.length)];
    alert(aleatorio);
});
