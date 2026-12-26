(() => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const targets = document.querySelectorAll(".panel, .profile-card");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    targets.forEach((item) => {
      item.classList.add("reveal");
      observer.observe(item);
    });
  }

  const navLinks = [...document.querySelectorAll(".top-nav a")];
  const sections = navLinks.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id));
        }
      });
    }, { rootMargin: "-20% 0px -65% 0px" });
    sections.forEach((section) => navObserver.observe(section));
  }
})();