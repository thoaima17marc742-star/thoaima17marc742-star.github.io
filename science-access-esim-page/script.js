const animeApi = window.anime || window.animejs;
const revealNodes = document.querySelectorAll(".reveal");

if (!animeApi) {
  revealNodes.forEach((node) => {
    node.style.opacity = "1";
    node.style.transform = "none";
  });
} else {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animeApi.animate(entry.target, {
        opacity: [0, 1],
        translateY: [18, 0],
        duration: 780,
        ease: "out(4)"
      });
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.14 });

  revealNodes.forEach((node) => observer.observe(node));

  animeApi.animate(".hero-shot-main", {
    translateY: [0, -6, 0],
    duration: 3600,
    ease: "inOutSine",
    loop: true
  });

  animeApi.animate(".signal-card", {
    boxShadow: [
      "0 0 0 rgba(82,102,235,0)",
      "0 0 36px rgba(82,102,235,0.16)",
      "0 0 0 rgba(82,102,235,0)"
    ],
    duration: 2600,
    ease: "inOutSine",
    loop: true
  });
}
