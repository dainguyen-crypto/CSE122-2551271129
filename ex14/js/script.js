(() => {
  "use strict";

  const WONDERS = [
    {
      title: "1. Vịnh Hạ Long",
      description: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
      image: "images/1-vinh-ha-long.jpg",
      alt: "Vịnh Hạ Long",
      width: 1280,
      height: 855
    },
    {
      title: "2. Hang Sơn Đoòng",
      description: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
      image: "images/2-son-doong.jpg",
      alt: "Hang Sơn Đoòng",
      width: 768,
      height: 1024
    },
    {
      title: "3. Thác Bản Giốc",
      description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
      image: "images/3-thac-ban-gioc.jpg",
      alt: "Thác Bản Giốc",
      width: 1280,
      height: 960
    },
    {
      title: "4. Fansipan",
      description: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
      image: "images/4-fansipan.jpg",
      alt: "Fansipan",
      width: 1280,
      height: 854
    },
    {
      title: "5. Đồng bằng sông Cửu Long",
      description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
      image: "images/5-mekong.jpg",
      alt: "Đồng bằng sông Cửu Long",
      width: 1280,
      height: 853
    },
    {
      title: "6. Động Phong Nha",
      description: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
      image: "images/6-phong-nha.jpg",
      alt: "Động Phong Nha",
      width: 1280,
      height: 763
    }
  ];

  function createWonderCard(wonder) {
    const article = document.createElement("article");
    article.className = "the";

    const img = document.createElement("img");
    img.src = wonder.image;
    img.alt = wonder.alt;
    img.width = wonder.width;
    img.height = wonder.height;
    img.loading = "lazy";

    const content = document.createElement("div");
    content.className = "card-content";

    const heading = document.createElement("h2");
    heading.textContent = wonder.title;

    const description = document.createElement("p");
    description.textContent = wonder.description;

    content.append(heading, description);
    article.append(img, content);
    return article;
  }

  function renderWonders() {
    const grid = document.getElementById("luoi-ky-quan");
    if (!grid) {
      return;
    }

    const fragment = document.createDocumentFragment();
    WONDERS.forEach((wonder) => {
      fragment.appendChild(createWonderCard(wonder));
    });
    grid.appendChild(fragment);
  }

  renderWonders();
})();
