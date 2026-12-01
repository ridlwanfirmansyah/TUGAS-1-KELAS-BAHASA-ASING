// Proteksi sederhana untuk simulasi login sisi browser.
const token = sessionStorage.getItem("token");
const storedParticipant = sessionStorage.getItem("pesertaAktif");

if (!token || !storedParticipant) {
  alert("Silakan login terlebih dahulu untuk membuka dashboard.");
  window.location.replace("login.html");
} else {
  try {
    const peserta = JSON.parse(storedParticipant);
    const nama = peserta.nama || "Peserta";
    document.getElementById("namaPeserta").textContent = nama;
    document.getElementById("namaProfil").textContent = nama;
    document.getElementById("inisialPeserta").textContent = nama.trim().charAt(0).toUpperCase() || "P";
    document.getElementById("emailPeserta").textContent = peserta.email || peserta.username || "Email tidak tersedia";
    document.getElementById("whatsappPeserta").textContent = peserta.whatsapp || "Belum diisi";
    document.getElementById("bahasaPeserta").textContent = peserta.bahasa || "Belum dipilih";
    document.getElementById("levelPeserta").textContent = peserta.level || "Tingkat belum dipilih";
  } catch (error) {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("pesertaAktif");
    window.location.replace("login.html");
  }
}

document.getElementById("logoutButton").addEventListener("click", () => {
  sessionStorage.removeItem("token");
  sessionStorage.removeItem("pesertaAktif");
  window.location.replace("login.html");
});
