function login() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const msg = document.getElementById("msg");

  msg.innerText = "";

  if (!email || !password) {
    msg.innerText = "Please fill all fields";
    return;
  }

  fetch("/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, password })
  })
  .then(res => res.json())
  .then(data => {
    if (data.token) {
      localStorage.setItem("token", data.token);

      if (data.role === "admin") {
        window.location.href = "/admin/dashboard.html";
      } else if (data.role === "doctor") {
        window.location.href = "/doctor/dashboard.html";
      } else if (data.role === "patient") {
        window.location.href = "/patient/dashboard.html";
      }
    } else {
      msg.innerText = data.message || "Login failed";
    }
  })
  .catch(() => {
    msg.innerText = "Server error. Try again.";
  });
}
