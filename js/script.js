// Typewriter engine - reusable for any element + word list
function runTypewriter(el, words, opts = {}) {
  if (!el || !words.length) return;
  const TYPE_SPEED = opts.typeSpeed || 80, DELETE_SPEED = opts.deleteSpeed || 40,
        HOLD_TIME = opts.holdTime || 1400, GAP_TIME = opts.gapTime || 300;
  let idx = 0, charIdx = 0, deleting = false;

  function tick() {
    const current = words[idx];
    if (!deleting) {
      charIdx++;
      el.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(tick, HOLD_TIME);
        return;
      }
      setTimeout(tick, TYPE_SPEED);
    } else {
      charIdx--;
      el.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        idx = (idx + 1) % words.length;
        setTimeout(tick, GAP_TIME);
        return;
      }
      setTimeout(tick, DELETE_SPEED);
    }
  }
  tick();
}

// Hero typewriter - rotating skills
// EDIT: add/remove/edit skill labels here........................
const heroSkills = [
  'Mobile Applicaion Developer',
  'Web Application Developer',
  'IT Support Specialist',
  'Prompt Engineer'
];
runTypewriter(document.getElementById('typedSkills'), heroSkills);

// Skils_blinker section - rotating skills
// EDIT: add/remove/edit skill labels here
const skilsBlinkerList = [
  'Full-time',
'Internship',
'Freelance',
'Remote',
'Hybrid',
'On-site',
'Contract'
];
runTypewriter(document.getElementById('skilsBlinkerText'), skilsBlinkerList);

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle?.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Reveal-on-scroll (lightweight, no deps)
const revealTargets = document.querySelectorAll('.card, .timeline-item, .section-title');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'none';
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

revealTargets.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(16px)';
  el.style.transition = 'opacity .5s ease, transform .5s ease';
  io.observe(el);
});
