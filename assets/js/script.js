const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');

  const icon = menuToggle.querySelector('i');

  if (navMenu.classList.contains('active')) {
    icon.classList.replace('fa-bars', 'fa-xmark');
  } else {
    icon.classList.replace('fa-xmark', 'fa-bars');
  }
});

document.querySelectorAll('#navMenu a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');

    const icon = menuToggle.querySelector('i');
    icon.classList.replace('fa-xmark', 'fa-bars');
  });
});

// Mengatur tampilan halaman portofolio
const halaman = [
    "home",
    "about",
    "skills",
    "experience",
    "projects",
    "research",
    "contact"
];

function tampilkanHalaman(id) {
    halaman.forEach(function(nama) {
        const bagian = document.getElementById(nama);

        if (bagian) {
            bagian.style.display = nama === id ? "" : "none";
        }
    });
}

// Saat menu diklik
document.querySelectorAll('#navMenu a[href^="#"]').forEach(function(link) {
    link.addEventListener("click", function(e) {
        const tujuan = this.getAttribute("href").substring(1);

        if (halaman.includes(tujuan)) {
            e.preventDefault();
            tampilkanHalaman(tujuan);
        }
    });
});

// Saat website pertama kali dibuka
tampilkanHalaman("home");
