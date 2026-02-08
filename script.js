document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById("message");
  if (!container) return;

  // Build two lines: "Happy Birthday" and "Yolanda!" with per-letter spans
  const lines = ["Happy Birthday", "Yolanda!"];
  lines.forEach((lineText) => {
    const line = document.createElement('span');
    line.className = 'line';
    line.setAttribute('aria-hidden','true');
    lineText.split('').forEach((char) => {
      const span = document.createElement('span');
      span.classList.add('letter');
      span.textContent = char === ' ' ? '\u00A0' : char;
      line.appendChild(span);
    });
    container.appendChild(line);
  });

  // No automatic scrolling. Keep the heading visible after bounce.
  // Compact the header when user scrolls so gallery becomes visible beneath it.
  const hero = document.querySelector('.hero');
  const getThreshold = () => hero ? Math.max(40, Math.round(hero.getBoundingClientRect().height * 0.12)) : 60;
  let threshold = getThreshold();

  const onScroll = () => {
    const y = window.scrollY || window.pageYOffset;
    if (!hero) return;
    if (y > threshold) hero.classList.add('compact'); else hero.classList.remove('compact');
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => { threshold = getThreshold(); }, { passive: true });
  // Run once to ensure correct state if the page is already scrolled
  onScroll();
});
