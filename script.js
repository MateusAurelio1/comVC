// Edite esta lista quando quiser trocar as lembranças. Coloque as fotos em "fotos/"
// e use caminhos como "fotos/pedido-de-namoro.jpg" no campo image.
const memories = [
  { group: "antes", date: "Antes do namoro", title: "Uma noite que ficou na memória", description: "Um dos primeiros pedacinhos da nossa história, guardado em uma foto.", image: "fotos/antes-do-namoro-01.jpg", alt: "Selfie do casal em um lugar cheio de gente" },
  { group: "antes", date: "Antes do namoro", title: "A gente sendo a gente", description: "Uma foto espontânea para começar a contar a nossa história.", image: "fotos/antes-do-namoro-02.jpg", alt: "Selfie divertida do casal" },
  { group: "antes", date: "Antes do namoro", title: "Um dos nossos primeiros registros", description: "Um momento juntinhos que veio antes do nosso pedido.", image: "fotos/momentos-04-04.jpg", alt: "Foto do casal em um momento juntos" },
  { group: "antes", date: "Antes do namoro", title: "Selfie juntinhos", description: "Mais uma lembrança bonita dos dias que vieram antes do pedido.", image: "fotos/momentos-04-09.jpg", alt: "Selfie do casal" },
  { group: "antes", date: "Antes do namoro", title: "Um momento espontâneo", description: "Daquelas fotos simples que deixam a gente sorrindo toda vez que olha.", image: "fotos/antes-do-namoro-04.jpg", alt: "Selfie espontânea do casal" },
  { group: "antes", date: "Antes do namoro", title: "A gente e nossas caretas", description: "Uma lembrança divertida de quando tudo ainda estava começando.", image: "fotos/antes-do-namoro-05.jpg", alt: "Selfie divertida do casal fazendo caretas" },
  { group: "antes", date: "Antes do namoro", title: "Mais uma lembrança dessa fase", description: "Um registro nosso de antes de começarmos a namorar.", image: "fotos/antes-do-namoro-06.jpg", alt: "Foto do casal antes de começarem a namorar" },
  { group: "pedido", date: "Dia do pedido", title: "O dia do nosso sim", description: "Aquele beijo que marcou o começo oficial da nossa história.", image: "fotos/pedido-01.jpg", alt: "Beijo no dia do pedido de namoro" },
  { group: "pedido", date: "Dia do pedido", title: "Um pedido cheio de carinho", description: "Flores, sorrisos e uma lembrança linda para guardar para sempre.", image: "fotos/pedido-02.jpg", alt: "Selfie do casal com um buquê de flores no dia do pedido" },
  { group: "namorados", date: "12 de junho", title: "Nosso primeiro Dia dos Namorados", description: "Mais uma data especial ao lado da pessoa que faz tudo ficar mais bonito.", image: "fotos/dia-dos-namorados.jpg", alt: "Selfie do casal no primeiro Dia dos Namorados" },
  { group: "junho", date: "18 de junho", title: "Mais um dia juntinhos", description: "Um registro leve e cheio de carinho para guardar no álbum.", image: "fotos/momentos-06-18.jpg", alt: "O casal junto em um passeio" },
  { group: "aniversario", date: "26 de junho", title: "Seu aniversário de 20 anos", description: "Celebrando seus 20 anos e guardando mais uma lembrança feliz ao seu lado.", image: "fotos/aniversario-20-01.jpg", alt: "O casal junto no aniversário de 20 anos dela" },
  { group: "aniversario", date: "26 de junho", title: "Mais um registro desse dia", description: "Um pedacinho do seu aniversário que merece ficar no nosso álbum.", image: "fotos/aniversario-20-02.jpg", alt: "O casal junto no aniversário de 20 anos dela" },
  { group: "outros", date: "19 de julho", title: "Um registro para guardar", description: "Seu sorriso e a gente juntinho em mais um dia especial.", image: "fotos/momentos-07-19.jpg", alt: "O casal sorrindo junto em um dia especial" },
  { group: "outros", date: "7 de agosto", title: "Nosso jantarzinho", description: "Uma noite gostosa, boas risadas e a melhor companhia.", image: "fotos/momentos-08-07-01.jpg", alt: "O casal em um jantar, compartilhando um beijo" },
  { group: "outros", date: "7 de agosto", title: "Risadas à mesa", description: "Mais uma foto divertida para lembrar desse momento nosso.", image: "fotos/momentos-08-07-02.jpg", alt: "O casal brindando durante o jantar" }
];

const stage = document.querySelector("#viewer-stage");
const count = document.querySelector("#memory-count");
const viewerKicker = document.querySelector("#viewer-kicker");
const viewerTitle = document.querySelector("#viewer-title");
const viewerCounter = document.querySelector("#viewer-counter");
const viewerCurrent = document.querySelector("#viewer-current");
const viewerTotal = document.querySelector("#viewer-total");
const previousButton = document.querySelector("#viewer-prev");
const nextButton = document.querySelector("#viewer-next");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxDate = document.querySelector("#lightbox-date");
const groupTitles = {
  antes: "Antes de começarmos a namorar",
  pedido: "O dia em que tudo começou",
  namorados: "Nosso primeiro Dia dos Namorados",
  junho: "Mais um momento de junho",
  aniversario: "Seu aniversário de 20 anos",
  outros: "Outros momentos nossos"
};

function getPhotoLimit() {
  if (window.matchMedia("(max-width: 390px)").matches) return 1;
  if (window.matchMedia("(max-width: 700px)").matches) return 2;
  return 3;
}

function makePhotoPages(maxCards) {
  const groups = [];
  memories.forEach((memory) => {
    let group = groups[groups.length - 1];
    if (!group || group.name !== memory.group) {
      group = { name: memory.group, memories: [] };
      groups.push(group);
    }
    group.memories.push(memory);
  });

  const pages = [];
  groups.forEach((group, groupIndex) => {
    const chunks = [];
    let offset = 0;
    while (offset < group.memories.length) {
      const remaining = group.memories.length - offset;
      const size = maxCards === 3 && remaining === 4 ? 2 : Math.min(maxCards, remaining);
      chunks.push(group.memories.slice(offset, offset + size));
      offset += size;
    }
    chunks.forEach((items, pageIndex) => pages.push({
      group: group.name,
      groupIndex,
      groupPage: pageIndex,
      groupPageCount: chunks.length,
      memories: items
    }));
  });
  return pages;
}

let photoLimit = getPhotoLimit();
let photoPages = makePhotoPages(photoLimit);
let currentPageIndex = 0;

function renderPage(direction = 1) {
  const page = photoPages[currentPageIndex];
  const firstPhotoNumber = photoPages.slice(0, currentPageIndex).reduce((sum, item) => sum + item.memories.length, 0) + 1;
  const lastPhotoNumber = firstPhotoNumber + page.memories.length - 1;
  const blockPageLabel = page.groupPageCount > 1
    ? `bloco ${String(page.groupIndex + 1).padStart(2, "0")} · parte ${page.groupPage + 1} de ${page.groupPageCount}`
    : `bloco ${String(page.groupIndex + 1).padStart(2, "0")}`;

  viewerKicker.textContent = blockPageLabel;
  viewerTitle.textContent = groupTitles[page.group];
  viewerCounter.textContent = `Fotos ${String(firstPhotoNumber).padStart(2, "0")}–${String(lastPhotoNumber).padStart(2, "0")} de ${memories.length}`;
  viewerCurrent.textContent = String(currentPageIndex + 1).padStart(2, "0");
  viewerTotal.textContent = String(photoPages.length).padStart(2, "0");
  previousButton.disabled = currentPageIndex === 0;
  nextButton.disabled = currentPageIndex === photoPages.length - 1;

  stage.classList.remove("slide-from-left", "slide-from-right");
  stage.innerHTML = "";
  const cards = document.createElement("div");
  cards.className = `viewer-grid viewer-grid-${page.memories.length}`;
  page.memories.forEach((memory, localIndex) => {
    const card = document.createElement("article");
    const number = firstPhotoNumber + localIndex;
    card.className = "memory-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `${memory.date}: ${memory.alt}`);
    card.innerHTML = `<div class="memory-image"><img src="${memory.image}" alt="${memory.alt}" loading="lazy"></div><div class="memory-meta"><span class="memory-date">${memory.date}</span><span class="memory-number">${String(number).padStart(2, "0")}</span></div>`;
    card.addEventListener("click", () => openMemory(memory));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openMemory(memory); }
    });
    cards.append(card);
  });
  stage.append(cards);
  void stage.offsetWidth;
  stage.classList.add(direction > 0 ? "slide-from-right" : "slide-from-left");
}

function movePage(direction) {
  currentPageIndex = Math.max(0, Math.min(photoPages.length - 1, currentPageIndex + direction));
  renderPage(direction);
}

function openMemory(memory) {
  if (!memory.image) return;
  lightboxImage.src = memory.image;
  lightboxImage.alt = memory.alt;
  lightboxDate.textContent = memory.date;
  lightbox.showModal();
}

document.querySelector("#lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (event) => { if (event.target === lightbox) lightbox.close(); });
previousButton.addEventListener("click", () => movePage(-1));
nextButton.addEventListener("click", () => movePage(1));
window.addEventListener("resize", () => {
  const nextLimit = getPhotoLimit();
  if (nextLimit === photoLimit) return;
  photoLimit = nextLimit;
  photoPages = makePhotoPages(photoLimit);
  currentPageIndex = 0;
  renderPage();
});
document.querySelector("#year").textContent = new Date().getFullYear();
count.textContent = memories.length;
renderPage();
