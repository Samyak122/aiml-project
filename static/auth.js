const API = location.port === '5000' ? '' : `http://${location.hostname}:5000`;
const COPY = {
  en: {
    loginTitle:'Sign in | CropGuard',registerPageTitle:'Create account | CropGuard',
    signInTitle:'Sign in',signInLead:'Sign in to use CropGuard tools and view your scan history.',mobileLabel:'Mobile number',
    passwordLabel:'Password',signInButton:'Sign in',noAccount:'New to CropGuard?',registerLink:'Create an account',
    registerTitle:'Create your account',registerLead:'Enter your details to create a CropGuard account.',
    nameLabel:'Full name',birthDateLabel:'Date of birth',createAccount:'Create account',haveAccount:'Already registered?',
    signInLink:'Sign in',privacyNotice:'CropGuard does not ask for or store Aadhaar numbers. Your mobile number is used for account access.',
    homeLink:'Back to home',nightMode:'Night mode',dayMode:'Day mode',accountReady:'Account created. Opening CropGuard...',
    requestFailed:'Could not complete the request. Please try again.',
    passwordLength:'Use a password with at least 12 characters.'
  },
  mr: {
    loginTitle:'साइन इन | क्रॉपगार्ड',registerPageTitle:'खाते तयार करा | क्रॉपगार्ड',
    signInTitle:'साइन इन',signInLead:'क्रॉपगार्डची साधने वापरण्यासाठी आणि तपासणीचा इतिहास पाहण्यासाठी साइन इन करा.',
    mobileLabel:'मोबाइल क्रमांक',passwordLabel:'पासवर्ड',signInButton:'साइन इन',noAccount:'क्रॉपगार्डवर नवीन आहात?',
    registerLink:'खाते तयार करा',registerTitle:'तुमचे खाते तयार करा',
    registerLead:'क्रॉपगार्ड खाते तयार करण्यासाठी तुमची माहिती भरा.',
    nameLabel:'पूर्ण नाव',birthDateLabel:'जन्मतारीख',createAccount:'खाते तयार करा',haveAccount:'आधीच नोंदणी केली आहे?',
    signInLink:'साइन इन',privacyNotice:'क्रॉपगार्ड आधार क्रमांक मागत किंवा साठवत नाही. खाते वापरण्यासाठी तुमचा मोबाइल क्रमांक वापरला जातो.',
    homeLink:'मुख्यपृष्ठावर परत जा',nightMode:'रात्रीची थीम',dayMode:'दिवसाची थीम',
    accountReady:'खाते तयार झाले. क्रॉपगार्ड उघडत आहे...',
    requestFailed:'विनंती पूर्ण झाली नाही. कृपया पुन्हा प्रयत्न करा.',passwordLength:'किमान १२ अक्षरांचा पासवर्ड वापरा.'
  }
};
let language = localStorage.getItem('cg-lang') === 'mr' ? 'mr' : 'en';
let theme = localStorage.getItem('cg-theme') === 'night' ? 'night' : 'day';
const text = key => COPY[language][key] || COPY.en[key] || key;
const message = value => { document.getElementById('auth-message').textContent = value; };
const errorText = error => {
  const value = error.message || text('requestFailed');
  if (language !== 'mr') return value;
  if (value.includes('already registered')) return 'हा मोबाइल क्रमांक आधीच नोंदणीकृत आहे. साइन इन करा.';
  if (value.includes('Too many')) return 'खूप प्रयत्न झाले. थोड्या वेळाने पुन्हा प्रयत्न करा.';
  if (value.includes('password')) return 'पासवर्ड तपासा आणि किमान १२ अक्षरे वापरा.';
  if (value.includes('mobile number or password')) return 'मोबाइल क्रमांक किंवा पासवर्ड चुकीचा आहे.';
  if (value.includes('date of birth')) return 'वैध जन्मतारीख भरा.';
  if (value.includes('mobile number')) return 'वैध भारतीय मोबाइल क्रमांक भरा.';
  return value;
};
const safeNext = () => {
  const allowed = new Set(['/','/detect.html','/dashboard.html','/model.html','/about.html']);
  const requested = new URLSearchParams(location.search).get('next');
  return allowed.has(requested) ? requested : '/detect.html';
};
const withNext = filename => `${filename}?next=${encodeURIComponent(safeNext())}`;
const applyLanguage = () => {
  document.documentElement.lang = language;
  document.title = text(document.body.dataset.authPage === 'login' ? 'loginTitle' : 'registerPageTitle');
  document.querySelectorAll('[data-auth-i18n]').forEach(element => {
    element.textContent = text(element.dataset.authI18n);
  });
  document.getElementById('auth-language').value = language;
  document.getElementById('auth-theme').textContent = text(theme === 'day' ? 'nightMode' : 'dayMode');
};
const post = async (path, body) => {
  const response = await fetch(`${API}${path}`, {
    method:'POST',
    credentials:'include',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify(body)
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || text('requestFailed'));
  return data;
};
const registerLink = document.getElementById('register-link');
if (registerLink) registerLink.href = withNext('register.html');
const loginLink = document.getElementById('login-link');
if (loginLink) loginLink.href = withNext('login.html');
document.getElementById('auth-language').addEventListener('change', event => {
  language = event.target.value === 'mr' ? 'mr' : 'en';
  localStorage.setItem('cg-lang', language);
  applyLanguage();
});
document.getElementById('auth-theme').addEventListener('click', () => {
  theme = theme === 'day' ? 'night' : 'day';
  localStorage.setItem('cg-theme', theme);
  document.body.dataset.theme = theme;
  applyLanguage();
});
document.body.dataset.theme = theme;
applyLanguage();

if (document.body.dataset.authPage === 'login') {
  document.getElementById('login-form').addEventListener('submit', async event => {
    event.preventDefault();
    const button = event.currentTarget.querySelector('button[type="submit"]');
    button.disabled = true;
    try {
      await post('/api/auth/login', {
        mobile:document.getElementById('login-mobile').value,
        password:document.getElementById('login-password').value
      });
      location.replace(safeNext());
    } catch (error) {
      message(errorText(error));
    } finally {
      button.disabled = false;
    }
  });
}

if (document.body.dataset.authPage === 'register') {
  const form = document.getElementById('register-form');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const button = form.querySelector('button[type="submit"]');
    if (document.getElementById('register-password').value.length < 12) {
      message(text('passwordLength'));
      return;
    }
    button.disabled = true;
    try {
      await post('/api/auth/register', {
        name:document.getElementById('register-name').value,
        birth_date:document.getElementById('register-birth-date').value,
        mobile:document.getElementById('register-mobile').value,
        password:document.getElementById('register-password').value
      });
      message(text('accountReady'));
      location.replace(safeNext());
    } catch (error) {
      message(errorText(error));
    } finally {
      button.disabled = false;
    }
  });
}
