// Navbar link active toggle saat diklik
const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach(link => {
  link.addEventListener('click', function() {
    // Hapus kelas 'active' dari semua link
    navLinks.forEach(l => l.classList.remove('active'));

    // Tambahkan kelas 'active' ke link yang diklik
    this.classList.add('active');
  });
});
