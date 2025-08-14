document.addEventListener("DOMContentLoaded", () => {
  const registerForm = document.querySelector("#register-form");
  const loginForm = document.querySelector("#login-form");

  // Registration logic
  if (registerForm) {
    registerForm.addEventListener("submit", async function(e) {
      e.preventDefault();

      const username = document.getElementById("username").value;
      const email = document.getElementById("email").value;
      const fullName = document.getElementById("fullName").value;
      const password = document.getElementById("password").value;
      const userType = document.getElementById("userType").value;

      if (!username || !email || !fullName || !password || !userType) {
        alert("Por favor completa todos los campos.");
        return;
      }

      try {
        const response = await fetch("http://localhost:3000/api/auth/register", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ username, email, fullName, password, userType })
        });

        const data = await response.json();

        if (data.success) {
          window.location.href = "index1.html"; // Redirigir a index1.html
        } else {
          alert(data.message); // Mostrar mensaje de error
        }
      } catch (error) {
        console.error("Error en la solicitud:", error);
        alert("Hubo un problema al registrar. Inténtalo de nuevo.");
      }
    });
  }

  // Login logic
  if (loginForm) {
    loginForm.addEventListener("submit", async function(e) {
      e.preventDefault();

      const username = document.getElementById("usuario").value;
      const password = document.getElementById("contrasena").value;

      if (!username || !password) {
        alert("Por favor completa todos los campos.");
        return;
      }

      try {
        const response = await fetch("http://localhost:3000/api/auth/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (data.success) {
          window.location.href = "index1.html"; // Redirigir a index1.html
        } else {
          alert(data.message); // Mostrar mensaje de error
        }
      } catch (error) {
        console.error("Error en la solicitud:", error);
        alert("Hubo un problema al iniciar sesión. Inténtalo de nuevo.");
      }
    });
  }
});
