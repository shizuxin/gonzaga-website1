document.addEventListener("DOMContentLoaded", () => {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("show");
    setTimeout(() => entry.target.style.transitionDelay = "", 1500);
    observer.unobserve(entry.target);
  }), { rootMargin: "0px 0px -8% 0px" });
  const fade = (selector, direction, step) => document.querySelectorAll(selector).forEach((el, i) => {
    el.classList.add("fade", direction);
    if (step) el.style.transitionDelay = (i % 6) * step + "s";
    observer.observe(el);
  });
  fade(".hero-text", "left");
  fade(".stage", "right");
  fade("section:not(.hero) > *", "up");
  fade(".gallery-art a, .rates li, .steps li, .faq details, .tools li, .contact-details li", "up", 0.08);

  const bar = document.getElementById("bar");
  addEventListener("scroll", () => bar.style.width = scrollY / (document.documentElement.scrollHeight - innerHeight) * 100 + "%");
  const links = document.querySelectorAll(".site-header li a");
  const spy = new IntersectionObserver(list => list.forEach(i => i.isIntersecting && links.forEach(a => a.classList.toggle("active", a.hash === "#" + i.target.id))), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section").forEach(s => spy.observe(s));

  const start = document.querySelector('[name="start"]');
  document.querySelectorAll(".days .free, .days .busy").forEach(d => d.addEventListener("click", () => {
    document.querySelectorAll(".days .picked").forEach(p => p.classList.remove("picked"));
    d.classList.add("picked");
    start.value = "2026-12-" + d.textContent.trim().padStart(2, "0");
    document.getElementById("book").scrollIntoView({ behavior: "smooth" });
  }));

  const modal = document.getElementById("popup");
  const okButton = document.getElementById("ok");
  const mail = document.getElementById("mail");
  const state = (kind, title, text) => {
    const icon = document.getElementById("pi");
    icon.className = "modal-icon " + kind;
    icon.innerHTML = kind === "ok" ? "&#10003;" : kind === "error" ? "!" : "";
    document.getElementById("pt").textContent = title;
    document.getElementById("pm").textContent = text;
    okButton.hidden = kind === "loading";
    mail.hidden = kind !== "error";
    modal.classList.add("active");
  };
  const close = () => modal.classList.remove("active");
  okButton.addEventListener("click", close);
  modal.addEventListener("click", e => e.target === modal && close());
  addEventListener("keydown", e => e.key === "Escape" && close());

  document.querySelectorAll(".form").forEach(form => form.addEventListener("submit", async e => {
    e.preventDefault();
    const data = Object.fromEntries([...new FormData(form)].filter(([key]) => !key.startsWith("_")));
    const isRequest = !!form.closest("#book");
    const subject = (isRequest ? "Commission request from " : "Message from ") + data.name;
    mail.href = "mailto:shizuxin1@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(Object.entries(data).map(([k, v]) => k + ": " + v).join("\n"));
    state("loading", "Sending...", "Please wait a moment.");
    let result = "fail";
    const controller = new AbortController();
    const stop = setTimeout(() => controller.abort(), 12000);
    try {
      const res = await fetch("https://formsubmit.co/ajax/shizuxin1@gmail.com", {
        method: "POST", signal: controller.signal,
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, _subject: subject, _template: "table", _captcha: "false" })
      });
      const out = await res.json();
      result = String(out.success) === "true" ? "ok" : /activat/i.test(String(out.message)) ? "activate" : "fail";
    } catch (err) {}
    clearTimeout(stop);
    if (result === "ok") {
      form.reset();
      state("ok", isRequest ? "Commission Request Sent!" : "Message Sent!", "Thank you, " + data.name + "! " + (isRequest ? "Your commission request has been sent to DES.ART. I will review it and get back to you soon." : "Your message has been sent to DES.ART. I will reply to you soon."));
    } else if (result === "activate") {
      state("error", "Almost Ready", "Open shizuxin1@gmail.com and click the FormSubmit activation link. Then send the form again.");
    } else {
      state("error", "Not Sent", "Sorry, your " + (isRequest ? "request" : "message") + " was not sent. Please check your internet and try again, or use the button below.");
    }
  }));
});