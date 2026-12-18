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
  { id: "creed-ii", title: "Creed II", genre: "Drame", type: "Film", year: 2018, meta: "2 h 10", match: 96, palette: "ember", badge: "BANDE-ANNONCE OFFICIELLE", image: "https://img.youtube.com/vi/cPNVNqn4T9I/maxresdefault.jpg", progress: 0, cast: "Michael B. Jordan · Sylvester Stallone · Tessa Thompson", youtubeId: "cPNVNqn4T9I", description: "Adonis Creed affronte un adversaire lié au passé de sa famille. Rocky l’accompagne dans ce combat où il devra trouver ce qui fait un champion." },
  { id: "sintel", title: "Sintel", genre: "Fantastique", type: "Film", year: 2010, meta: "15 min", match: 90, palette: "violet", badge: "FILM LIBRE · CC BY 3.0", image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1000&q=80", progress: 0, creator: "Blender Foundation · Durian Open Movie Project", cast: "Court métrage d’animation", videoUrl: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/79/Sintel_movie_-_Blender_Fondation.ogv/Sintel_movie_-_Blender_Fondation.ogv.1080p.vp9.webm", license: "Creative Commons Attribution 3.0 (CC BY 3.0)", licenseUrl: "https://creativecommons.org/licenses/by/3.0/", sourceUrl: "https://durian.blender.org/", description: "Sintel part à la recherche de son dragon disparu dans ce court métrage d’animation de la Blender Foundation. Film libre utilisé ici pour tester le lecteur. © Blender Foundation, sous licence CC BY 3.0." },
];

const feature = titles[0];
const supabaseClient = window.MIRA_SUPABASE_CONFIG && window.supabase
  ? window.supabase.createClient(window.MIRA_SUPABASE_CONFIG.url, window.MIRA_SUPABASE_CONFIG.publishableKey)
  : null;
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
let modalMode = "trailer";

function safe(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}

function youtubeIdFromUrl(value) {
  if (!value) return "";
  try {
    const url = new URL(value);
    if (url.hostname.endsWith("youtu.be")) return url.pathname.slice(1).split("/")[0];
    if (url.hostname.includes("youtube.com")) return url.searchParams.get("v") || url.pathname.split("/").filter(Boolean).pop() || "";
  } catch {}
  return "";
}

function fromDatabaseTitle(record) {
  const trailerUrl = record.trailer_url || "";
  const youtubeId = youtubeIdFromUrl(trailerUrl);
  return {
    id: record.id,
    title: record.title,
    genre: record.genre || "Drame",
    type: record.kind || "Film",
    year: record.release_year || "",
    meta: record.duration || (record.kind === "Série" ? "Série" : "Film"),
    match: 97,
    palette: "night",
    badge: "AJOUTÉ PAR MIRA STUDIO",
    image: record.backdrop_url || record.poster_url || "",
    posterImage: record.poster_url || record.backdrop_url || "",
    trailerUrl: youtubeId ? "" : trailerUrl,
    youtubeId,
    videoTracks: Array.isArray(record.video_tracks) ? record.video_tracks : [],
    subtitles: Array.isArray(record.subtitles) ? record.subtitles : [],
    posterPath: record.poster_path || "",
    backdropPath: record.backdrop_path || "",
    trailerPath: record.trailer_path || "",
    progress: 0,
    creator: "MIRA Studio",
    cast: (Array.isArray(record.video_tracks) ? record.video_tracks : []).map((track) => track.label).join(" · ") || "Médias MIRA",
    description: record.description || "",
    published: record.is_published,
  };
}

async function loadStudioTitles() {
  if (!supabaseClient) return;
  const { data, error } = await supabaseClient.from("mira_titles").select("*").eq("is_published", true).order("created_at", { ascending: false });
  if (error) {
    console.info("Catalogue MIRA Studio non connecté :", error.message);
    return;
  }
  const knownIds = new Set(titles.map((item) => item.id));
  for (const record of data || []) if (!knownIds.has(record.id)) titles.push(fromDatabaseTitle(record));
  render();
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
      <span class="poster-art poster-${item.palette}" style="--poster-image: url('${safe(item.posterImage || item.image)}')" aria-hidden="true">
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
  document.querySelector("#detailPlayLabel").textContent = item.progress ? "Reprendre" : (item.videoTracks?.length || item.videoUrl) ? "Lecture" : (item.trailerUrl || item.youtubeId) ? "Bande-annonce" : "Aperçu";
  document.querySelector("#detailAdd").classList.toggle("saved", saved.has(item.id));
  document.querySelector("#detailAdd").setAttribute("aria-label", saved.has(item.id) ? "Retirer de ma liste" : "Ajouter à ma liste");
  document.querySelector("#detailIndex").textContent = String(titles.indexOf(item) + 1).padStart(2, "0");
  document.querySelector("#detailTotal").textContent = String(titles.length).padStart(2, "0");
  document.querySelector("#detailPages").innerHTML = titles.map((title, index) => `<button class="detail-page ${title.id === item.id ? "active" : ""}" data-detail-id="${title.id}" aria-label="Ouvrir ${safe(title.title)}"></button>`).join("");
  document.querySelector("#overviewTitle").textContent = item.title;
  document.querySelector("#overviewDescription").textContent = item.description;
  document.querySelector("#overviewMatch").textContent = `${item.match}%`;
  const audioLabels = (item.videoTracks || []).map((track) => track.label || track.language).filter(Boolean);
  const contentTags = [item.genre, item.type, item.year, item.videoTracks?.length ? `Audio ${audioLabels.join(" · ")}` : "HD", item.subtitles?.length ? "Sous-titres" : ""] .filter(Boolean);
  document.querySelector("#overviewTags").innerHTML = contentTags.map((tag) => `<span>${safe(tag)}</span>`).join("");
  document.querySelector("#aboutGrid").innerHTML = `<div><span>Genre</span><strong>${safe(item.genre)}</strong></div><div><span>Année</span><strong>${item.year}</strong></div><div><span>Format</span><strong>${safe(item.meta)}</strong></div><div><span>Création</span><strong>${safe(item.creator || "MIRA Studio")}</strong></div><div><span>Avec / versions audio</span><strong>${safe(item.cast || "Une distribution MIRA")}</strong></div>${item.subtitles?.length ? `<div><span>Sous-titres</span><strong>${safe(item.subtitles.map((track) => track.label || track.language).join(" · "))}</strong></div>` : ""}${item.license ? `<div><span>Licence</span><strong><a href="${safe(item.licenseUrl)}" target="_blank" rel="noopener">${safe(item.license)}</a></strong></div><div><span>Source du film</span><strong><a href="${safe(item.sourceUrl)}" target="_blank" rel="noopener">Blender Open Movie ↗</a></strong></div>` : ""}`;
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

function resolvePlayback(item, mode = "trailer") {
  const videoTracks = item.videoTracks || [];
  const selectedLanguage = document.querySelector("#modalLanguage")?.value;
  const selectedTrack = videoTracks.find((track) => track.language === selectedLanguage) || videoTracks[0];
  if (mode === "movie" && selectedTrack?.url) return { kind: "video", url: selectedTrack.url, track: selectedTrack };
  if (mode === "movie" && item.videoUrl) return { kind: "video", url: item.videoUrl, track: null };
  const trailerUrl = item.trailerUrl || "";
  const trailerYoutubeId = item.youtubeId || youtubeIdFromUrl(trailerUrl);
  if (trailerYoutubeId) return { kind: "youtube", youtubeId: trailerYoutubeId, label: "Bande-annonce officielle" };
  if (trailerUrl) return { kind: "video", url: trailerUrl, track: null, isTrailer: true };
  if (selectedTrack?.url) return { kind: "video", url: selectedTrack.url, track: selectedTrack };
  if (item.videoUrl) return { kind: "video", url: item.videoUrl, track: null };
  return null;
}

function openPreview(item, mode = "trailer") {
  resetModalPlayer();
  currentTitle = item;
  modalMode = mode;
  document.querySelector("#modalTitle").textContent = item.title;
  document.querySelector("#modalDescription").textContent = item.description;
  document.querySelector("#modalMeta").textContent = `${item.match}% POUR VOUS · ${item.year} · ${item.type.toUpperCase()} · ${item.meta}`;
  document.querySelector("#modalTags").innerHTML = [item.genre, ...(item.videoTracks || []).map((track) => track.label || track.language), item.subtitles?.length ? "Sous-titres" : "HD"].filter(Boolean).map((tag) => `<span>${safe(tag)}</span>`).join("");
  document.querySelector("#modalAdd").classList.toggle("saved", saved.has(item.id));
  document.querySelector("#modalAdd").setAttribute("aria-label", saved.has(item.id) ? "Retirer de ma liste" : "Ajouter à ma liste");
  const languageWrap = document.querySelector("#modalLanguageWrap");
  const languageSelect = document.querySelector("#modalLanguage");
  languageSelect.innerHTML = (item.videoTracks || []).map((track) => `<option value="${safe(track.language)}">${safe(track.label || track.language)}</option>`).join("");
  languageWrap.hidden = mode !== "movie" || (item.videoTracks || []).length < 2;
  const media = resolvePlayback(item, mode);
  document.querySelector("#modalPlayerLabel").textContent = media?.kind === "youtube" ? "BANDE-ANNONCE OFFICIELLE · YOUTUBE" : media?.isTrailer ? "BANDE-ANNONCE · LECTURE EN DIRECT" : item.license ? "FILM LIBRE · BLENDER FOUNDATION · CC BY 3.0" : media ? "LECTURE · MÉDIAS MIRA STUDIO" : "APERÇU · AUCUNE VIDÉO CONNECTÉE";
  document.querySelector("#modalStageArt").style.backgroundImage = `url("${item.image}")`;
  document.querySelector("#modalPlay").dataset.playing = "false";
  const canPlay = Boolean(media);
  document.querySelector("#modalPlay").disabled = !canPlay;
  const watchButton = document.querySelector("#modalWatch");
  watchButton.disabled = !canPlay;
  watchButton.innerHTML = `<span class="play-small">▶</span> ${mode === "movie" && (item.videoTracks?.length || item.videoUrl) ? "Lire le film" : media ? "Voir la bande-annonce" : "Vidéo indisponible"}`;
  modal.hidden = false;
  document.body.classList.add("modal-open");
  document.querySelector("#modalClose").focus();
}

function closeModal() {
  resetModalPlayer();
  modal.hidden = true;
  document.body.classList.remove("modal-open");
}

function resetModalPlayer() {
  const stage = document.querySelector("#modalStage");
  stage.querySelectorAll(".modal-playback").forEach((player) => player.remove());
  stage.classList.remove("is-playing");
  const playButton = document.querySelector("#modalPlay");
  if (playButton) playButton.dataset.playing = "false";
}

function startPlayback(item) {
  const media = resolvePlayback(item, modalMode);
  if (!media) {
    showToast("Aucune vidéo autorisée n’est reliée à ce titre pour le moment.");
    return;
  }
  resetModalPlayer();
  const stage = document.querySelector("#modalStage");
  let player;
  if (media.kind === "youtube") {
    player = document.createElement("iframe");
    player.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(media.youtubeId)}?autoplay=1&rel=0`;
    player.title = `Bande-annonce officielle de ${item.title}`;
    player.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    player.allowFullscreen = true;
  } else {
    player = document.createElement("video");
    player.src = media.url;
    player.controls = true;
    player.autoplay = true;
    player.playsInline = true;
    player.preload = "metadata";
    (item.subtitles || []).forEach((subtitle, index) => {
      if (!subtitle.url) return;
      const track = document.createElement("track");
      track.kind = "subtitles";
      track.src = subtitle.url;
      track.srclang = subtitle.language || `sub${index + 1}`;
      track.label = subtitle.label || subtitle.language || `Sous-titres ${index + 1}`;
      player.appendChild(track);
    });
  }
  player.className = "modal-playback";
  stage.appendChild(player);
  stage.classList.add("is-playing");
  document.querySelector("#modalPlay").dataset.playing = "true";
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
document.querySelectorAll(".menu-link[data-page]").forEach((button)=>button.addEventListener("click",()=>showPage(button.dataset.page)));
document.querySelectorAll("[data-drawer-genre]").forEach((button)=>button.addEventListener("click",()=>{section="home";genre=button.dataset.drawerGenre;searchInput.value="";searchPopover.hidden=true;detailActive=false;document.body.classList.remove("detail-open");document.title="MIRA — Films et séries";render();closeMenu();window.scrollTo({top:0,behavior:"smooth"});}));
document.querySelector("#brandHome").addEventListener("click",(event)=>{event.preventDefault();showPage("home");});
document.querySelector("#footerHome").addEventListener("click",(event)=>{event.preventDefault();showPage("home");});
document.querySelector("#detailBack").addEventListener("click",closeDetail);
document.querySelectorAll(".detail-tab").forEach((tab)=>tab.addEventListener("click",()=>{
  document.querySelectorAll(".detail-tab").forEach((item)=>item.classList.toggle("active",item===tab));
  document.querySelectorAll(".detail-panel").forEach((panel)=>panel.classList.toggle("active",panel.id===`${tab.dataset.tab}Panel`));
}));
document.querySelector("#detailPlay").addEventListener("click",()=>openPreview(currentTitle,(currentTitle.videoTracks?.length || currentTitle.videoUrl) ? "movie" : "trailer"));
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
document.querySelector("#modalWatch").addEventListener("click",()=>startPlayback(currentTitle));
document.querySelector("#modalPlay").addEventListener("click",()=>startPlayback(currentTitle));
document.querySelector("#modalLanguage").addEventListener("change",()=>{
  if (!modal.hidden && modalMode === "movie" && document.querySelector("#modalStage").classList.contains("is-playing")) startPlayback(currentTitle);
});
document.querySelector("#searchToggle").addEventListener("click",()=>{if(detailActive)closeDetail();closeMenu();searchPopover.hidden=false;searchInput.focus();});
document.querySelector("#searchClose").addEventListener("click",()=>{searchPopover.hidden=true;searchInput.value="";render();});
searchInput.addEventListener("input",render);
searchInput.addEventListener("keydown",(event)=>{if(event.key==="Escape"){searchInput.value="";searchPopover.hidden=true;render();}});
document.querySelector("#profileButton").addEventListener("click",()=>{window.location.href="downloads.html#compte";});
window.addEventListener("scroll",()=>document.querySelector("#topbar").classList.toggle("scrolled",window.scrollY>18),{passive:true});

render();
loadStudioTitles();
