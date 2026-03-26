const typingTarget = document.getElementById("typingText");
const EMAILJS_CONFIG = {
  publicKey: "YOUR_EMAILJS_PUBLIC_KEY",
  serviceId: "YOUR_EMAILJS_SERVICE_ID",
  templateId: "YOUR_EMAILJS_TEMPLATE_ID"
};

const phrases = [
  "Aspiring Software Developer | Python | Web Developer",
  "Building practical and clean software solutions"
];

let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  const currentPhrase = phrases[phraseIndex];
  if (!deleting) {
    typingTarget.textContent = currentPhrase.slice(0, charIndex + 1);
    charIndex += 1;
    if (charIndex === currentPhrase.length) {
      deleting = true;
      setTimeout(typeLoop, 1200);
      return;
    }
  } else {
    typingTarget.textContent = currentPhrase.slice(0, charIndex - 1);
    charIndex -= 1;
    if (charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }

  const speed = deleting ? 34 : 58;
  setTimeout(typeLoop, speed);
}

function setScrollProgress() {
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
  const width = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  document.getElementById("scrollProgress").style.width = `${width}%`;
}

function handleMobileNav() {
  const menuBtn = document.getElementById("menuBtn");
  const links = document.getElementById("navLinks");

  menuBtn.addEventListener("click", () => {
    links.classList.toggle("open");
  });

  links.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => links.classList.remove("open"));
  });
}

function setupProfileFallback() {
  const profileImage = document.getElementById("profileImage");
  const fallback = document.getElementById("avatarFallback");

  fallback.style.display = "none";
  profileImage.addEventListener("error", () => {
    profileImage.style.display = "none";
    fallback.style.display = "grid";
  });
}

function setupEmailForm() {
  const form = document.getElementById("contactForm");
  const sendBtn = document.getElementById("sendBtn");
  const status = document.getElementById("formStatus");
  if (!form || !sendBtn || !status) return;

  const notConfigured =
    Object.values(EMAILJS_CONFIG).some((value) => value.startsWith("YOUR_"));

  if (window.emailjs && !notConfigured) {
    window.emailjs.init({ publicKey: EMAILJS_CONFIG.publicKey });
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!window.emailjs || notConfigured) {
      status.textContent =
        "Email service is not configured yet. Add your EmailJS keys in script.js.";
      return;
    }

    const templateParams = {
      from_name: document.getElementById("name").value.trim(),
      from_email: document.getElementById("email").value.trim(),
      message: document.getElementById("message").value.trim(),
      to_name: "ALLAN ANTO A"
    };

    sendBtn.disabled = true;
    sendBtn.textContent = "Sending...";
    status.textContent = "Sending your message...";

    try {
      await window.emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        templateParams
      );
      status.textContent = "Message sent successfully. I will get back to you soon.";
      form.reset();
    } catch (error) {
      status.textContent = "Could not send message now. Please try again later.";
    } finally {
      sendBtn.disabled = false;
      sendBtn.textContent = "Send Message";
    }
  });
}

window.addEventListener("scroll", setScrollProgress);
window.addEventListener("load", () => {
  setScrollProgress();
  typeLoop();
  handleMobileNav();
  setupProfileFallback();
  setupEmailForm();

  if (window.AOS) {
    AOS.init({ once: true, duration: 900, easing: "ease-out-cubic" });
  }

  document.getElementById("year").textContent = String(new Date().getFullYear());
});
