const STORAGE_KEY = "dataPeserta";
const TOKEN_KEY = "token";

const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const messageElement = document.getElementById("formMessage");
const loginButton = document.getElementById("loginButton");
const buttonText = document.getElementById("buttonText");
const togglePassword = document.getElementById("togglePassword");


if (sessionStorage.getItem(TOKEN_KEY)) {
  window.location.replace("dashboard.html");
}


function periksaAkun(username, password) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const dataTersimpan = localStorage.getItem(STORAGE_KEY);

      if (!dataTersimpan) {
        resolve({
          berhasil: false,
          pesan: "Data pendaftaran belum ditemukan. Silakan daftar terlebih dahulu."
        });
        return;
      }

      try {
        const peserta = JSON.parse(dataTersimpan);

        // Username peserta ditetapkan sebagai email saat pendaftaran.
        const usernameTerdaftar = String(peserta.email || peserta.username || "")
          .trim()
          .toLowerCase();
        const passwordTerdaftar = String(peserta.password || "");

        if (
          usernameTerdaftar === username.trim().toLowerCase() &&
          passwordTerdaftar === password
        ) {
          resolve({ berhasil: true, peserta });
        } else {
          resolve({
            berhasil: false,
            pesan: "Username atau password tidak sesuai."
          });
        }
      } catch (error) {
        resolve({
          berhasil: false,
          pesan: "Data peserta tidak dapat dibaca. Silakan daftar ulang."
        });
      }
    }, 650);
  });
}

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  messageElement.textContent = "";
  messageElement.classList.remove("success");
  usernameInput.removeAttribute("aria-invalid");
  passwordInput.removeAttribute("aria-invalid");

  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  if (!username || !password) {
    messageElement.textContent = "Username dan password wajib diisi.";
    if (!username) usernameInput.setAttribute("aria-invalid", "true");
    if (!password) passwordInput.setAttribute("aria-invalid", "true");
    return;
  }

  loginButton.disabled = true;
  buttonText.textContent = "Memeriksa akun...";

  try {
    const hasil = await periksaAkun(username, password);

    if (!hasil.berhasil) {
      messageElement.textContent = hasil.pesan;
      passwordInput.setAttribute("aria-invalid", "true");
      return;
    }

    // Token ini hanya token dummy untuk memenuhi simulasi tugas.
    const tokenDummy = "languageclass-dummy-" + Date.now();
    sessionStorage.setItem(TOKEN_KEY, tokenDummy);
    sessionStorage.setItem("pesertaAktif", JSON.stringify({
      nama: hasil.peserta.nama || "",
      email: hasil.peserta.email || username,
      bahasa: hasil.peserta.bahasa || "",
      level: hasil.peserta.level || ""
    }));

    messageElement.textContent = "Login berhasil. Mengarahkan ke dashboard...";
    messageElement.classList.add("success");

    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 500);
  } catch (error) {
    messageElement.textContent = "Terjadi kesalahan saat memproses login.";
  } finally {
    loginButton.disabled = false;
    buttonText.textContent = "Masuk ke Akun";
  }
});

togglePassword.addEventListener("click", () => {
  const sedangTersembunyi = passwordInput.type === "password";
  passwordInput.type = sedangTersembunyi ? "text" : "password";
  togglePassword.textContent = sedangTersembunyi ? "Sembunyi" : "Lihat";
  togglePassword.setAttribute(
    "aria-label",
    sedangTersembunyi ? "Sembunyikan password" : "Tampilkan password"
  );
});
