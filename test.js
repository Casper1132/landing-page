const CONFIG = {
  fontsUrl: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Figtree:wght@400;500;600;700&display=swap",

  hero: {
    autoplayMs: 6000,
    portrait: { src: "yamete.png", alt: "Portrait of Josh Ephrem A. Bolaño" },
    slides: [
      { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Colorful_lines_of_code_%28Unsplash%29.jpg/330px-Colorful_lines_of_code_%28Unsplash%29.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail", alt: "Colorful lines of code on a screen", caption: "Slide one" },
      { src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdG88tBbY7cJzuWzTcD2KsRseb_MRRkSx4r6Ch-yvmsA&s=10", alt: "Featured image two", caption: "Slide two" },
      { src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCofgnuQDblFykn09W4imJXpbHvswZCiawhuyh7gmdlLI_VtGeVVpqkT62&s=10", alt: "Featured image three", caption: "Slide three" }
      //picture ang tag utro ser tas mga comment.
    ]
  },

  content: {
    brand: "Josh Bolaño",
    nav: [["What I do", "#about"], ["Contact", "#contact"]],
    name: "Josh Ephrem A. Bolaño",
    role: "Professional gamer",
    bio: "I make games and I play them for a living. I've worked with Ice Frog.",
    cta1: ["See what I do", "#about"],
    cta2: ["Get in touch", "#contact"],
    rolesTitle: "Three ways I work with games",
    roles: [
      ["Game developer", "I build games from the mechanics up, with Ice Frog among the people I've worked with."],
      ["Gamer", "A game savant who wants to play, and get paid for the day's work."],
      ["Game tester", "I play builds looking for what breaks, what feels unfair and what isn't fun yet."]
    ],
    closing: {
      title: "Let's work together",
      text: "Send a short note about your project and I will reply within two days.",
      button: ["hello@example.com", "mailto:hello@example.com"]
    },
    footer: "© 2026 Josh Ephrem A. Bolaño. All rights reserved."
  }
};

(function () {
  const { hero: H, content: X } = CONFIG;
  const $ = id => document.getElementById(id);
  const pad = n => String(n).padStart(2, "0");

  if (CONFIG.fontsUrl) {
    const l = document.createElement("link");
    l.rel = "stylesheet"; l.href = CONFIG.fontsUrl; document.head.appendChild(l);
  }

 
  $("brand").textContent = X.brand;
  X.nav.forEach(([t, h]) => {
    const a = document.createElement("a"); a.textContent = t; a.href = h; $("nav").appendChild(a);
  });
  $("headline").textContent = X.name;
  $("role").textContent = X.role;
  $("subline").textContent = X.bio;
  $("cta1").textContent = X.cta1[0]; $("cta1").href = X.cta1[1];
  $("cta2").textContent = X.cta2[0]; $("cta2").href = X.cta2[1];

  $("rolesTitle").textContent = X.rolesTitle;
  X.roles.forEach(([t, d]) => {
    const li = document.createElement("li");
    const h = document.createElement("h3"); h.textContent = t;
    const p = document.createElement("p");  p.textContent = d;
    li.append(h, p); $("rolesList").appendChild(li);
  });

  $("ctaTitle").textContent = X.closing.title;
  $("ctaText").textContent = X.closing.text;
  $("ctaBtn").textContent = X.closing.button[0]; $("ctaBtn").href = X.closing.button[1];
  $("footer").textContent = X.footer;

  const photo = $("photo");
  photo.src = H.portrait.src; photo.alt = H.portrait.alt; 

  const carousel = $("carousel"), track = $("track"), dots = $("dots");
  const stage = carousel.closest(".stage");
  const slides = H.slides || [];
  let index = 0, timer = null;

  slides.forEach((s, i) => {
    const fig = document.createElement("figure");
    fig.className = "slide";
    fig.setAttribute("role", "group");
    fig.setAttribute("aria-label", `${i + 1} of ${slides.length}`);
    const img = document.createElement("img");
    img.src = s.src; img.alt = s.alt || "";
    if (i > 0) img.loading = "lazy";
    fig.appendChild(img);
    track.appendChild(fig);

    const d = document.createElement("button");
    d.type = "button"; d.setAttribute("aria-label", `Go to slide ${i + 1}`);
    d.addEventListener("click", () => { go(i); restart(); });
    dots.appendChild(d);
  });

  function go(i) {
    if (!slides.length) return;
    index = (i + slides.length) % slides.length;
    [...track.children].forEach((el, n) => el.classList.toggle("active", n === index));
    [...dots.children].forEach((el, n) => el.setAttribute("aria-current", n === index ? "true" : "false"));
    $("count").textContent = `${pad(index + 1)} / ${pad(slides.length)}`;
    $("caption").textContent = slides[index].caption || "";
  }

  function restart() {
    clearInterval(timer);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (H.autoplayMs > 0 && slides.length > 1 && !reduce) {
      timer = setInterval(() => go(index + 1), H.autoplayMs);
    }
  }

  $("prev").addEventListener("click", () => { go(index - 1); restart(); });
  $("next").addEventListener("click", () => { go(index + 1); restart(); });
  stage.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft")  { go(index - 1); restart(); }
    if (e.key === "ArrowRight") { go(index + 1); restart(); }
  });

  const controls = stage.querySelector(".controls");
  controls.addEventListener("mouseenter", () => clearInterval(timer));
  controls.addEventListener("mouseleave", restart);
  controls.addEventListener("focusin",  () => clearInterval(timer));
  controls.addEventListener("focusout", restart);


  if (slides.length <= 1) stage.classList.add("carousel-single");
  if (slides.length === 0) carousel.hidden = true;
  go(0); restart();
})();
