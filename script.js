// Nav
    const links = document.querySelectorAll('.navbar a');
    const sections = document.querySelectorAll('section');
    links.forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault();
        links.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        sections.forEach(s => s.classList.remove('active'));
        document.querySelector(link.getAttribute('href')).classList.add('active');
        window.scrollTo(0,0);
      });
    });

    // FAQ toggle
    document.querySelectorAll('.faq-question').forEach(q => {
      q.addEventListener('click', () => {
        const ans = q.nextElementSibling;
        ans.style.display = ans.style.display === 'block' ? 'none' : 'block';
      });
    });

    // Contact validation
    function validateForm(){
      let email = document.getElementById('email').value;
      if(!email.includes('@')){
        alert("Please enter a valid email");
        return false;
      }
      alert("Message sent successfully!");
      return true;
    }
    // Install prompt logic
    let deferredPrompt;
    const installBtn = document.getElementById("installBtn");

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredPrompt = e;
      installBtn.style.display = "block";
    });

    installBtn.addEventListener("click", () => {
      installBtn.style.display = "none";
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((choice) => {
        if (choice.outcome === "accepted") {
          console.log("User accepted install");
        } else {
          console.log("User dismissed install");
        }
        deferredPrompt = null;
      });
    });
