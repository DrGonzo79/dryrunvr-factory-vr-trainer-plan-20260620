const cards = document.querySelectorAll('.card');
cards.forEach((card, i) => {
  card.animate([
    { transform: 'translateY(12px)', opacity: .3 },
    { transform: 'translateY(0)', opacity: 1 }
  ], { duration: 520 + i * 120, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' });
});

const statusEl = document.querySelector('.status strong');
const steps = ['Voltage test required', 'Apply lock + tag', 'Confirm supervisor sign-off', 'Safe maintenance window'];
let n = 0;
setInterval(() => {
  n = (n + 1) % steps.length;
  statusEl.textContent = steps[n];
}, 2200);
