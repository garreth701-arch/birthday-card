let isFlipping = false;

window.addEventListener("load", () => {
  isFlipping = false;
});
const lines = [
  "Dear Mum,",
  "",
  "Happy Birthday.",
  "",
  "It’s been a while since I last wrote you a letter.",
  "So I decided to make it up to you by doing something a little different — I coded a letter instead.",
  "",
  "Since I didn’t write one last year, I made an effort to mentally take note of moments with you",
  "that I’m grateful for. There were many, both big and small,",
  " but there were a few that stayed close to my heart. ",
  "",
  "The small moments, like our conversations before dinner, before everyone comes home.",
  "The times you made an extra portion of breakfast for me even though I didn’t ask.",
  "And the moments you chose to stay quiet about something I had done, even though it was something you would have nagged/scolded me for in the past.",
  "",
  "And then there were bigger moments like when you confronted me about gambling.",
  "You didn’t scold me but talked to me about it instead.",
  "I thought I was definitely going to get into trouble, because I knew it was something",
  "you would definitely be upset about.",
  "",
  "But you never vented your anger on me.",
  "Instead, you put my \"life learning moment\" first.",
  "As a young adult, I appreciate that more than you know,",
  "because I can see the effort you’ve put into changing the way you approach things just so I could grow.",
  "",
  "I’m grateful to have a mum who is willing to learn and grow for her kids.",
  "When my friends talk about their parents, I feel proud knowing I get to call you my mum.",
  "",
  "Out of almost 4.5 billion females in the world,",
  "I’m incredibly lucky to be your son.",
  "I’ll always be grateful that I get to call you Mum.",
  "",
  "Love you Mum, Happy Birthday.",
  "",
  "From your son, JY."


];

const textEl = document.getElementById("text");
let lineIndex = 0;
let charIndex = 0;

function typingSpeed(char) {
  let speed = Math.random() * 40 + 25;
  if (".,!?".includes(char)) speed += 200;
  return speed;
}

function typeWriter() {
  if (lineIndex >= lines.length) return;

  if (charIndex < lines[lineIndex].length) {
    const char = lines[lineIndex][charIndex];
    textEl.innerHTML += char;
    const box = document.getElementById("letter-box");
box.scrollTop = box.scrollHeight;
    charIndex++;
    setTimeout(typeWriter, typingSpeed(char));
  } else {
    textEl.innerHTML += "<br>";
    charIndex = 0;
    lineIndex++;
    setTimeout(typeWriter, 400);
  }
}


// ---------- PAGE FLIP ----------
document.querySelectorAll(".continue").forEach(button => {
  button.addEventListener("click", () => {
    if (isFlipping) return;
    isFlipping = true;

    const currentPage = button.closest(".page");
    const nextPage = document.getElementById(button.dataset.next);

    currentPage.classList.add("page-peel-out");

    setTimeout(() => {
      currentPage.classList.remove("active", "page-peel-out");
      nextPage.classList.add("active");

      // Page-specific actions
      if (nextPage.id === "page2") typeWriter();
      if (nextPage.id === "page3") revealPhotos();

      isFlipping = false;
    }, 1100);
  });
});


// ---------- PREVIOUS PAGE ----------
document.querySelectorAll(".prev").forEach(button => {
  button.addEventListener("click", () => {
    if (isFlipping) return;
    isFlipping = true;

    const currentPage = button.closest(".page");
    const prevPage = document.getElementById(button.dataset.prev);

    // Bring previous page back
    prevPage.classList.add("active", "page-peel-in");

    // Animate current page away
    currentPage.classList.add("page-peel-out");

    setTimeout(() => {
      currentPage.classList.remove("active", "page-peel-out");
      prevPage.classList.remove("page-peel-in");

      isFlipping = false;
    }, 1100);
  });
});



function revealPhotos() {
  const polaroids = document.querySelectorAll(".polaroid");

  polaroids.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add("show");
    }, index * 300);
  });
}
// ---------- POLAROID DRAG ----------
document.querySelectorAll(".polaroid").forEach(card => {
  let isDragging = false;
  let offsetX = 0;
  let offsetY = 0;

  card.addEventListener("mousedown", e => {
    isDragging = true;
    card.style.zIndex = 999;

    const rect = card.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;

    card.style.cursor = "grabbing";
  });

  document.addEventListener("mousemove", e => {
    if (!isDragging) return;

    card.style.left = `${e.clientX - offsetX}px`;
    card.style.top = `${e.clientY - offsetY}px`;
  });

  document.addEventListener("mouseup", () => {
    if (!isDragging) return;
    isDragging = false;
    card.style.cursor = "grab";
  });
});




