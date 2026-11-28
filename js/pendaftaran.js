const registrationForm = document.getElementById("registrationForm");
const formMessage = document.getElementById("formMessage");
const submitButton = document.getElementById("submitButton");

function setError(fieldId, message) {
  const errorElement = document.getElementById(`${fieldId}Error`);
  if (errorElement) errorElement.textContent = message;
}

function clearErrors() {
  ["nama", "email", "whatsapp", "bahasa", "level", "password", "konfirmasiPassword", "persetujuan"]
    .forEach((field) => setError(field, ""));
  formMessage.textContent = "";
  formMessage.className = "form-message";
}

function validateForm(data) {
  let valid = true;

  if (data.nama.trim().length < 3) {
    setError("nama", "Nama minimal 3 karakter.");
    valid = false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(data.email)) {
    setError("email", "Masukkan alamat email yang valid.");
    valid = false;
  }

  const phoneDigits = data.whatsapp.replace(/\D/g, "");
  if (phoneDigits.length < 9 || phoneDigits.length > 15) {
    setError("whatsapp", "Nomor WhatsApp harus berisi 9–15 digit.");
    valid = false;
  }

  if (!data.bahasa) {
    setError("bahasa", "Silakan pilih bahasa.");
    valid = false;
  }

  if (!data.level) {
    setError("level", "Silakan pilih tingkat kemampuan.");
    valid = false;
  }

  if (data.password.length < 6) {
    setError("password", "Password minimal 6 karakter.");
    valid = false;
  }

  if (data.konfirmasiPassword !== data.password) {
    setError("konfirmasiPassword", "Konfirmasi password tidak sama.");
    valid = false;
  }

  if (!data.persetujuan) {
    setError("persetujuan", "Persetujuan wajib dicentang.");
    valid = false;
  }

  return valid;
}

registrationForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearErrors();

  const data = {
    nama: document.getElementById("nama").value.trim(),
    email: document.getElementById("email").value.trim().toLowerCase(),
    whatsapp: document.getElementById("whatsapp").value.trim(),
    bahasa: document.getElementById("bahasa").value,
    level: document.getElementById("level").value,
    password: document.getElementById("password").value,
    konfirmasiPassword: document.getElementById("konfirmasiPassword").value,
    persetujuan: document.getElementById("persetujuan").checked
  };

  if (!validateForm(data)) {
    formMessage.textContent = "Periksa kembali data yang masih belum sesuai.";
    formMessage.classList.add("error");
    return;
  }

  submitButton.disabled = true;
  submitButton.querySelector("span").textContent = "Menyimpan data...";

  // Simulasi proses penyimpanan secara asynchronous untuk tugas.
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Format objek disesuaikan dengan data yang dibaca oleh login.js.
  // Satu akun demo disimpan pada browser ini.
  const peserta = {
    nama: data.nama,
    email: data.email,
    username: data.email,
    whatsapp: data.whatsapp,
    bahasa: data.bahasa,
    level: data.level,
    password: data.password,
    tanggalDaftar: new Date().toISOString()
  };

  try {
    localStorage.setItem("dataPeserta", JSON.stringify(peserta));
    formMessage.textContent = "Pendaftaran berhasil! Mengarahkan ke halaman login...";
    formMessage.classList.add("success");
    registrationForm.reset();

    setTimeout(() => {
      window.location.href = "login.html";
    }, 900);
  } catch (error) {
    formMessage.textContent = "Data tidak dapat disimpan. Periksa pengaturan browser.";
    formMessage.classList.add("error");
    submitButton.disabled = false;
    submitButton.querySelector("span").textContent = "Daftar sekarang";
  }
});

document.querySelectorAll(".show-password").forEach((button) => {
  button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.target);
    const isPassword = input.type === "password";
    input.type = isPassword ? "text" : "password";
    button.textContent = isPassword ? "Sembunyi" : "Lihat";
    button.setAttribute("aria-label", isPassword ? "Sembunyikan password" : "Tampilkan password");
  });
});
