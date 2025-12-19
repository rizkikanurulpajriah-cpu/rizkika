document.addEventListener('DOMContentLoaded', () => {
    // Interactive Age Calculation
    const birthDate = new Date('2006-03-05');
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }

    const ageDisplay = document.getElementById('age-display');
    if (ageDisplay) {
        ageDisplay.textContent = `${age} Tahun`;
    }

    // Interactive Button Effect
    const btn = document.getElementById('contact-btn');
    btn.addEventListener('click', () => {
        btn.textContent = 'Email: rizkika@example.com';
        btn.style.background = 'linear-gradient(135deg, #06b6d4, #3b82f6)';
    });

    // 3D Tilt Effect for Card (Desktop only)
    const card = document.querySelector('.profile-card');
    const container = document.querySelector('.container');

    container.addEventListener('mousemove', (e) => {
        if (window.innerWidth > 768) {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
            card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        }
    });

    container.addEventListener('mouseenter', (e) => {
        card.style.transition = 'none';
        // Pop out effect could be added here
    });

    container.addEventListener('mouseleave', (e) => {
        card.style.transition = 'all 0.5s ease';
        card.style.transform = `rotateY(0deg) rotateX(0deg)`;
    });
});
