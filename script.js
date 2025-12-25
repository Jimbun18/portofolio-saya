// --- 1. ANIMASI SCROLL (Prioritas Utama) ---
const observerOptions = { threshold: 0.1 };
const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("appear");
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in-left, .fade-in-right, .fade-in-up')
    .forEach(el => observer.observe(el));


// --- 2. VARIABEL & ELEMENT ---
const langBtn = document.getElementById('lang-btn');
const themeBtn = document.getElementById('theme-btn'); // Tombol Tema
const sloganSpan = document.querySelector(".type-effect");
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

let currentLang = 'id';
let sloganIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingTimer;

// --- 3. FITUR DARK MODE (BARU) ---
if (themeBtn) {
    const themeIcon = themeBtn.querySelector('i');
    
    themeBtn.addEventListener('click', () => {
        // Toggle class 'dark-mode' pada body
        document.body.classList.toggle('dark-mode');
        
        // Ganti Ikon (Bulan <-> Matahari)
        if(document.body.classList.contains('dark-mode')){
            themeIcon.classList.replace('bx-moon', 'bx-sun');
        } else {
            themeIcon.classList.replace('bx-sun', 'bx-moon');
        }
    });
}

// --- 4. DATA BAHASA (TRANSLATIONS) ---
const translations = {
    id: {
        nav_home: "Beranda",
        nav_about: "Tentang",
        nav_portfolio: "Proyek",
        nav_contact: "Hubungi Saya",
        hero_greet: "Halo, Saya",
        hero_role: "Mahasiswa SI & Web Developer",
        hero_desc: "Terbuka untuk peluang Junior Web Developer, Web3 Designer, atau posisi entry-level. Mari menciptakan solusi digital yang bermanfaat.",
        btn_projects: "Lihat Proyek",
        about_title: "Tentang Saya",
        about_p1: "Saya Fatahul Qorib, mahasiswa Sistem Informasi dengan minat pada pengembangan web, sistem informasi, dan Web3. Berpengalaman mengerjakan proyek aplikasi berbasis web, perancangan database, serta pembuatan prototype UI/UX yang berfokus pada kebutuhan pengguna.",
        about_p2: "Saya terbiasa bekerja secara terstruktur, mandiri, dan berorientasi solusi, serta aktif mengeksplorasi teknologi modern di bidang Web3 dan AI.",
        skills_title: "Technical Skills",
        portfolio_title: "Karya Terbaru",
        proj1_title: "Web App Absensi SMK",
        proj1_desc: "Aplikasi absensi digital sekolah. Mendukung pencatatan kehadiran siswa, pengelolaan data, dan pelaporan terstruktur untuk admin.",
        proj2_title: "Web Pembukuan Butik",
        proj2_desc: "Sistem pembukuan digital usaha butik. Mencakup pesanan custom, manajemen stok desain/bahan, hitung biaya produksi, & invoice otomatis.",
        proj3_title: "Web Satu Data Banyumas",
        proj3_desc: "Aplikasi layanan publik (Lapor Banyumas). Memungkinkan masyarakat melapor masalah wilayah dengan fitur monitoring status.",
        contact_title: "Mari Terhubung",
        contact_sub: "Tertarik bekerja sama atau berdiskusi tentang teknologi?",
        footer_copy: "&copy; 2024 Fatahul Qorib. Inovasi dalam Baris Kode."
    },
    en: {
        nav_home: "Home",
        nav_about: "About",
        nav_portfolio: "Portfolio",
        nav_contact: "Contact Me",
        hero_greet: "Hello, I am",
        hero_role: "IS Student & Web Developer",
        hero_desc: "Open for opportunities as Junior Web Developer, Web3 Designer, or entry-level tech positions. Let's create useful digital solutions.",
        btn_projects: "View Projects",
        about_title: "About Me",
        about_p1: "I am Fatahul Qorib, an Information Systems student with an interest in web development, information systems, and Web3. Experienced in working on web-based application projects, database design, and creating UI/UX prototypes focused on user needs.",
        about_p2: "I am accustomed to working structurally, independently, and solution-oriented, while actively exploring modern technologies in Web3 and AI.",
        skills_title: "Technical Skills",
        portfolio_title: "Recent Works",
        proj1_title: "SMK Attendance Web App",
        proj1_desc: "Digital school attendance application. Supports student attendance recording, data management, and structured reporting for admins.",
        proj2_title: "Boutique Digital Bookkeeping",
        proj2_desc: "Digital bookkeeping system for boutiques. Includes custom orders, design/material stock management, production cost calculation, & automated invoicing.",
        proj3_title: "Banyumas One Data Web",
        proj3_desc: "Public service application (Report Banyumas). Allows the community to report regional issues with status monitoring features.",
        contact_title: "Let's Connect",
        contact_sub: "Interested in collaborating or discussing technology?",
        footer_copy: "&copy; 2024 Fatahul Qorib. Innovation in Every Line of Code."
    }
};

const slogansID = [
    "Inovasi dalam Setiap Baris Kode.",
    "Menghubungkan Ide dengan Realitas Digital.",
    "Keahlian IT, Hasil yang Terukur.",
    "Solusi Cerdas untuk Masalah Kompleks."
];
const slogansEN = [
    "Innovation in Every Line of Code.",
    "Connecting Ideas with Digital Reality.",
    "IT Expertise, Measurable Results.",
    "Smart Solutions for Complex Problems."
];
let currentSlogans = slogansID;

// --- 5. FUNGSI TYPEWRITER ---
function typeWriter() {
    if (!sloganSpan) return;
    const currentSlogan = currentSlogans[sloganIndex];
    
    if (isDeleting) {
        sloganSpan.textContent = currentSlogan.substring(0, charIndex - 1);
        charIndex--;
    } else {
        sloganSpan.textContent = currentSlogan.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentSlogan.length) {
        typeSpeed = 2000; isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false; sloganIndex = (sloganIndex + 1) % currentSlogans.length; typeSpeed = 300;
    }
    typingTimer = setTimeout(typeWriter, typeSpeed);
}

// --- 6. FUNGSI GANTI BAHASA ---
if (langBtn) {
    langBtn.addEventListener('click', () => {
        clearTimeout(typingTimer);
        if (currentLang === 'id') {
            currentLang = 'en'; langBtn.textContent = "ID"; currentSlogans = slogansEN;
        } else {
            currentLang = 'id'; langBtn.textContent = "EN"; currentSlogans = slogansID;
        }

        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations[currentLang] && translations[currentLang][key]) {
                element.innerHTML = translations[currentLang][key];
            }
        });

        sloganSpan.textContent = ""; sloganIndex = 0; charIndex = 0; isDeleting = false;
        typeWriter(); 
    });
}

// --- 7. MENU HAMBURGER ---
if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    });
    navLinks.forEach(n => n.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
    }));
}

// --- 8. STARTUP ---
document.addEventListener('DOMContentLoaded', () => {
    typeWriter();
});

// --- 9. PARTICLES LITE (Ringan) ---
if (window.particlesJS) {
    particlesJS('particles-js', {
        "particles": {
            "number": { "value": 25, "density": { "enable": true, "value_area": 800 } },
            "color": { "value": "#3282b8" },
            "shape": { "type": "circle" },
            "opacity": { "value": 0.5, "random": false },
            "size": { "value": 3, "random": true },
            "line_linked": { "enable": true, "distance": 150, "color": "#3282b8", "opacity": 0.4, "width": 1 },
            "move": { "enable": true, "speed": 1.5 }
        },
        "interactivity": {
            "detect_on": "canvas",
            "events": { "onhover": { "enable": true, "mode": "grab" }, "onclick": { "enable": true, "mode": "push" }, "resize": true },
            "modes": { "grab": { "distance": 140, "line_linked": { "opacity": 1 } } }
        },
        "retina_detect": false
    });
}