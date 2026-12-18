const titles = [
  { id: "archipel", title: "L’archipel des heures", genre: "Fantastique", type: "Film", year: 2026, meta: "1 h 52", match: 97, palette: "sky", badge: "MIRA ORIGINAL", image: "https://images.unsplash.com/photo-1667536895436-2870f5470d90?auto=format&fit=crop&w=1000&q=80", progress: 0, description: "Et si les souvenirs étaient des lieux ? Une navigatrice suit les cartes d’un monde que plus personne ne se rappelle." },
  { id: "vertige", title: "Vertige doux", genre: "Romance", type: "Série", year: 2025, meta: "8 épisodes", match: 96, palette: "coral", badge: "À SUIVRE", image: "https://images.unsplash.com/photo-1618053851518-46c9fae0c398?auto=format&fit=crop&w=1000&q=80", progress: 64, creator: "Jeanne Morel", cast: "Lina Benali · Hugo Perrin", episodes: ["La nouvelle clé", "L’appartement d’en face", "Jour de pluie", "La fête", "Le départ", "Les retrouvailles", "Vertige doux", "La dernière nuit"], description: "Deux inconnus échangent leurs appartements pour l’été et découvrent qu’ils partagent bien plus qu’une adresse." },
  { id: "orbite", title: "Orbite intérieure", genre: "Science-fiction", type: "Film", year: 2026, meta: "2 h 03", match: 94, palette: "night", badge: "NOUVEAU", image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1000&q=80", progress: 0, description: "Au bord d’une lune lointaine, une botaniste cherche une forme de vie qui lui ressemble." },
  { id: "verger", title: "Le verger secret", genre: "Drame", type: "Série", year: 2024, meta: "6 épisodes", match: 92, palette: "moss", badge: "MIRA ORIGINAL", image: "https://images.unsplash.com/photo-1728998888241-5b31364203a5?auto=format&fit=crop&w=1000&q=80", progress: 82, creator: "Thomas Rivière", cast: "Sarah Lenoir · Malik Dumas", episodes: ["La maison du lac", "Les arbres savent", "Le vieux carnet", "L’été des absents", "La récolte", "Ce qui repousse"], description: "Une famille retourne dans la maison de son enfance, où chaque arbre garde une histoire." },
  { id: "minuit", title: "Minuit moins une", genre: "Mystère", type: "Film", year: 2025, meta: "1 h 44", match: 91, palette: "violet", badge: "TOP 10", image: "https://images.unsplash.com/photo-1533624952480-ad0f18858908?auto=format&fit=crop&w=1000&q=80", progress: 0, description: "Dans un hôtel sans fenêtres, une cliente reçoit chaque soir une clé différente." },
  { id: "safari", title: "Safari lunaire", genre: "Aventure", type: "Film", year: 2026, meta: "1 h 58", match: 98, palette: "ocean", badge: "NOUVEAU", image: "https://images.unsplash.com/photo-1486314030120-d5ab85fe58cd?auto=format&fit=crop&w=1000&q=80", progress: 0, description: "Une pilote et son frère partent chercher la dernière forêt du système solaire." },
  { id: "murmure", title: "Le murmure des pins", genre: "Drame", type: "Série", year: 2025, meta: "7 épisodes", match: 89, palette: "sage", badge: "À DÉCOUVRIR", image: "https://images.unsplash.com/photo-1718668691088-ad203aff1f3e?auto=format&fit=crop&w=1000&q=80", progress: 0, creator: "Camille Laurent", cast: "Nora Vidal · Émile Roussel", episodes: ["La route du col", "La première neige", "À table", "Le refuge", "Les voix du bois", "Un autre départ", "L’aube"], description: "Une jeune cheffe reprend le café de montagne où sa mère avait tout commencé." },
  { id: "caldera", title: "Caldera", genre: "Aventure", type: "Film", year: 2023, meta: "1 h 49", match: 90, palette: "ember", badge: "LE CHOIX MIRA", image: "https://images.unsplash.com/photo-1486314030120-d5ab85fe58cd?auto=format&fit=crop&w=1000&q=80", progress: 0, description: "Au cœur d’une île volcanique, un géologue découvre un village qui n’apparaît sur aucune carte." },
  { id: "atlas", title: "Atlas des choses perdues", genre: "Mystère", type: "Série", year: 2026, meta: "9 épisodes", match: 95, palette: "rose", badge: "MIRA ORIGINAL", image: "https://images.unsplash.com/photo-1512267372775-a001038ff126?auto=format&fit=crop&w=1000&q=80", progress: 37, creator: "Inès Caron", cast: "Maya Diallo · Victor André", episodes: ["Salle des objets", "Le gant rouge", "Une adresse exacte", "Les disparus", "L’inventaire", "Les clés", "La boîte bleue", "Le dernier témoin", "Atlas"], description: "Une archiviste retrouve des objets qui n’ont pas encore été perdus." },
  { id: "apres", title: "Après l’orage", genre: "Romance", type: "Film", year: 2024, meta: "1 h 36", match: 87, palette: "ice", badge: "COUP DE CŒUR", image: "https://images.unsplash.com/photo-1618053851518-46c9fae0c398?auto=format&fit=crop&w=1000&q=80", progress: 0, description: "Sur une île battue par les vents, deux amis d’enfance se retrouvent enfin." },
  { id: "silence", title: "Le bruit du silence", genre: "Science-fiction", type: "Série", year: 2025, meta: "5 épisodes", match: 93, palette: "lilac", badge: "NOUVEAU", image: "https://images.unsplash.com/photo-1747893902409-6cb80c9ed0f7?auto=format&fit=crop&w=1000&q=80", progress: 0, creator: "Noé Bernard", cast: "Leïla Benamar · Simon Costa", episodes: ["Fréquence zéro", "La première écoute", "L’autre signal", "À 4,2 années-lumière", "La réponse"], description: "Une ingénieure conçoit une machine capable d’entendre les étoiles." },
  { id: "derniere", title: "La dernière lumière", genre: "Fantastique", type: "Film", year: 2022, meta: "2 h 01", match: 88, palette: "sand", badge: "À REVOIR", image: "https://images.unsplash.com/photo-1667536895436-2870f5470d90?auto=format&fit=crop&w=1000&q=80", progress: 0, description: "Une gardienne de phare fait chaque nuit le même rêve, jusqu’à ce qu’il devienne réel." },
];

const feature = titles[0];
const catalog = document.querySelector("#catalogContent");
const searchInput = document.querySelector("#searchInput");
const searchPopover = document.querySelector("#searchPopover");
const modal = document.querySelector("#modalBackdrop");
const toast = document.querySelector("#toast");
const homeView = document.querySelector("#homeView");
const detailView = document.querySelector("#detailView");
const menuBackdrop = document.querySelector("#menuBackdrop");
const saved = new Set(JSON.parse(localStorage.getItem("mira-my-list") || "[]"));
let section = "home";
let genre = "all";
let currentTitle = feature;
let toastTimer;
let detailActive = false;

function safe(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2100);
}

function card(item, index, isContinue = false) {
  const progress = isContinue ? `<div class="progress-track"><div class="progress-fill" style="--progress:${item.progress}%"></div></div>` : "";
  return `<article class="media-card ${isContinue ? "continue-card" : ""}">
    <button class="poster-button" data-open="${item.id}" aria-label="Ouvrir ${safe(item.title)}">
      <span class="poster-art poster-${item.palette}" style="--poster-image: url('${safe(item.image)}')" aria-hidden="true">
        <span class="poster-type">MIRA</span><span class="poster-badge">${safe(item.badge)}</span>
      </span>
      ${progress}
    </button>
    <div class="card-hover-actions"><button class="card-mini-play" data-preview="${item.id}" aria-label="Voir l’aperçu de ${safe(item.title)}">▶</button><button class="card-add ${saved.has(item.id)?"saved":""}" data-save="${item.id}" aria-label="${saved.has(item.id)?"Retirer de":"Ajouter à"} ma liste">+</button></div>
    <div class="card-info"><div><strong>${safe(item.title)}</strong><span>${safe(item.type)} · ${item.year} · ${safe(item.meta)}</span></div><b class="card-score">${item.match}%</b></div>
  </article>`;
}

function row(title, items, isContinue = false) {
  if (!items.length) return "";
  return `<section class="catalog-row"><h3 class="row-title">${safe(title)} <span>↗</span></h3><div class="card-track ${isContinue?"continue-track":""}">${items.map((item,index)=>card(item,index,isContinue)).join("")}</div></section>`;
}

function render() {
  const query = searchInput.value.trim().toLocaleLowerCase("fr");
  const searching = query.length > 0;
  const hero = document.querySelector("#hero");
  hero.hidden = section !== "home" || searching;
  homeView.hidden = detailActive;
  detailView.hidden = !detailActive;
  document.querySelector("#filterBar").hidden = section === "list" || searching;

  document.querySelectorAll(".menu-link").forEach((button) => button.classList.toggle("active",button.dataset.page===section));
  document.querySelectorAll(".filter-chip").forEach((button) => button.classList.toggle("active",button.dataset.genre===genre));

  let items = [...titles];
  if (section === "series") items = items.filter((item)=>item.type==="Série");
  if (section === "films") items = items.filter((item)=>item.type==="Film");
  if (section === "list") items = items.filter((item)=>saved.has(item.id));
  if (genre !== "all" && section !== "list" && !searching) items = items.filter((item)=>item.genre===genre);
  if (searching) items = titles.filter((item)=>`${item.title} ${item.genre} ${item.type}`.toLocaleLowerCase("fr").includes(query));

  const sectionTitle = document.querySelector("#sectionTitle");
  const sectionEyebrow = document.querySelector("#sectionEyebrow");
  if (searching) {
    sectionTitle.textContent = `Résultats (${items.length})`;
    sectionEyebrow.textContent = "VOTRE RECHERCHE";
    catalog.innerHTML = items.length?row("Résultats",items):`<div class="empty-state"><strong>Rien à l’horizon.</strong>Essayez un autre titre ou une autre ambiance.</div>`;
  } else if (section === "list") {
    sectionTitle.textContent = "Ma liste";
    sectionEyebrow.textContent = "VOTRE COLLECTION";
    catalog.innerHTML = items.length?row("À regarder plus tard",items):`<div class="empty-state"><strong>La suite s’écrit ici.</strong>Ajoutez un titre avec le petit bouton +.</div>`;
  } else if (section === "trending") {
    sectionTitle.textContent = "Tendances MIRA";
    sectionEyebrow.textContent = "LES TITRES DU MOMENT";
    const popular = [...items].sort((a,b)=>b.match-a.match);
    catalog.innerHTML = row("Les plus regardés cette semaine",popular)+row("À ne pas manquer",popular.slice(3,10));
  } else if (section === "series" || section === "films" || genre !== "all") {
    sectionTitle.textContent = section === "series"?"Séries":section === "films"?"Films":genre;
    sectionEyebrow.textContent = section === "series"?"À SUIVRE ÉPISODE APRÈS ÉPISODE":section === "films"?"LE GRAND ÉCRAN, À LA MAISON":"LA SÉLECTION DU GENRE";
    catalog.innerHTML = row("La sélection MIRA",items)+row("Vos coups de cœur",[...items].sort((a,b)=>b.match-a.match).slice(0,7));
  } else {
    sectionTitle.textContent = "Recommandé pour vous";
    sectionEyebrow.textContent = "VOTRE PROCHAINE OBSESSION";
    const continueItems = titles.filter((item)=>item.progress>0);
    const popular = [...titles].sort((a,b)=>b.match-a.match).slice(0,8);
    const newItems = titles.filter((item)=>item.badge.includes("NOUVEAU")||item.badge.includes("ORIGINAL"));
    catalog.innerHTML = row("Continuer à regarder",continueItems,true)+row("Tendance cette semaine",popular)+row("Nouveautés",newItems)+row("À découvrir",titles.filter((item)=>item.genre==="Science-fiction"||item.genre==="Fantastique"||item.genre==="Mystère"));
  }

  document.querySelector("#listCount").textContent = saved.size;
  document.querySelector("#libraryCount").textContent = `${items.length} TITRES`;
  const heroList = document.querySelector("#heroList");
  const featureSaved = saved.has(feature.id);
  heroList.classList.toggle("is-saved", featureSaved);
  heroList.setAttribute("aria-label", featureSaved ? "Retirer de ma liste" : "Ajouter à ma liste");
  heroList.title = featureSaved ? "Retirer de ma liste" : "Ajouter à ma liste";
  document.querySelector("#modalAdd").classList.toggle("saved", saved.has(currentTitle.id));
  document.querySelector("#detailAdd").classList.toggle("saved", saved.has(currentTitle.id));
  document.querySelector("#detailAdd").setAttribute("aria-label", saved.has(currentTitle.id) ? "Retirer de ma liste" : "Ajouter à ma liste");
}

function toggleSaved(item) {
  const added = !saved.has(item.id);
  if (added) saved.add(item.id); else saved.delete(item.id);
  localStorage.setItem("mira-my-list",JSON.stringify([...saved]));
  document.querySelector("#listCount").textContent = saved.size;
  document.querySelector("#modalAdd").classList.toggle("saved",saved.has(item.id));
  document.querySelector("#modalAdd").setAttribute("aria-label",saved.has(item.id)?"Retirer de ma liste":"Ajouter à ma liste");
  showToast(added?`« ${item.title} » ajouté à votre collection`:`« ${item.title} » retiré de votre collection`);
  render();
}

function episodeMarkup(item, compact = false) {
  return (item.episodes || []).map((name, index) => {
    const episodeImage = titles[(titles.indexOf(item) + index + 1) % titles.length].image;
    return `<button class="episode-card ${compact ? "compact" : ""}" data-play-episode="${index}" aria-label="Lire l’épisode ${index + 1} : ${safe(name)}">
    <span class="episode-thumb" style="--episode-image: url('${safe(episodeImage)}')"><b>${String(index + 1).padStart(2, "0")}</b><i>▶</i></span>
    <span class="episode-copy"><strong>${safe(name)}</strong><small>Saison 1 · ${38 + (index % 4) * 3} min</small>${compact ? "" : `<span>${safe(item.description)}</span>`}</span>
  </button>`;
  }).join("");
}

function openTitle(item) {
  currentTitle = item;
  detailActive = true;
  document.querySelector("#detailBackdrop").style.backgroundImage = `linear-gradient(90deg, rgba(7,9,13,.97) 0%, rgba(7,9,13,.79) 37%, rgba(7,9,13,.2) 76%), linear-gradient(0deg, #0b0d12 0%, transparent 42%, rgba(8,10,14,.2) 100%), url("${item.image}")`;
  document.querySelector("#detailType").textContent = `${item.badge} · ${item.type.toUpperCase()}`;
  document.querySelector("#detailTitle").textContent = item.title;
  document.querySelector("#detailFacts").innerHTML = `<span class="detail-match">${item.match}% POUR VOUS</span><span>${item.year}</span><span>${safe(item.meta)}</span><span class="detail-rating">12+</span><span>HD</span>`;
  document.querySelector("#detailDescription").textContent = item.description;
  document.querySelector("#detailPlayLabel").textContent = item.progress ? "Reprendre" : "Lecture";
  document.querySelector("#detailAdd").classList.toggle("saved", saved.has(item.id));
  document.querySelector("#detailAdd").setAttribute("aria-label", saved.has(item.id) ? "Retirer de ma liste" : "Ajouter à ma liste");
  document.querySelector("#detailIndex").textContent = String(titles.indexOf(item) + 1).padStart(2, "0");
  document.querySelector("#detailPages").innerHTML = titles.map((title, index) => `<button class="detail-page ${title.id === item.id ? "active" : ""}" data-detail-id="${title.id}" aria-label="Ouvrir ${safe(title.title)}"></button>`).join("");
  document.querySelector("#overviewTitle").textContent = item.title;
  document.querySelector("#overviewDescription").textContent = item.description;
  document.querySelector("#overviewMatch").textContent = `${item.match}%`;
  document.querySelector("#overviewTags").innerHTML = [item.genre, item.type, `${item.year}`, "HD", "Audio immersif"].map((tag) => `<span>${safe(tag)}</span>`).join("");
  document.querySelector("#aboutGrid").innerHTML = `<div><span>Genre</span><strong>${safe(item.genre)}</strong></div><div><span>Année</span><strong>${item.year}</strong></div><div><span>Format</span><strong>${safe(item.meta)}</strong></div><div><span>Création</span><strong>${safe(item.creator || "MIRA Studio")}</strong></div><div><span>Avec</span><strong>${safe(item.cast || "Une distribution MIRA")}</strong></div>`;
  const isSeries = item.type === "Série";
  document.querySelector("#episodesTab").hidden = !isSeries;
  document.querySelector("#episodeList").innerHTML = episodeMarkup(item);
  document.querySelector("#detailRail").innerHTML = isSeries
    ? `<div class="rail-head"><span>À SUIVRE</span><button class="season-select" id="railSeason">Saison 1 <i>⌄</i></button></div><div class="rail-episodes">${episodeMarkup(item, true)}</div><button class="rail-more" data-open-episodes>Voir tous les épisodes <span>→</span></button>`
    : `<div class="rail-head"><span>À DÉCOUVRIR</span><b>Films similaires</b></div><div class="rail-picks">${titles.filter((other) => other.id !== item.id && other.genre === item.genre).slice(0, 3).map((other) => `<button class="rail-pick" data-open="${other.id}"><span style="--episode-image:url('${safe(other.image)}')"></span><b>${safe(other.title)}</b><small>${other.year} · ${safe(other.meta)}</small></button>`).join("")}</div>`;
  document.querySelector("#suggestionContent").innerHTML = row("À découvrir ensuite", [...titles].filter((other) => other.id !== item.id).sort((a, b) => b.match - a.match).slice(0, 8));
  document.querySelectorAll(".detail-tab").forEach((tab) => tab.classList.toggle("active", tab.dataset.tab === "overview"));
  document.querySelectorAll(".detail-panel").forEach((panel) => panel.classList.toggle("active", panel.id === "overviewPanel"));
  detailView.hidden = false;
  homeView.hidden = true;
  document.body.classList.add("detail-open");
  document.title = `${item.title} — MIRA`;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openPreview(item) {
  currentTitle = item;
  document.querySelector("#modalTitle").textContent = item.title;
  document.querySelector("#modalDescription").textContent = item.description;
  document.querySelector("#modalMeta").textContent = `${item.match}% POUR VOUS · ${item.year} · ${item.type.toUpperCase()} · ${item.meta}`;
  document.querySelector("#modalTags").innerHTML = [item.genre, "HD", "Audio immersif"].map((tag) => `<span>${safe(tag)}</span>`).join("");
  document.querySelector("#modalAdd").classList.toggle("saved", saved.has(item.id));
  document.querySelector("#modalAdd").setAttribute("aria-label", saved.has(item.id) ? "Retirer de ma liste" : "Ajouter à ma liste");
  document.querySelector("#modalPlayerLabel").textContent = "BANDE-ANNONCE · LECTURE SIMULÉE";
  document.querySelector("#modalStageArt").style.backgroundImage = `url("${item.image}")`;
  document.querySelector("#modalPlay").dataset.playing = "false";
  modal.hidden = false;
  document.body.classList.add("modal-open");
  document.querySelector("#modalClose").focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.classList.remove("modal-open");
}

function closeDetail() {
  detailActive = false;
  detailView.hidden = true;
  homeView.hidden = false;
  document.body.classList.remove("detail-open");
  document.title = "MIRA — Films et séries";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openMenu() {
  searchPopover.hidden = true;
  menuBackdrop.hidden = false;
  document.body.classList.add("menu-open");
  document.querySelector("#menuToggle").setAttribute("aria-expanded", "true");
}

function closeMenu() {
  menuBackdrop.hidden = true;
  document.body.classList.remove("menu-open");
  document.querySelector("#menuToggle").setAttribute("aria-expanded", "false");
}

function showPage(page) {
  detailActive = false;
  section = page;
  genre = "all";
  searchInput.value = "";
  searchPopover.hidden = true;
  document.body.classList.remove("detail-open");
  document.title = "MIRA — Films et séries";
  render();
  closeMenu();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".filter-chip").forEach((button)=>button.addEventListener("click",()=>{genre=button.dataset.genre;render();}));
document.querySelector("#heroWatch").addEventListener("click",()=>openTitle(feature));
document.querySelector("#heroTrailer").addEventListener("click",()=>openPreview(feature));
document.querySelector("#heroList").addEventListener("click",()=>toggleSaved(feature));
catalog.addEventListener("click",(event)=>{
  const saveButton=event.target.closest("[data-save]");
  if(saveButton){event.stopPropagation();const item=titles.find((title)=>title.id===saveButton.dataset.save);if(item)toggleSaved(item);return;}
  const previewButton=event.target.closest("[data-preview]");
  if(previewButton){const item=titles.find((title)=>title.id===previewButton.dataset.preview);if(item)openPreview(item);return;}
  const openButton=event.target.closest("[data-open]");
  if(openButton){const item=titles.find((title)=>title.id===openButton.dataset.open);if(item)openTitle(item);}
});
detailView.addEventListener("click",(event)=>{
  if(event.target.closest("#railSeason")){showToast("Saison 1 · tous les épisodes");return;}
  const pageButton=event.target.closest("[data-detail-id]");
  if(pageButton){const item=titles.find((title)=>title.id===pageButton.dataset.detailId);if(item)openTitle(item);return;}
  const episodeButton=event.target.closest("[data-play-episode]");
  if(episodeButton){openPreview(currentTitle);return;}
  if(event.target.closest("[data-open-episodes]")){document.querySelector('[data-tab="episodes"]').click();return;}
  const openButton=event.target.closest("[data-open]");
  if(openButton){const item=titles.find((title)=>title.id===openButton.dataset.open);if(item)openTitle(item);}
});
document.querySelector("#menuToggle").addEventListener("click",()=>menuBackdrop.hidden?openMenu():closeMenu());
document.querySelector("#menuClose").addEventListener("click",closeMenu);
document.querySelector("#menuDismiss").addEventListener("click",closeMenu);
document.querySelectorAll(".menu-link").forEach((button)=>button.addEventListener("click",()=>showPage(button.dataset.page)));
document.querySelectorAll("[data-drawer-genre]").forEach((button)=>button.addEventListener("click",()=>{section="home";genre=button.dataset.drawerGenre;searchInput.value="";searchPopover.hidden=true;detailActive=false;document.body.classList.remove("detail-open");document.title="MIRA — Films et séries";render();closeMenu();window.scrollTo({top:0,behavior:"smooth"});}));
document.querySelector("#brandHome").addEventListener("click",(event)=>{event.preventDefault();showPage("home");});
document.querySelector("#footerHome").addEventListener("click",(event)=>{event.preventDefault();showPage("home");});
document.querySelector("#detailBack").addEventListener("click",closeDetail);
document.querySelectorAll(".detail-tab").forEach((tab)=>tab.addEventListener("click",()=>{
  document.querySelectorAll(".detail-tab").forEach((item)=>item.classList.toggle("active",item===tab));
  document.querySelectorAll(".detail-panel").forEach((panel)=>panel.classList.toggle("active",panel.id===`${tab.dataset.tab}Panel`));
}));
document.querySelector("#detailPlay").addEventListener("click",()=>openPreview(currentTitle));
document.querySelector("#detailTrailer").addEventListener("click",()=>openPreview(currentTitle));
document.querySelector("#detailAdd").addEventListener("click",()=>toggleSaved(currentTitle));
document.querySelector("#seasonSelect").addEventListener("click",()=>showToast("Saison 1 · tous les épisodes"));
document.querySelector("#modalClose").addEventListener("click",closeModal);
modal.addEventListener("click",(event)=>{if(event.target===modal)closeModal();});
document.addEventListener("keydown",(event)=>{
  if(detailActive&&modal.hidden&&(event.key==="ArrowRight"||event.key==="ArrowLeft")){
    const index=titles.indexOf(currentTitle);const direction=event.key==="ArrowRight"?1:-1;openTitle(titles[(index+direction+titles.length)%titles.length]);return;
  }
  if(event.key==="Escape"&&!modal.hidden){closeModal();return;}
  if(event.key==="Escape"&&!menuBackdrop.hidden){closeMenu();return;}
  if(event.key==="Escape"&&detailActive){closeDetail();return;}
  if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==="k"){event.preventDefault();if(detailActive)closeDetail();closeMenu();searchPopover.hidden=false;searchInput.focus();}
});
document.querySelector("#modalAdd").addEventListener("click",()=>toggleSaved(currentTitle));
document.querySelector("#modalWatch").addEventListener("click",()=>{document.querySelector("#modalPlayerLabel").textContent="LECTURE SIMULÉE · CONNECTEZ VOS PROPRES VIDÉOS";showToast("Aucun flux vidéo n’est connecté à cette maquette.");});
document.querySelector("#modalPlay").addEventListener("click",(event)=>{
  const button=event.currentTarget;const playing=button.dataset.playing!=="true";button.dataset.playing=String(playing);
  document.querySelector("#modalPlayerLabel").textContent=playing?"BANDE-ANNONCE EN COURS · LECTURE SIMULÉE":"BANDE-ANNONCE · LECTURE SIMULÉE";
});
document.querySelector("#searchToggle").addEventListener("click",()=>{if(detailActive)closeDetail();closeMenu();searchPopover.hidden=false;searchInput.focus();});
document.querySelector("#searchClose").addEventListener("click",()=>{searchPopover.hidden=true;searchInput.value="";render();});
searchInput.addEventListener("input",render);
searchInput.addEventListener("keydown",(event)=>{if(event.key==="Escape"){searchInput.value="";searchPopover.hidden=true;render();}});
document.querySelector("#profileButton").addEventListener("click",()=>{window.location.href="downloads.html#compte";});
window.addEventListener("scroll",()=>document.querySelector("#topbar").classList.toggle("scrolled",window.scrollY>18),{passive:true});

render();
