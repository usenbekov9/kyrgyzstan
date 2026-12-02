// Данные об областях и районах Кыргызстана
const regions = [
  {
    id: "batken", name: "Баткенская область", center: "Баткен",
    districts: ["Баткенский", "Кадамжайский", "Лейлекский"],
    description: "Юго-западная область Кыргызстана. Известна горными ландшафтами, абрикосовыми садами и разнообразием культур.",
    places: "Айгуль-Таш и горные долины"
  },
  {
    id: "jalal-abad", name: "Джалал-Абадская область", center: "Джалал-Абад",
    districts: ["Аксыйский", "Ала-Букинский", "Базар-Коргонский", "Ноокенский", "Сузакский", "Тогуз-Тороуский", "Токтогульский", "Чаткальский"],
    description: "Западная область страны с плодородными долинами, ореховыми лесами и водохранилищами.",
    places: "Арсланбобские ореховые леса"
  },
  {
    id: "issyk-kul", name: "Иссык-Кульская область", center: "Каракол",
    districts: ["Ак-Суйский", "Джети-Огузский", "Иссык-Кульский", "Тонский", "Тюпский"],
    description: "Северо-восточная область вокруг знаменитого высокогорного озера Иссык-Куль.",
    places: "Озеро Иссык-Куль и ущелье Джети-Огуз"
  },
  {
    id: "naryn", name: "Нарынская область", center: "Нарын",
    districts: ["Ак-Талинский", "Ат-Башинский", "Жумгальский", "Кочкорский", "Нарынский"],
    description: "Высокогорная область во внутренней части Тянь-Шаня. Здесь расположены широкие долины, пастбища и исторические памятники.",
    places: "Сон-Куль, Таш-Рабат и высокогорные долины"
  },
  {
    id: "osh", name: "Ошская область", center: "Ош (город областного значения)",
    districts: ["Алайский", "Араванский", "Кара-Кульджинский", "Кара-Суйский", "Ноокатский", "Узгенский", "Чон-Алайский"],
    description: "Область на юге Кыргызстана с богатой историей и разнообразными горными районами.",
    places: "Узгенский историко-архитектурный комплекс"
  },
  {
    id: "talas", name: "Таласская область", center: "Талас",
    districts: ["Бакай-Атинский", "Кара-Бууринский", "Манасский", "Таласский"],
    description: "Область на северо-западе страны, тесно связанная с эпосом «Манас» и историей кыргызского народа.",
    places: "Историко-культурный комплекс «Манас Ордо»"
  },
  {
    id: "chui", name: "Чуйская область", center: "Токмок",
    districts: ["Аламудунский", "Жайылский", "Кеминский", "Московский", "Панфиловский", "Сокулукский", "Чуйский", "Ысык-Атинский"],
    description: "Северная область с плодородной Чуйской долиной, развитым сельским хозяйством и историческими памятниками.",
    places: "Башня Бурана"
  }
];

// Создаёт ссылку Google Maps для указанного места
function createMapLink(place) {
  return "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(place + ", Кыргызстан");
}

// Находит область по её ID
function getRegionById(id) {
  return regions.find(region => region.id === id);
}

// Показывает карточки областей
function renderRegionButtons(list) {
  const container = document.getElementById("regionButtons");
  container.innerHTML = "";

  if (list.length === 0) {
    container.innerHTML = '<p class="no-results">Ничего не найдено. Попробуйте другое название.</p>';
    return;
  }

  list.forEach((region, index) => {
    const button = document.createElement("button");
    button.className = "region-button";
    button.dataset.id = region.id;
    button.innerHTML = `
      <span class="region-number">${String(index + 1).padStart(2, "0")}</span>
      <span class="region-button-text">
        <b>${region.name}</b>
        <small>${region.districts.length} районов · ${region.center}</small>
      </span>
      <span class="arrow">↗</span>
    `;
    button.addEventListener("click", () => selectRegion(region.id));
    container.appendChild(button);
  });
}

// Показывает подробную информацию об одной области
function selectRegion(id) {
  const region = getRegionById(id);
  if (!region) return;

  document.querySelectorAll(".region-button").forEach(button => {
    button.classList.toggle("active", button.dataset.id === id);
  });

  const districtHTML = region.districts.map(district => `
    <li>
      <span>${district} район</span>
      <a href="${createMapLink(district + " район, " + region.name)}"
         target="_blank" rel="noopener">Карта ↗</a>
    </li>
  `).join("");

  document.getElementById("regionInfo").innerHTML = `
    <div class="info-top">
      <span>ОБЛАСТЬ / КЫРГЫЗСТАН</span>
      <a href="${createMapLink(region.name)}" target="_blank" rel="noopener">Google Maps ↗</a>
    </div>
    <h3>${region.name}</h3>
    <p class="region-description">${region.description}</p>
    <div class="region-meta">
      <div><small>Административный центр</small><b>${region.center}</b></div>
      <div><small>Что посмотреть</small><b>${region.places}</b></div>
    </div>
    <div class="district-title"><h4>Районы области</h4><span>${region.districts.length} районов</span></div>
    <ul class="district-list">${districtHTML}</ul>
  `;
}

// Фильтрует области по названию и районам
function searchRegions() {
  const query = document.getElementById("searchInput").value.trim().toLocaleLowerCase("ru");
  const filtered = regions.filter(region => {
    const regionName = region.name.toLocaleLowerCase("ru");
    const center = region.center.toLocaleLowerCase("ru");
    const districtMatch = region.districts.some(district =>
      district.toLocaleLowerCase("ru").includes(query)
    );
    return regionName.includes(query) || center.includes(query) || districtMatch;
  });

  document.getElementById("resultCount").textContent =
    `Найдено: ${filtered.length} из ${regions.length}`;

  renderRegionButtons(filtered);
  if (filtered.length > 0) selectRegion(filtered[0].id);
  else document.getElementById("regionInfo").innerHTML =
    '<p class="no-results">По вашему запросу ничего не найдено.</p>';
}

// Строит общую таблицу областей и районов
function renderRegionTable() {
  const tableBody = document.getElementById("regionTable");
  tableBody.innerHTML = regions.map(region => `
    <tr>
      <td><b>${region.name}</b></td>
      <td>${region.districts.map(d => d + " район").join(", ")}</td>
      <td><a href="${createMapLink(region.name)}" target="_blank" rel="noopener">Открыть карту ↗</a></td>
    </tr>
  `).join("");
}

// Мобильное меню
function setupMenu() {
  const menuButton = document.getElementById("menuButton");
  const navLinks = document.getElementById("navLinks");

  menuButton.addEventListener("click", () => {
    const opened = navLinks.classList.toggle("show");
    menuButton.setAttribute("aria-expanded", String(opened));
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("show");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

// Увеличение фотографий в галерее
function setupGallery() {
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");

  document.querySelectorAll(".gallery-item").forEach(item => {
    item.addEventListener("click", () => {
      lightboxImage.src = item.dataset.image;
      lightbox.classList.add("visible");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  function closeGallery() {
    lightbox.classList.remove("visible");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.src = "";
  }

  document.getElementById("closeLightbox").addEventListener("click", closeGallery);
  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) closeGallery();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeGallery();
  });
}

// Кнопка прокрутки наверх
function setupBackToTop() {
  const button = document.getElementById("backToTop");

  window.addEventListener("scroll", () => {
    button.classList.toggle("visible", window.scrollY > 500);
  });

  button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Запуск всех функций после загрузки HTML
function initSite() {
  renderRegionButtons(regions);
  renderRegionTable();
  selectRegion("naryn");
  document.getElementById("resultCount").textContent = `Найдено: ${regions.length} из ${regions.length}`;
  document.getElementById("searchInput").addEventListener("input", searchRegions);

  setupMenu();
  setupGallery();
  setupBackToTop();
}

initSite();
