const toggleTheme = document.getElementById('toggleTheme');
const html = document.documentElement;
// univerzalni L/D mode
if (toggleTheme) {
  toggleTheme.addEventListener('click', () => {
    const current = html.getAttribute('data-bs-theme');
    const newTheme = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-bs-theme', newTheme);
    toggleTheme.innerHTML = newTheme === 'dark'
      ? '<i class="fas fa-moon"></i>'
      : '<i class="fas fa-sun"></i>';
  });
}

// za chatbox
const chatForm = document.getElementById('chatForm');
const chatBox = document.getElementById('chat-box');
const messageInput = document.getElementById('messageInput');

if (chatForm && chatBox && messageInput) {
  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const messageText = messageInput.value.trim();

    if (!messageText) {
      alert('Molimo unesite poruku prije slanja.');
      return;
    }

    const bubble = document.createElement('div');
    bubble.classList.add('message', 'me');
    bubble.textContent = messageText;
    chatBox.appendChild(bubble);
    chatBox.scrollTop = chatBox.scrollHeight;

    messageInput.value = '';
    messageInput.focus();

    setTimeout(() => {
      const reply = document.createElement('div');
      reply.classList.add('message', 'other');
      reply.textContent = "Odgovor na: " + messageText;
      chatBox.appendChild(reply);
      chatBox.scrollTop = chatBox.scrollHeight;
    }, 1000);
  });
}

// za login html
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const username = document.getElementById('username');
    const password = document.getElementById('password');
    let valid = true;

    [username, password].forEach(input => {
      if (!input.value.trim()) {
        input.classList.add('is-invalid');
        valid = false;
      } else {
        input.classList.remove('is-invalid');
      }
    });

    if (!valid) {
      alert("Molimo unesite korisničko ime i lozinku.");
    } else {
      window.location.href = "search.html";
    }
  });

  const forgotPassword = document.getElementById('forgotPassword');
  if (forgotPassword) {
    forgotPassword.addEventListener('click', () => {
      alert("Funkcionalnost za oporavak lozinke još nije implementirana.");
    });
  }
}

// za register html
const registerForm = document.getElementById('registerForm');
if (registerForm) {
  registerForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const fields = ['firstname', 'lastname', 'email', 'phone', 'username', 'password'];
    let valid = true;

    fields.forEach(id => {
      const input = document.getElementById(id);
      if (!input.checkValidity()) {
        input.classList.add('is-invalid');
        valid = false;
      } else {
        input.classList.remove('is-invalid');
      }
    });

    if (!valid) {
      alert("Molimo ispunite sva polja ispravno.");
    } else {
      window.location.href = "search.html";
    }
  });
}
