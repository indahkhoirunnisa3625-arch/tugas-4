document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Inisialisasi Animasi AOS
    AOS.init({
        duration: 1000,
        once: true,
        easing: 'ease-out-back',
        offset: 120
    });

    // 2. Efek Scroll pada Navbar
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            navbar.classList.add('nav-scrolled');
        } else {
            navbar.classList.remove('nav-scrolled');
        }
    });

    // 3. Simple Click Effect untuk Tombol
    const buttons = document.querySelectorAll('.btn-shop');
    buttons.forEach(btn => {
        btn.addEventListener('mousedown', () => {
            btn.style.transform = 'scale(0.95)';
        });
        btn.addEventListener('mouseup', () => {
            btn.style.transform = 'scale(1.05)';
        });
    });

});

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Animasi muncul pertama kali (Fade In Up)
    gsap.from(".shake-card", {
        duration: 1.2,
        y: 60,
        opacity: 0,
        stagger: 0.2,
        ease: "power4.out"
    });

    // 2. Animasi melayang pada gambar minuman (Looping)
    gsap.to(".floating-anim", {
        y: -20,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.15
    });

    // 3. Efek 3D Tilt saat mouse digerakkan di atas kartu
    const cards = document.querySelectorAll('.shake-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // posisi x di dalam kartu
            const y = e.clientY - rect.top;  // posisi y di dalam kartu
            
            // Hitung derajat kemiringan (max 10 derajat)
            const xRotation = ((y / rect.height) - 0.5) * -15;
            const yRotation = ((x / rect.width) - 0.5) * 15;

            gsap.to(card, {
                rotationX: xRotation,
                rotationY: yRotation,
                transformPerspective: 1000,
                scale: 1.03,
                duration: 0.4,
                ease: "power2.out"
            });
        });

        // Kembalikan ke posisi semula saat mouse keluar
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                rotationX: 0,
                rotationY: 0,
                scale: 1,
                duration: 0.6,
                ease: "power4.out"
            });
        });
    });
});


document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Animasi Reveal (Muncul saat di-scroll)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));

    // 2. Animasi Interaktif 3D Tilt (Mengikuti Mouse)
    const cards = document.querySelectorAll('.card-inner');
    
    cards.forEach(card => {
        const wrapper = card.parentElement;

        wrapper.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            
            // Hitung posisi mouse relatif terhadap kartu
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Hitung derajat rotasi (semakin besar pembagi, semakin halus efeknya)
            const rotateX = (y - centerY) / 12;
            const rotateY = (centerX - x) / 12;
            
            // Terapkan transformasi
            card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
        });
        
        // Kembalikan ke posisi semula saat mouse keluar
        wrapper.addEventListener('mouseleave', () => {
            card.style.transform = `rotateX(0deg) rotateY(0deg) scale(1)`;
        });
    });
});


document.addEventListener('DOMContentLoaded', () => {
    // 1. Kesan Kemunculan (Staggered Reveal)
    const columns = document.querySelectorAll('.footer-column');
    
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Memberikan delay sedikit antara setiap kolom
                setTimeout(() => {
                    entry.target.classList.add('active');
                }, index * 150);
            }
        });
    }, observerOptions);

    columns.forEach(col => observer.observe(col));

    // 2. Animasi Klik pada Pautan
    const links = document.querySelectorAll('.footer-link, .bottom-bar a');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            // Memberikan sedikit kesan "bounce" apabila diklik
            this.style.transform = 'scale(0.9)';
            setTimeout(() => {
                this.style.transform = '';
            }, 100);
        });
    });
});