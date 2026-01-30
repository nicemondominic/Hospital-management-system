function protectPage() {
  const token = localStorage.getItem("token");
  if (!token) {
    window.location.href = "/auth/login.html";
  }
}

function logout() {
  localStorage.removeItem("token");
  window.location.href = "/auth/login.html";
}
