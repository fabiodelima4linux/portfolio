const navLinks = document.querySelectorAll(".nav-links a");
    const sections = document.querySelectorAll("main section[id]");

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
          });
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });

    sections.forEach((section) => observer.observe(section));

    document.getElementById("themeToggle").addEventListener("click", function () {
      document.body.classList.toggle("light-mode");
      const light = document.body.classList.contains("light-mode");
      this.textContent = light ? "☾ Tema escuro" : "☼ Tema claro";
      this.setAttribute("aria-label", light ? "Ativar tema escuro" : "Ativar tema claro");
    });

    document.getElementById("contactForm").addEventListener("submit", function (event) {
      event.preventDefault();

      const email = document.getElementById("email").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const message = document.getElementById("message").value.trim();
      const status = document.getElementById("formStatus");

      if (email !== "" && phone !== "" && message !== "") {
        alert("Mensagem enviada com sucesso!");
        status.textContent = "Mensagem enviada com sucesso! (Demonstração: nenhum dado foi transmitido.)";
        status.style.color = "#88e0ad";
        this.reset();
      } else {
        alert("Por favor, preencha todos os campos.");
        status.textContent = "Preencha o e-mail, o telefone e a mensagem.";
        status.style.color = "#ffc7c7";
      }
    });

    document.getElementById("year").textContent = new Date().getFullYear();