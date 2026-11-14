(() => {
  "use strict";
  const root = document.getElementById("redrose-privacy");
  if (!root) return;
  const contact = window.REDROSE_POLICY_CONTACT || {};
  if (typeof contact.developerName === "string" && contact.developerName.trim()) {
    root.querySelectorAll("[data-developer-name]").forEach(element => {
      element.textContent = contact.developerName.trim();
    });
  }
  const email = typeof contact.email === "string" ? contact.email.trim() : "";
  if (/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) {
    const link = root.querySelector("#privacy-email");
    link.textContent = email;
    link.href = `mailto:${encodeURIComponent(email).replace(/%40/g, "@")}`;
    link.hidden = false;
    root.querySelector("#contact-pending").hidden = true;
  }
  const links = Array.from(root.querySelectorAll(".policy-sidebar nav a"));
  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting);
    if (!visible.length) return;
    const id = visible[0].target.id;
    links.forEach(link => {
      if (link.getAttribute("href") === `#${id}`) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }, {rootMargin: "-5% 0px -55% 0px", threshold: 0});
  root.querySelectorAll(".policy-section").forEach(section => observer.observe(section));
})();
