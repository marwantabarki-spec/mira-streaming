const config = window.MIRA_SUPABASE_CONFIG;
const supabaseClient = config && window.supabase
  ? window.supabase.createClient(config.url, config.publishableKey)
  : null;

const authPanel = document.querySelector("#authPanel");
const setupPanel = document.querySelector("#setupPanel");
const workspace = document.querySelector("#workspace");
const loginForm = document.querySelector("#loginForm");
const loginMessage = document.querySelector("#loginMessage");
const editorMessage = document.querySelector("#editorMessage");
const signOutButton = document.querySelector("#signOutButton");
const titleForm = document.querySelector("#titleForm");
const libraryList = document.querySelector("#libraryList");
const extraTrackRows = document.querySelector("#extraTrackRows");
const uploadStatus = document.querySelector("#uploadStatus");
const uploadProgress = document.querySelector("#uploadProgress");
const uploadStatusText = document.querySelector("#uploadStatusText");
const uploadPercent = document.querySelector("#uploadPercent");
let activeUser = null;
let titles = [];
let currentRecord = null;
let toastTimer;

function safe(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}

function showMessage(node, message, kind = "") {
  node.textContent = message;
  node.className = `form-message ${kind}`.trim();
}

function toast(message) {
  const node = document.querySelector("#adminToast");
  node.textContent = message;
  node.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => node.classList.remove("show"), 3000);
}

function showAuth() {
  authPanel.hidden = false;
  setupPanel.hidden = true;
  workspace.hidden = true;
  signOutButton.hidden = true;
}

function showSetup(message) {
  authPanel.hidden = true;
  setupPanel.hidden = false;
  workspace.hidden = true;
  signOutButton.hidden = !activeUser;
  if (message) document.querySelector("#setupMessage").textContent = message;
}

function showWorkspace() {
  authPanel.hidden = true;
  setupPanel.hidden = true;
  workspace.hidden = false;
  signOutButton.hidden = false;
}

async function checkAdmin() {
  if (!supabaseClient) {
    showSetup("La connexion Supabase n’est pas chargée. Recharge la page quand tu es en ligne.");
    return;
  }
  const { data: { session } } = await supabaseClient.auth.getSession();
  activeUser = session?.user || null;
  if (!activeUser) {
    showAuth();
    return;
  }
  const { data, error } = await supabaseClient
    .from("mira_admins")
    .select("user_id")
    .eq("user_id", activeUser.id)
    .maybeSingle();
  if (error || !data) {
    showSetup(error ? "La base Studio n’est pas encore prête. Exécute le SQL indiqué dans le guide ci-dessous, puis ajoute ton compte administrateur." : "Ton compte est connecté, mais n’a pas encore le rôle Studio. Suis les trois étapes de configuration ci-dessous.");
    return;
  }
  showWorkspace();
  await loadLibrary();
}

async function loadLibrary() {
  libraryList.innerHTML = `<p class="library-empty">Chargement du catalogue…</p>`;
  const { data, error } = await supabaseClient.from("mira_titles").select("*").order("created_at", { ascending: false });
  if (error) {
    libraryList.innerHTML = `<p class="library-empty">${safe(error.message)}</p>`;
    return;
  }
  titles = data || [];
  document.querySelector("#titleCount").textContent = String(titles.length);
  if (!titles.length) {
    libraryList.innerHTML = `<p class="library-empty">Aucun titre pour le moment. Crée ta première fiche avec le bouton « Nouveau titre ».</p>`;
    return;
  }
  libraryList.innerHTML = titles.map((item) => `<button class="library-item ${currentRecord?.id === item.id ? "active" : ""}" data-edit="${safe(item.id)}">
    <span class="library-poster" style="background-image:url('${safe(item.poster_url || item.backdrop_url || "")}')"></span>
    <span class="library-copy"><b>${safe(item.title)}</b><small>${safe(item.kind)} · ${safe(item.release_year || "Année non précisée")}</small></span>
    <i class="library-state ${item.is_published ? "live" : ""}" title="${item.is_published ? "Publié" : "Brouillon"}"></i>
  </button>`).join("");
}

function readableSize(bytes) {
  if (!bytes) return "";
  const units = ["o", "Ko", "Mo", "Go"];
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) { value /= 1024; unit++; }
  return `${value.toFixed(unit > 0 ? 1 : 0)} ${units[unit]}`;
}

function updateFileHint(inputId, hintId, emptyText) {
  const input = document.getElementById(inputId);
  const hint = document.getElementById(hintId);
  if (!input || !hint) return;
  input.addEventListener("change", () => {
    const file = input.files?.[0];
    hint.textContent = file ? `${file.name} · ${readableSize(file.size)}` : emptyText;
  });
}

function addExtraTrackRow(track = null) {
  const row = document.createElement("div");
  row.className = "extra-track-row";
  if (track) row.dataset.track = JSON.stringify(track);
  row.innerHTML = `<input class="extra-track-label" maxlength="40" aria-label="Nom de la version audio" placeholder="Ex. VO japonaise" value="${safe(track?.label || "")}" /><label class="file-field"><input class="extra-track-file" type="file" accept="video/*" aria-label="Fichier vidéo pour cette version" /><small>${track?.url ? `Fichier déjà importé · ${safe(track.label || track.language)}` : "Choisis le fichier vidéo"}</small></label><button class="extra-track-remove" type="button" title="Retirer cette version">×</button>`;
  const input = row.querySelector(".extra-track-file");
  input.addEventListener("change", () => {
    const file = input.files?.[0];
    row.querySelector("small").textContent = file ? `${file.name} · ${readableSize(file.size)}` : "Choisis le fichier vidéo";
  });
  row.querySelector(".extra-track-remove").addEventListener("click", () => row.remove());
  extraTrackRows.append(row);
}

function resetForm() {
  currentRecord = null;
  titleForm.reset();
  document.querySelector("#recordId").value = "";
  document.querySelector("#titleKind").value = "Film";
  document.querySelector("#titleYear").value = new Date().getFullYear();
  document.querySelector("#titlePublished").value = "true";
  document.querySelector("#editorKicker").textContent = "NOUVEAU CONTENU";
  document.querySelector("#editorTitle").textContent = "Créer une fiche";
  document.querySelector("#saveTitleButton").innerHTML = "Enregistrer le titre <span>→</span>";
  document.querySelector("#deleteTitleButton").hidden = true;
  document.querySelector("#posterCurrent").textContent = "PNG, JPG ou WebP · jusqu’à la limite du projet";
  document.querySelector("#backdropCurrent").textContent = "Format paysage conseillé · 16:9";
  document.querySelector("#trailerCurrent").textContent = "MP4 ou WebM recommandé";
  document.querySelector("#voCurrent").textContent = "Choisis le fichier vidéo original";
  document.querySelector("#vfCurrent").textContent = "Choisis le fichier doublé en français";
  document.querySelector("#subtitleCurrent").textContent = "WebVTT · fichier .vtt";
  extraTrackRows.innerHTML = "";
  uploadStatus.hidden = true;
  uploadProgress.value = 0;
  showMessage(editorMessage, "");
  document.querySelector("#rightsConfirm").checked = false;
  document.querySelector("#editorTitle").scrollIntoView({ behavior: "smooth", block: "center" });
}

function populateForm(item) {
  currentRecord = item;
  titleForm.reset();
  document.querySelector("#recordId").value = item.id;
  document.querySelector("#titleName").value = item.title || "";
  document.querySelector("#titleKind").value = item.kind || "Film";
  document.querySelector("#titleGenre").value = item.genre || "Drame";
  document.querySelector("#titleYear").value = item.release_year || "";
  document.querySelector("#titleDuration").value = item.duration || "";
  document.querySelector("#titlePublished").value = String(item.is_published);
  document.querySelector("#titleDescription").value = item.description || "";
  document.querySelector("#trailerUrl").value = item.trailer_url && !item.trailer_path ? item.trailer_url : "";
  const tracks = Array.isArray(item.video_tracks) ? item.video_tracks : [];
  const vo = tracks.find((track) => track.language === "vo");
  const vf = tracks.find((track) => track.language === "vf");
  document.querySelector("#voCurrent").textContent = vo?.url ? `Version déjà importée · ${vo.label || "VO"}` : "Choisis le fichier vidéo original";
  document.querySelector("#vfCurrent").textContent = vf?.url ? `Version déjà importée · ${vf.label || "VF"}` : "Choisis le fichier doublé en français";
  document.querySelector("#posterCurrent").textContent = item.poster_url ? "Affiche enregistrée · importe-en une autre pour la remplacer" : "PNG, JPG ou WebP · jusqu’à la limite du projet";
  document.querySelector("#backdropCurrent").textContent = item.backdrop_url ? "Image de fond enregistrée · importe-en une autre pour la remplacer" : "Format paysage conseillé · 16:9";
  document.querySelector("#trailerCurrent").textContent = item.trailer_url ? "Bande-annonce enregistrée · importe-en une autre pour la remplacer" : "MP4 ou WebM recommandé";
  const subtitles = Array.isArray(item.subtitles) ? item.subtitles : [];
  document.querySelector("#subtitleCurrent").textContent = subtitles.length ? `${subtitles.map((track) => track.label || track.language).join(" · ")} déjà enregistré(s)` : "WebVTT · fichier .vtt";
  if (subtitles[0]?.language) document.querySelector("#subtitleLanguage").value = subtitles[0].language;
  extraTrackRows.innerHTML = "";
  tracks.filter((track) => track.language !== "vo" && track.language !== "vf").forEach((track) => addExtraTrackRow(track));
  document.querySelector("#editorKicker").textContent = item.is_published ? "TITRE PUBLIÉ" : "BROUILLON";
  document.querySelector("#editorTitle").textContent = `Modifier « ${item.title} »`;
  document.querySelector("#saveTitleButton").innerHTML = "Enregistrer les modifications <span>→</span>";
  document.querySelector("#deleteTitleButton").hidden = false;
  document.querySelector("#rightsConfirm").checked = false;
  showMessage(editorMessage, "Les médias déjà présents restent conservés si tu ne choisis pas de nouveau fichier.");
  loadLibrary();
  document.querySelector("#editorTitle").scrollIntoView({ behavior: "smooth", block: "center" });
}

function randomId() {
  return window.crypto?.randomUUID ? window.crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function fileNameForStorage(file) {
  return file.name.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/^-+|-+$/g, "").slice(-110) || "media.bin";
}

function showUploadProgress(file, index, total) {
  uploadStatus.hidden = false;
  uploadStatusText.textContent = `${index + 1}/${total} · ${file.name}`;
  uploadPercent.textContent = "0 %";
  uploadProgress.value = 0;
}

async function uploadMedia(file, recordId, role, index, total) {
  if (!window.tus?.Upload) throw new Error("Le module d’envoi reprenable n’a pas chargé. Recharge la page.");
  const path = `${recordId}/${role}-${Date.now()}-${fileNameForStorage(file)}`;
  const { data: { session } } = await supabaseClient.auth.getSession();
  if (!session?.access_token) throw new Error("Ta session a expiré. Reconnecte-toi au Studio.");
  showUploadProgress(file, index, total);
  return new Promise((resolve, reject) => {
    const upload = new window.tus.Upload(file, {
      endpoint: `https://${config.projectId}.storage.supabase.co/storage/v1/upload/resumable`,
      retryDelays: [0, 3000, 5000, 10000, 20000],
      headers: { authorization: `Bearer ${session.access_token}`, apikey: config.publishableKey, "x-upsert": "true" },
      uploadDataDuringCreation: true,
      removeFingerprintOnSuccess: true,
      chunkSize: 6 * 1024 * 1024,
      metadata: { bucketName: config.bucket, objectName: path, contentType: file.type || "application/octet-stream", cacheControl: "3600" },
      onError: (error) => reject(error),
      onProgress: (sent, totalBytes) => {
        const progress = totalBytes ? Math.round((sent / totalBytes) * 100) : 0;
        uploadProgress.value = progress;
        uploadPercent.textContent = `${progress} %`;
      },
      onSuccess: () => {
        const { data } = supabaseClient.storage.from(config.bucket).getPublicUrl(path);
        resolve({ url: data.publicUrl, path, name: file.name, size: file.size, contentType: file.type });
      },
    });
    upload.findPreviousUploads().then((previous) => {
      if (previous.length) upload.resumeFromPreviousUpload(previous[0]);
      upload.start();
    }).catch(reject);
  });
}

function allAssetPaths(record) {
  return [record?.poster_path, record?.backdrop_path, record?.trailer_path,
    ...(record?.video_tracks || []).map((track) => track.path),
    ...(record?.subtitles || []).map((track) => track.path)].filter(Boolean);
}

async function cleanupReplacedAssets(previous, next) {
  if (!previous) return;
  const keep = new Set(allAssetPaths(next));
  const removed = allAssetPaths(previous).filter((path) => !keep.has(path));
  if (!removed.length) return;
  const { error } = await supabaseClient.storage.from(config.bucket).remove(removed);
  if (error) console.warn("Certains anciens fichiers n’ont pas pu être retirés :", error.message);
}

async function collectTracks(recordId, existing, uploadQueue) {
  const oldTracks = Array.isArray(existing?.video_tracks) ? existing.video_tracks : [];
  const result = oldTracks.filter((track) => track.language === "vo" || track.language === "vf");
  const fixed = [
    { language: "vo", label: "VO · Version originale", input: document.querySelector("#voFile") },
    { language: "vf", label: "VF · Français", input: document.querySelector("#vfFile") },
  ];
  for (const spec of fixed) {
    const file = spec.input.files?.[0];
    if (!file) continue;
    const uploaded = await uploadMedia(file, recordId, `video-${spec.language}`, uploadQueue.index++, uploadQueue.total);
    const entry = { language: spec.language, label: spec.label, url: uploaded.url, path: uploaded.path, contentType: uploaded.contentType };
    const position = result.findIndex((track) => track.language === spec.language);
    if (position >= 0) result[position] = entry; else result.push(entry);
  }
  for (const [index, row] of [...extraTrackRows.querySelectorAll(".extra-track-row")].entries()) {
    let entry = null;
    try { entry = row.dataset.track ? JSON.parse(row.dataset.track) : null; } catch {}
    const label = row.querySelector(".extra-track-label").value.trim() || `Autre version ${index + 1}`;
    const file = row.querySelector(".extra-track-file").files?.[0];
    if (file) {
      const uploaded = await uploadMedia(file, recordId, `video-extra-${index + 1}`, uploadQueue.index++, uploadQueue.total);
      entry = { language: `extra-${index + 1}`, label, url: uploaded.url, path: uploaded.path, contentType: uploaded.contentType };
    }
    if (entry?.url) result.push({ ...entry, label });
  }
  return result;
}

function selectedFiles(existing) {
  const files = [];
  for (const [inputId, role] of [["posterFile", "poster"], ["backdropFile", "backdrop"], ["trailerFile", "trailer"], ["voFile", "video-vo"], ["vfFile", "video-vf"], ["subtitleFile", "subtitle"]]) {
    const file = document.getElementById(inputId).files?.[0];
    if (file) files.push({ file, role });
  }
  for (const [index, row] of [...extraTrackRows.querySelectorAll(".extra-track-row")].entries()) {
    const file = row.querySelector(".extra-track-file").files?.[0];
    if (file) files.push({ file, role: `video-extra-${index + 1}` });
  }
  return files;
}

async function saveTitle(event) {
  event.preventDefault();
  if (!titleForm.reportValidity()) return;
  if (!document.querySelector("#rightsConfirm").checked) {
    showMessage(editorMessage, "Confirme d’abord que tu as le droit de diffuser ces médias.", "error");
    return;
  }
  const saveButton = document.querySelector("#saveTitleButton");
  saveButton.disabled = true;
  showMessage(editorMessage, "Préparation de la fiche…");
  const existing = currentRecord;
  const recordId = document.querySelector("#recordId").value || randomId();
  const queuedFiles = selectedFiles(existing);
  const uploadQueue = { index: 0, total: queuedFiles.length };
  const payload = {
    id: recordId,
    title: document.querySelector("#titleName").value.trim(),
    kind: document.querySelector("#titleKind").value,
    genre: document.querySelector("#titleGenre").value.trim(),
    release_year: Number(document.querySelector("#titleYear").value) || null,
    duration: document.querySelector("#titleDuration").value.trim(),
    description: document.querySelector("#titleDescription").value.trim(),
    poster_url: existing?.poster_url || null,
    poster_path: existing?.poster_path || null,
    backdrop_url: existing?.backdrop_url || null,
    backdrop_path: existing?.backdrop_path || null,
    trailer_url: document.querySelector("#trailerUrl").value.trim() || existing?.trailer_url || null,
    trailer_path: document.querySelector("#trailerUrl").value.trim() ? null : (existing?.trailer_path || null),
    video_tracks: [],
    subtitles: Array.isArray(existing?.subtitles) ? [...existing.subtitles] : [],
    is_published: document.querySelector("#titlePublished").value === "true",
    updated_at: new Date().toISOString(),
  };
  try {
    for (const [inputId, urlKey, pathKey, role] of [
      ["posterFile", "poster_url", "poster_path", "poster"],
      ["backdropFile", "backdrop_url", "backdrop_path", "backdrop"],
      ["trailerFile", "trailer_url", "trailer_path", "trailer"],
    ]) {
      const file = document.getElementById(inputId).files?.[0];
      if (file) {
        const uploaded = await uploadMedia(file, recordId, role, uploadQueue.index++, uploadQueue.total);
        payload[urlKey] = uploaded.url;
        payload[pathKey] = uploaded.path;
      }
    }
    payload.video_tracks = await collectTracks(recordId, existing, uploadQueue);
    const subtitleFile = document.querySelector("#subtitleFile").files?.[0];
    if (subtitleFile) {
      const language = document.querySelector("#subtitleLanguage").value;
      const uploaded = await uploadMedia(subtitleFile, recordId, `subtitles-${language}`, uploadQueue.index++, uploadQueue.total);
      payload.subtitles = payload.subtitles.filter((track) => track.language !== language);
      payload.subtitles.push({ language, label: language === "fr" ? "Français" : language.toUpperCase(), url: uploaded.url, path: uploaded.path, contentType: uploaded.contentType });
    }
    const { data, error } = await supabaseClient.from("mira_titles").upsert(payload).select("*").single();
    if (error) throw error;
    await cleanupReplacedAssets(existing, data);
    currentRecord = data;
    showMessage(editorMessage, "Titre enregistré dans le catalogue MIRA.", "success");
    toast("Le titre a été enregistré.");
    await loadLibrary();
    populateForm(data);
  } catch (error) {
    showMessage(editorMessage, error?.message || "L’enregistrement a échoué.", "error");
  } finally {
    saveButton.disabled = false;
    uploadStatus.hidden = true;
  }
}

async function deleteCurrentTitle() {
  if (!currentRecord || !window.confirm(`Supprimer « ${currentRecord.title} » et ses fichiers importés ?`)) return;
  const button = document.querySelector("#deleteTitleButton");
  button.disabled = true;
  try {
    const paths = allAssetPaths(currentRecord);
    const { error } = await supabaseClient.from("mira_titles").delete().eq("id", currentRecord.id);
    if (error) throw error;
    if (paths.length) {
      const { error: storageError } = await supabaseClient.storage.from(config.bucket).remove(paths);
      if (storageError) toast("Fiche supprimée ; certains fichiers Storage restent à retirer.");
    }
    toast("Titre supprimé du catalogue.");
    resetForm();
    await loadLibrary();
  } catch (error) {
    showMessage(editorMessage, error?.message || "La suppression a échoué.", "error");
  } finally {
    button.disabled = false;
  }
}

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  showMessage(loginMessage, "Connexion…");
  const { error } = await supabaseClient.auth.signInWithPassword({
    email: document.querySelector("#loginEmail").value.trim(),
    password: document.querySelector("#loginPassword").value,
  });
  if (error) {
    showMessage(loginMessage, error.message, "error");
    return;
  }
  await checkAdmin();
});

signOutButton.addEventListener("click", async () => {
  await supabaseClient?.auth.signOut();
  activeUser = null;
  showAuth();
  toast("Tu es déconnecté du Studio.");
});
titleForm.addEventListener("submit", saveTitle);
document.querySelector("#newTitleButton").addEventListener("click", resetForm);
document.querySelector("#cancelEditButton").addEventListener("click", resetForm);
document.querySelector("#refreshButton").addEventListener("click", loadLibrary);
document.querySelector("#deleteTitleButton").addEventListener("click", deleteCurrentTitle);
document.querySelector("#addTrackButton").addEventListener("click", () => addExtraTrackRow());
libraryList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-edit]");
  const item = titles.find((record) => record.id === button?.dataset.edit);
  if (item) populateForm(item);
});
for (const [inputId, hintId, text] of [
  ["posterFile", "posterCurrent", "PNG, JPG ou WebP · jusqu’à la limite du projet"],
  ["backdropFile", "backdropCurrent", "Format paysage conseillé · 16:9"],
  ["trailerFile", "trailerCurrent", "MP4 ou WebM recommandé"],
  ["voFile", "voCurrent", "Choisis le fichier vidéo original"],
  ["vfFile", "vfCurrent", "Choisis le fichier doublé en français"],
  ["subtitleFile", "subtitleCurrent", "WebVTT · fichier .vtt"],
]) updateFileHint(inputId, hintId, text);

checkAdmin();
