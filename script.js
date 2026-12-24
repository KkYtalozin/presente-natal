const openButton = document.querySelector("#openButton");

openButton.addEventListener("click", () => {
  document.querySelector("#mensagem").scrollIntoView({ behavior: "smooth" });
  openButton.textContent = "Esse presente é seu ❤️";
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((section) => observer.observe(section));


const proposalResponse = document.querySelector("#proposalResponse");
document.querySelector("#yesButton").addEventListener("click", () => {
  proposalResponse.textContent = "AAAAA! ❤️ Você acabou de deixar meu Natal ainda mais feliz. Eu te amo!";
  document.querySelector("#yesButton").textContent = "ELA DISSE SIM! ❤️";
});
document.querySelector("#thinkButton").addEventListener("click", () => {
  proposalResponse.textContent = "Tudo bem, meu bemzinho. Pense com carinho. O que importa é que você saiba o quanto é especial para mim. ❤️";
});
