const DEMO_ACCOUNTS = {
  "5025211001": {
    password: "mahasiswa123",
    nama:     "Ahmad Rizky Pratama",
    dept:     "Teknik Informatika",
    angkatan: "2021",
    sks:      20,
    ipk:      3.85,
    matkul:   6,
  },
  "5025211002": {
    password: "its2024",
    nama:     "Siti Nur Rahmawati",
    dept:     "Teknik Elektro",
    angkatan: "2021",
    sks:      18,
    ipk:      3.62,
    matkul:   5,
  },
  "5025221010": {
    password: "hello123",
    nama:     "Budi Santoso",
    dept:     "Teknik Sipil",
    angkatan: "2022",
    sks:      22,
    ipk:      3.47,
    matkul:   7,
  },
};

const pageLogin     = document.getElementById("page-login");
const pageDash      = document.getElementById("page-dashboard");
const formLogin     = document.getElementById("form-login");
const inpNRP        = document.getElementById("nrp");
const inpPass       = document.getElementById("password");
const alertError    = document.getElementById("alert-error");
const errorMsg      = document.getElementById("error-msg");
const btnLogin      = document.getElementById("btn-login");
const btnText       = document.getElementById("btn-text");
const btnSpinner    = document.getElementById("btn-spinner");
const btnLogout     = document.getElementById("btn-logout");
const togglePass    = document.getElementById("toggle-pass");
const eyeIcon       = document.getElementById("eye-icon");

togglePass.addEventListener("click", () => {
  const isText = inpPass.type === "text";
  inpPass.type = isText ? "password" : "text";
  eyeIcon.className = isText ? "bi bi-eye" : "bi bi-eye-slash";
});

inpNRP.addEventListener("input", () => {
  inpNRP.value = inpNRP.value.replace(/\D/g, "");
});

formLogin.addEventListener("submit", (e) => {
  e.preventDefault();
  hideError();

  const nrp  = inpNRP.value.trim();
  const pass = inpPass.value.trim();

  if (!nrp || !pass) {
    showError("NRP dan kata sandi tidak boleh kosong.");
    return;
  }

  setLoading(true);

  setTimeout(() => {
    const user = DEMO_ACCOUNTS[nrp];

    if (!user || user.password !== pass) {
      setLoading(false);
      showError("NRP atau kata sandi salah. Periksa kembali data Anda.");
      return;
    }

    setLoading(false);
    openDashboard(nrp, user);
  }, 600);
});

function openDashboard(nrp, user) {
  document.getElementById("dash-name").textContent = user.nama.split(" ")[0];
  document.getElementById("d-nrp").textContent      = nrp;
  document.getElementById("d-nama").textContent     = user.nama;
  document.getElementById("d-dept").textContent     = user.dept;
  document.getElementById("d-angkatan").textContent = user.angkatan;
  document.getElementById("d-sks").textContent      = user.sks;
  document.getElementById("d-ipk").textContent      = user.ipk.toFixed(2);
  document.getElementById("d-matkul").textContent   = user.matkul;

  const now = new Date();
  document.getElementById("login-time").textContent =
    now.toLocaleDateString("id-ID", { weekday:"long", day:"numeric", month:"long", year:"numeric" }) +
    " · " + now.toLocaleTimeString("id-ID", { hour:"2-digit", minute:"2-digit" });

  pageLogin.classList.remove("active");
  pageDash.classList.add("active");
  window.scrollTo(0, 0);
}

btnLogout.addEventListener("click", () => {
  pageDash.classList.remove("active");
  pageLogin.classList.add("active");

  formLogin.reset();
  hideError();
  window.scrollTo(0, 0);
});

function setLoading(state) {
  btnLogin.disabled    = state;
  btnText.textContent  = state ? "Memverifikasi..." : "Masuk";
  btnSpinner.classList.toggle("d-none", !state);
}

function showError(msg) {
  errorMsg.textContent = msg;
  alertError.classList.remove("d-none");
  alertError.classList.add("d-flex");
  inpNRP.classList.add("is-invalid");
  inpPass.classList.add("is-invalid");
}

function hideError() {
  alertError.classList.add("d-none");
  alertError.classList.remove("d-flex");
  inpNRP.classList.remove("is-invalid");
  inpPass.classList.remove("is-invalid");
}

[inpNRP, inpPass].forEach(el => el.addEventListener("input", hideError));
