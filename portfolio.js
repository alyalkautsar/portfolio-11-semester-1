const it = document.getElementById("it");

const projectIt = [
  {
    title: "Kalkulator Zakat Emas",
    description:
      "Aplikasi Web untuk menghitung zakat emas dengan fitur riawayat penyimpanan menggunakan localStorage",
    image: "/images/kalkulator-zakat-mas-img.jpg",
    tagsHtml: "HTML",
    tagsCss: "CSS",
    tagsJavaScript: "JavaScript",
    tagsLocalStorage: "LocalStorage",
    link: "https://github.com/alyalkautsar/tugas-kalkulator-zakat-emas",
  },
  {
    title: "Lampu Lalu Lintas",
    description: "Simulasi Lampu Lalu Lintas",
    image: "/images/lampu-lalu-lintas-img.jpg",
    tagsHtml: "HTML",
    tagsCss: "CSS",
    tagsJavaScript: "JavaScript",
    tagsLocalStorage: "LocalStorage",
    link: "https://github.com/alyalkautsar/lampu-lalu-lintas",
  },
  {
    title: "Kalkulator",
    description: "Simulasi Lampu merah",
    image: "/images/kalkulator-img.jpg",
    tagsHtml: "HTML",
    tagsCss: "CSS",
    tagsJavaScript: "JavaScript",
    tagsLocalStorage: "LocalStorage",
    link: "https://github.com/alyalkautsar/kalkulator",
  },
];

for (let i = 0; i < projectIt.length; i++) {
    let project = projectIt[i];

    let card = document.createElement("div");
    card.className = "card";

    let imageContainer = document.createElement("div");
    imageContainer.className = "image";

    let image = document.createElement("img");
    image.src = project.image;

    let title = document.createElement("h2")
    title.textContent = project.title;

    let description = document.createElement("p");
    description.textContent = project.description;

    let tagsContainer = document.createElement("div");
    tagsContainer.className = "tags";

    let tagsHtml = document.createElement("span");
    tagsHtml.textContent = project.tagsHtml;

    let tagsCss = document.createElement("span");
    tagsCss.textContent = project.tagsCss;

    let tagsJavaScript = document.createElement("span");
    tagsJavaScript.textContent = project.tagsJavaScript;

    let tagsLocalStorage = document.createElement("span");
    tagsLocalStorage.textContent = project.tagsLocalStorage;

    let link = document.createElement("a");
    link.textContent = "Lihat Detail >>";
    link.className = "link";
    link.href = project.link;
    link.target = "blank"

    card.appendChild(image)
    card.appendChild(tagsContainer);
    tagsContainer.appendChild(tagsHtml)
    tagsContainer.appendChild(tagsCss)
    tagsContainer.appendChild(tagsJavaScript)
    tagsContainer.appendChild(tagsLocalStorage)
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(link);

    it.appendChild(card);
}



// it1
const it1 = document.getElementById("it1");

const projectIt1 = [
  {
    title: "Portfolio",
    description:
      "Portfolio yang saya buat memakai canva",
    image: "/images/Portfolio Aly semester 1.png",
    tags: "Canva",
    link: "https://portofolioalyalkautsar.my.canva.site/portfolio-aly-al-kautsar",
  },
  {
    title: "Short Movie",
    description: "Project B.Inggris untuk membuat Short Movie dengan tema Bullying",
    image: "/images/prove-it.png",
    tags: "CapCut",
    link: "https://youtu.be/sIyKYyLwAX8",
  },
  {
    title: "Poster B.Inggris",
    description: "Poster vocabulary dan grammar",
    image: "/images/poster-b.inggris.png",
    tags: "Figma",
    link: "https://drive.google.com/drive/folders/1u0mxZ6MRWYWDMT7LYsxW9sZWcaTfh34s?usp=drive_link",
  },
];

for (let i = 0; i < projectIt1.length; i++) {
    let project = projectIt1[i];

    let card = document.createElement("div");
    card.className = "card";

    let imageContainer = document.createElement("div");
    imageContainer.className = "image";

    let image = document.createElement("img");
    image.src = project.image;

    let title = document.createElement("h2")
    title.textContent = project.title;

    let description = document.createElement("p");
    description.textContent = project.description;

    let tagsContainer = document.createElement("div");
    tagsContainer.className = "tags";

    let tags = document.createElement("span");
    tags.textContent = project.tags;


    let link = document.createElement("a");
    link.textContent = "Lihat Detail >>";
    link.className = "link";
    link.href = project.link;
    link.target = "blank"

    card.appendChild(image)
    card.appendChild(tagsContainer);
    tagsContainer.appendChild(tags)
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(link);

    it1.appendChild(card);
}


// it2
const it2 = document.getElementById("it2");

const projectIt2 = [
  {
    title: "Peroject Pekanan",
    description:
      "Project b.inggris pekanan yang di kerjakan setiap hari sabtu & minggu",
    image: "/images/english.jpg",
    tags: "Capcut",
    link: "https://drive.google.com/drive/folders/19N923ngSeJ1vohNflRk32MYzAzIWVQFz?usp=drive_link",
  },
  {
    title: "Poster Matan",
    description: "Poster Mengi'rob surat al-Kautsar",
    image: "/images/matan.png",
    tags: "Figma",
    link: "https://drive.google.com/drive/folders/14YUgehY1xmoRVXIYPAQ17Xhl3QwW4Oi9?usp=sharing",
  },
  {
    title: "Vidio Matan",
    description: "Vidio mengi'rob surat al-Kautsar",
    image: "/images/foto-matan.jpg",
    tags: "Capcut",
    link: "https://youtu.be/gtzBn91JztY",
  },
];

for (let i = 0; i < projectIt2.length; i++) {
    let project = projectIt2[i];

    let card = document.createElement("div");
    card.className = "card";

    let imageContainer = document.createElement("div");
    imageContainer.className = "image";

    let image = document.createElement("img");
    image.src = project.image;

    let title = document.createElement("h2")
    title.textContent = project.title;

    let description = document.createElement("p");
    description.textContent = project.description;

    let tagsContainer = document.createElement("div");
    tagsContainer.className = "tags";

    let tags = document.createElement("span");
    tags.textContent = project.tags;


    let link = document.createElement("a");
    link.textContent = "Lihat Detail >>";
    link.className = "link";
    link.href = project.link;
    link.target = "blank"

    card.appendChild(image)
    card.appendChild(tagsContainer);
    tagsContainer.appendChild(tags);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(link);

    it2.appendChild(card);
}