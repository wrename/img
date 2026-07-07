// Interaksi JavaScript Sederhana
console.log("Aplikasi web diinisialisasi secara sempurna!");

const btn = document.getElementById("clickBtn");
btn.addEventListener("click", () => {
    console.log("Tombol berhasil disentuh!");
    btn.innerHTML = "? Berhasil Ditab! ?";
    
    // Memberikan efek animasi skala
    btn.style.transform = "scale(1.1)";
    setTimeout(() => {
        btn.style.transform = "scale(1)";
    }, 200);
});