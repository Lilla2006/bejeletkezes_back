
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

const tabLogin = document.getElementById('tab-login');
const tabRegister = document.getElementById('tab-register');
const formLogin = document.getElementById('login');
const formRegister = document.getElementById('register');

tabLogin.onclick = () => {
  tabLogin.classList.add('active');
  tabRegister.classList.remove('active');
  formLogin.classList.add('active');
  formRegister.classList.remove('active');
};
tabRegister.onclick = () => {
  tabRegister.classList.add('active');
  tabLogin.classList.remove('active');
  formRegister.classList.add('active');
  formLogin.classList.remove('active');
};

formLogin.onsubmit = e => {
  e.preventDefault();
  document.getElementById('login-email-error').textContent = '';
  document.getElementById('login-pass-error').textContent = '';
  document.getElementById('login-msg').textContent = '';

  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-pass').value;
  let ok = true;

  if(!emailRegex.test(email)) {
    document.getElementById('login-email-error').textContent = 'Érvénytelen email';
    ok = false;
  }
  if(password.length < 8) {
    document.getElementById('login-pass-error').textContent = 'Legalább 8 karakter';
    ok = false;
  }
  if(!passRegex.test(password)) {
    document.getElementById('login-pass-error').textContent = 'Nem tartalmaz nagy-és kis betűket, vagy nem tartalmaz speciális karaktereket, vagy nem tartalmaz számokat';
    ok = false;
  }
  if(ok) {
    try {
      const response = await fetch("http://localhost:3000/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });
    }
    catch(error) {
      alert("Adatok nem töltöttek fel!")
    }
    //document.getElementById('login-msg').textContent = 'Sikeres bejelentkezés';
    alert('Sikeres bejelentkezés')
  }
};

formRegister.onsubmit = e => {
  e.preventDefault();
  document.getElementById('reg-email-error').textContent = '';
  document.getElementById('reg-pass1-error').textContent = '';
  document.getElementById('reg-pass2-error').textContent = '';
  document.getElementById('reg-msg').textContent = '';

  const email = document.getElementById('reg-email').value.trim();
  const p1 = document.getElementById('reg-pass1').value;
  const p2 = document.getElementById('reg-pass2').value;
  let ok = true;

  if(!emailRegex.test(email)) {
    document.getElementById('reg-email-error').textContent = 'Érvénytelen email';
    ok = false;
  }
  if(p1.length < 8) {
    document.getElementById('reg-pass1-error').textContent = 'Legalább 8 karakter';
    ok = false;
  }
  if(!passRegex.test(pass)) {
    document.getElementById('login-pass-error').textContent = 'Nem tartalmaz nagy-és kis betűket, vagy nem tartalmaz speciális karaktereket, vagy nem tartalmaz számokat';
    ok = false;
  }
  
  if(p1 !== p2) {
    document.getElementById('reg-pass2-error').textContent = 'A két jelszó nem egyezik';
    ok = false;
  }
  if(ok) {
    document.getElementById('reg-msg').textContent = 'Sikeres regisztráció';
  }
};