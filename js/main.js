// ---- intro: cycle through roles in the highlight ----
(function () {
  const mark = document.querySelector(".hero-intro .role");
  if (!mark || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const word = mark.querySelector(".role-word");
  const article = document.querySelector(".hero-intro .role-article");
  const roles = mark.dataset.roles.split("|");
  let i = 0;

  // pin the highlight's width so it can ease between words
  const fit = () => { mark.style.width = ""; mark.style.width = mark.getBoundingClientRect().width + "px"; };
  fit();
  if (document.fonts) document.fonts.ready.then(fit);
  window.addEventListener("resize", fit);

  setInterval(() => {
    word.classList.add("out");
    setTimeout(() => {
      i = (i + 1) % roles.length;
      word.textContent = roles[i];
      article.textContent = /^[aeiou]/i.test(roles[i]) ? "an" : "a";
      word.classList.remove("out");
      word.classList.add("in");
      const from = mark.style.width;
      fit();
      const to = mark.style.width;
      mark.style.width = from;
      void mark.offsetWidth; // commit the old width so the change animates
      mark.style.width = to;
      word.classList.remove("in");
    }, 250);
  }, 2400);
})();

// ---- cat: click or tap to show or hide the chat bubble (hover also shows it with a mouse) ----
(function () {
  const cat = document.querySelector(".hero-art");
  if (!cat) return;
  const bubble = cat.querySelector(".hero-bubble");
  cat.addEventListener("click", () => {
    const open = !cat.classList.contains("talking");
    if (open && bubble) {
      // pop it in again, even if hovering already showed it
      cat.classList.add("hushed");
      void bubble.offsetWidth;
      cat.classList.remove("hushed");
    }
    cat.classList.toggle("talking", open); // stays open after the mouse leaves
    if (!open) cat.classList.add("hushed"); // a second click hides it, even mid-hover
  });
  cat.addEventListener("mouseleave", () => cat.classList.remove("hushed"));
})();

// ---- stickers: pop on tap (touch devices have no hover) ----
document.querySelectorAll(".sticker").forEach((sticker) => {
  sticker.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse") return;
    sticker.classList.remove("pop");
    void sticker.offsetWidth; // restart the animation on repeat taps
    sticker.classList.add("pop");
  });
  sticker.addEventListener("animationend", () => sticker.classList.remove("pop"));
});
