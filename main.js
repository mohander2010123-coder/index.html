document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const msg = document.getElementById("msg");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("username").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    if (!employees[username]) {
      msg.textContent = "اسم المستخدم غير موجود.";
      return;
    }

    if (employees[username].password !== password) {
      msg.textContent = "كلمة المرور خاطئة.";
      return;
    }

    sessionStorage.setItem("loggedUser", username);
    window.location.href = "dashboard.html";
  });
});