// Outils de l’éditeur de contenu. Aucun changement n’est publié depuis le brouillon local.
window.CgtEditorTools = function (api) {
  const { S, $, esc, inp, dirty, render, toast, gh, P, b64, unb64, upload, prepare, showEditor } = api;
  const groups = {
    'App': 'Navigation générale', 'constants': 'Valeurs et horaires de départ',
    'SiteHome': 'Accueil', 'SiteNews': 'Actualités', 'SiteDocs': 'Documents',
    'SiteContact': 'Contact', 'SiteReport': 'Signalement', 'PaystubGuide': 'Comprendre sa fiche de paie',
    'AutorisationsAbsence': 'Autorisations d’absences', 'GreveDeclaration': 'Déclaration de grève',
    'Adhesion': 'Adhésion', 'Calendar': 'Calendrier', 'Dashboard': 'Compteurs', 'Settings': 'Réglages',
    'Outils': 'Outils', 'DroitsConges': 'Droits et congés', 'GuideNouveaux': 'Guide des nouveaux',
    'PrimeCalculator': 'Prime de service', 'NotationSimulator': 'Notation', 'Login': 'Accueil des profils',
    'Formations': 'Formations', 'ContactPage': 'Contacts', 'GlobalSearch': 'Recherche',
    'MesDroitsResume': 'Résumé des droits', 'LetterGenerator': 'Générateur de courriers'
  };
  const home = [
    ['news','Actualités'], ['docs','Documents'], ['report','Signalement'], ['contact','Contact'],
    ['planning','Mon planning'], ['counters','Compteurs'], ['tools','Outils'],
    ['training','Formations'], ['adhesion','Adhésion']
  ];
  const label = file => {
    const key = file.split('/').pop().replace(/\.tsx$/, '');
    return groups[key] || key.replace(/([a-z])([A-Z])/g, '$1 $2');
  };
  const json = async file => {
    const r = await fetch('./' + file, { cache: 'no-store' });
    if (!r.ok) throw new Error('Impossible de charger ' + file);
    return r.json();
  };
  function stateDefaults() {
    S.catalog = []; S.texts = {}; S.textsDirty = false; S.textSha = null;
    S.media = []; S.mediaDirty = false; S.mediaSha = null;
    S.textQuery = ''; S.textGroup = ''; S.textPage = 0; S.mediaQuery = '';
  }
  async function loadCatalog() {
    try { S.catalog = await json('text-catalog.json'); }
    catch { S.catalog = []; }
  }
  async function loadRemote() {
    S.localMode = false;
    await loadCatalog();
    const t = await gh('GET', P('text-overrides.json'));
    S.textSha = t && t.sha; S.texts = t ? JSON.parse(unb64(t.content)) : {}; S.textsDirty = false;
    const m = await gh('GET', P('media-library.json'));
    S.mediaSha = m && m.sha; S.media = m ? JSON.parse(unb64(m.content)) : []; S.mediaDirty = false;
    if (!Array.isArray(S.media)) S.media = [];
  }
  function layoutOrder() {
    const ids = home.map(x => x[0]);
    const chosen = String(S.data.ui.homeTileOrder || '').split(',').map(x => x.trim());
    return [...new Set([...chosen.filter(x => ids.includes(x)), ...ids])];
  }
  function layout() {
    const ui = S.data.ui, hidden = String(ui.hiddenHomeTiles || '').split(',');
    return '<div class="card"><h2>Couleur de l’application</h2>' +
      inp('ui.brandColor','Couleur principale',ui.brandColor || '#E30613',{type:'color'}) +
      '<p class="meta">La couleur est appliquée aux principaux boutons et titres.</p></div>' +
      '<div class="card"><h2>Présentation de l’accueil</h2><p class="meta">Changez l’ordre des tuiles avec les flèches. Décochez une tuile pour la masquer sur l’accueil.</p>' +
      layoutOrder().map((id, i) => '<div class="ih"><label style="display:flex;align-items:center;gap:8px;margin:0">' +
        '<input type="checkbox" style="width:auto" data-layout-hide="' + id + '" ' + (hidden.includes(id) ? '' : 'checked') + '>' +
        esc(home.find(x => x[0] === id)[1]) + '</label><span>' +
        '<button data-act="layout-up" data-i="' + i + '" aria-label="Monter">↑</button>' +
        '<button data-act="layout-down" data-i="' + i + '" aria-label="Descendre">↓</button></span></div>').join('') + '</div>';
  }
  function textList() {
    const q = S.textQuery.toLocaleLowerCase('fr');
    const list = S.catalog.filter(x => !x.kind.startsWith('Image ') && (!S.textGroup || x.group === S.textGroup) &&
      (!q || (x.original + ' ' + (S.texts[x.id] || '') + ' ' + label(x.group)).toLocaleLowerCase('fr').includes(q)));
    const size = 25, pages = Math.max(1, Math.ceil(list.length / size));
    S.textPage = Math.min(S.textPage, pages - 1);
    const entries = list.slice(S.textPage * size, (S.textPage + 1) * size);
    return '<p class="meta">' + list.length + ' texte(s) · Page ' + (S.textPage + 1) + ' / ' + pages + '</p>' +
      entries.map(x => '<div class="card"><div class="meta">' + esc(label(x.group)) + ' · ' + esc(x.kind) + '</div>' +
        '<label>Texte à afficher</label><textarea rows="3" data-text="' + x.id + '">' +
        esc(Object.prototype.hasOwnProperty.call(S.texts, x.id) ? S.texts[x.id] : x.original) + '</textarea>' +
        (Object.prototype.hasOwnProperty.call(S.texts, x.id) ? '<div class="meta">Texte personnalisé</div>' : '') +
        '<details><summary>Texte d’origine</summary><p>' + esc(x.original) + '</p></details>' +
        '<button class="btn alt sm" data-act="reset-text" data-id="' + x.id + '">Revenir au texte d’origine</button></div>').join('') +
      '<div class="r2"><button class="btn alt" data-act="page-text" data-page="' + (S.textPage - 1) + '" ' + (S.textPage === 0 ? 'disabled' : '') + '>Précédent</button>' +
      '<button class="btn alt" data-act="page-text" data-page="' + (S.textPage + 1) + '" ' + (S.textPage >= pages - 1 ? 'disabled' : '') + '>Suivant</button></div>';
  }
  function texts() {
    const files = [...new Set(S.catalog.filter(x => !x.kind.startsWith('Image ')).map(x => x.group))].sort((a,b) => label(a).localeCompare(label(b),'fr'));
    return '<div class="card"><h2>Textes de toutes les pages</h2><p class="meta">Recherchez un mot ou choisissez une page. Les textes enregistrés peuvent être rétablis individuellement.</p>' +
      (S.catalog.length ? '' : '<p class="err">Catalogue indisponible. Publiez une version récente de l’application.</p>') +
      '<label>Rechercher</label><input data-text-search value="' + esc(S.textQuery) + '" placeholder="Exemple : contractuel">' +
      '<label>Page</label><select data-text-group><option value="">Toutes les pages</option>' +
      files.map(f => '<option value="' + esc(f) + '" ' + (f === S.textGroup ? 'selected' : '') + '>' + esc(label(f)) + '</option>').join('') +
      '</select></div><div id="text-list">' + textList() + '</div>';
  }
  const image = x => /^data:image\//i.test(x.url || '') || /\.(png|jpe?g|gif|webp|svg|avif|bmp|ico)(?:[?#].*)?$/i.test(x.url || x.name || '');
  function mediaList() {
    const q = S.mediaQuery.toLocaleLowerCase('fr');
    const list = S.media.map((x,i) => ({x,i})).filter(({x}) => (x.name + ' ' + x.url).toLocaleLowerCase('fr').includes(q));
    return '<p class="meta">' + list.length + ' fichier(s)</p>' + list.map(({x,i}) =>
      '<div class="card">' + (image(x) ? '<img class="media-thumb" alt="" src="' + esc(x.url) + '">' : '') +
      '<label>Nom affiché</label><input data-media-name="' + i + '" value="' + esc(x.name) + '">' +
      '<label>Lien du fichier</label><input data-media-url="' + i + '" value="' + esc(x.url.startsWith('data:') ? '' : x.url) +
      '" placeholder="' + (x.url.startsWith('data:') ? 'Fichier du brouillon local' : 'https://… ou chemin du fichier') + '">' +
      '<button class="btn alt sm" data-act="media-remove" data-i="' + i + '">Retirer de la médiathèque</button></div>').join('');
  }
  function media() {
    return '<div class="card"><h2>Médiathèque</h2><p class="meta">Ajoutez des images, PDF, documents, vidéos ou tout autre fichier. ' +
      'Les fichiers peuvent être réutilisés dans les actualités, les documents et le logo. Maximum 90 Mo par fichier.</p>' +
      '<div class="r2"><button class="btn alt" data-act="media-upload">Ajouter des fichiers</button>' +
      '<button class="btn alt" data-act="media-link">Ajouter un lien</button></div>' +
      '<label>Rechercher</label><input data-media-search value="' + esc(S.mediaQuery) + '"></div>' +
      '<div id="media-list">' + mediaList() + '</div>';
  }
  function mediaPicker(action, caption, onlyImages) {
    const list = S.media.map((x,i) => ({x,i})).filter(({x}) => x.url && (!onlyImages || image(x)));
    if (!list.length) return '';
    return '<label>' + caption + '</label><select ' + action + '><option value="">Choisir dans la médiathèque</option>' +
      list.map(({x,i}) => '<option value="' + i + '">' + esc(x.name || 'Fichier') + '</option>').join('') + '</select>';
  }
  function mediaAttachment(l,i) {
    return mediaPicker('data-pick-media="' + l + '.' + i + '"', 'Réutiliser un fichier', false);
  }
  function logoPicker() { return mediaPicker('data-pick-logo', 'Choisir le logo dans la médiathèque', true); }
  function images() {
    const items = S.catalog.filter(x => x.kind.startsWith('Image '));
    return '<div class="card"><h2>Images de l’application</h2><p class="meta">Remplacez les images fixes par un lien ou une image de la médiathèque. Le logo se règle dans Application.</p></div>' +
      items.map(x => x.configKey
        ? '<div class="card"><div class="meta">' + esc(label(x.group)) + ' · ' + esc(x.caption) + '</div><label>Adresse de l’image</label>' +
          '<input data-image-config="' + esc(x.configKey) + '" value="' + esc(S.app[x.configKey] || '') + '" placeholder="' + esc(x.original || 'Image par défaut') + '">' +
          mediaPicker('data-pick-image-config="' + esc(x.configKey) + '"','Choisir une image',true) +
          '<button class="btn alt sm" data-act="reset-image-config" data-key="' + esc(x.configKey) + '">Image d’origine</button></div>'
        : '<div class="card"><div class="meta">' + esc(label(x.group)) + '</div><label>Adresse de l’image</label>' +
        '<input data-image-url="' + x.id + '" value="' + esc(Object.prototype.hasOwnProperty.call(S.texts,x.id) ? S.texts[x.id] : x.original) + '">' +
        mediaPicker('data-pick-image="' + x.id + '"','Choisir une image',true) +
        '<button class="btn alt sm" data-act="reset-text" data-id="' + x.id + '">Image d’origine</button></div>').join('');
  }
  const treeLabels = {
    name:'Nom', title:'Titre', body:'Texte', phone:'Téléphone', email:'E-mail', address:'Adresse',
    website:'Site web', ui:'Textes et présentation', news:'Actualités', docs:'Documents',
    events:'Agenda', alerts:'Alertes', hours:'Horaires', logoUrl:'Logo', institutionName:'Nom de l’établissement',
    defaultWeeklyTarget:'Heures hebdomadaires', defaultRttDays:'Jours RTT', schoolZone:'Zone scolaire',
    globalPresets:'Horaires proposés', enabledFeatures:'Modules visibles', primeSettings:'Prime de service',
    notationSettings:'Notation', label:'Libellé', shortLabel:'Abréviation', type:'Type',
    startTime:'Début', endTime:'Fin', durationHours:'Amplitude', tteValue:'Temps de travail effectif'
  };
  const openTree = new Set(['data','app']);
  function treePath(path) { return esc(JSON.stringify(path)); }
  function treeGet(path) { return path.reduce((v,k) => v[k], S); }
  function tree() {
    function node(value, path, title) {
      const id = JSON.stringify(path), p = treePath(path);
      if (value !== null && typeof value === 'object') {
        const array = Array.isArray(value);
        const children = Object.keys(value).map(k => node(value[k], [...path, array ? Number(k) : k],
          array ? 'Élément ' + (Number(k) + 1) : treeLabels[k] || k.replace(/([a-z])([A-Z])/g,'$1 $2'))).join('');
        return '<details class="card" data-tree-open="' + p + '" ' + (openTree.has(id) ? 'open' : '') + '><summary>' +
          esc(title) + (array ? ' · ' + value.length : '') + '</summary>' + children +
          '<div class="r2"><button class="btn alt sm" data-act="tree-add" data-path="' + p + '">Ajouter un champ</button>' +
          (path.length > 1 ? '<button class="btn alt sm" data-act="tree-remove" data-path="' + p + '">Retirer</button>' : '') + '</div></details>';
      }
      const input = typeof value === 'boolean'
        ? '<input type="checkbox" style="width:auto" data-tree-value="' + p + '" ' + (value ? 'checked' : '') + '>'
        : typeof value === 'number'
          ? '<input type="number" step="any" data-tree-value="' + p + '" value="' + value + '">'
          : '<textarea rows="2" data-tree-value="' + p + '">' + esc(value ?? '') + '</textarea>';
      return '<div class="card"><label>' + esc(title) + '</label>' + input +
        '<button class="btn alt sm" data-act="tree-remove" data-path="' + p + '">Retirer ce champ</button></div>';
    }
    return '<div class="card"><h2>Tous les réglages</h2><p class="meta">Les champs de l’application et du site sont regroupés ici. ' +
      'Certains noms servent aux calculs et à la navigation. Vérifiez l’aperçu avant de publier.</p></div>' +
      node(S.data, ['data'], 'Contenu du site') + node(S.app, ['app'], 'Réglages de l’application');
  }
  function markText() { S.textsDirty = true; dirty(); }
  function markMedia() { S.mediaDirty = true; dirty(); }
  function input(e) {
    const t = e.target, d = t.dataset;
    if (d.treeValue !== undefined) {
      const path = JSON.parse(d.treeValue), key = path.pop(), parent = treeGet(path);
      parent[key] = t.type === 'checkbox' ? t.checked : t.type === 'number' ? (t.value === '' ? 0 : Number(t.value)) : t.value;
      dirty(); return true;
    }
    if (d.imageUrl !== undefined) {
      const original = S.catalog.find(x => x.id === d.imageUrl)?.original;
      if (t.value === original) delete S.texts[d.imageUrl]; else S.texts[d.imageUrl] = t.value;
      markText(); return true;
    }
    if (d.imageConfig !== undefined) { S.app[d.imageConfig] = t.value; dirty(); return true; }
    if (d.textSearch !== undefined) { S.textQuery = t.value; S.textPage = 0; $('#text-list').innerHTML = textList(); return true; }
    if (d.text !== undefined) {
      const original = S.catalog.find(x => x.id === d.text)?.original;
      if (t.value === original) delete S.texts[d.text]; else S.texts[d.text] = t.value;
      markText(); return true;
    }
    if (d.mediaSearch !== undefined) { S.mediaQuery = t.value; $('#media-list').innerHTML = mediaList(); return true; }
    if (d.mediaName !== undefined) { S.media[Number(d.mediaName)].name = t.value; markMedia(); return true; }
    if (d.mediaUrl !== undefined) { S.media[Number(d.mediaUrl)].url = t.value; markMedia(); return true; }
    return false;
  }
  function change(e) {
    const t = e.target, d = t.dataset;
    if (d.textGroup !== undefined) { S.textGroup = t.value; S.textPage = 0; render(); return; }
    if (d.layoutHide !== undefined) {
      const hidden = new Set(String(S.data.ui.hiddenHomeTiles || '').split(',').filter(Boolean));
      if (t.checked) hidden.delete(d.layoutHide); else hidden.add(d.layoutHide);
      S.data.ui.hiddenHomeTiles = [...hidden].join(','); dirty(); return;
    }
    if (d.pickMedia !== undefined && t.value !== '') {
      const [l,i] = d.pickMedia.split('.'), x = S.media[Number(t.value)], item = S.data[l][Number(i)];
      if (x && item) {
        item.attachments ||= [];
        if (!item.attachments.some(a => a.url === x.url)) item.attachments.push({ name: x.name, url: x.url, originalName:x.originalName || x.name });
        dirty(); render();
      }
      return;
    }
    if (d.pickLogo !== undefined && t.value !== '') {
      const x = S.media[Number(t.value)]; if (x) { S.app.logoUrl = x.url; dirty(); render(); }
    }
    if (d.pickImage !== undefined && t.value !== '') {
      const x = S.media[Number(t.value)]; if (x) { S.texts[d.pickImage] = x.url; markText(); render(); }
    }
    if (d.pickImageConfig !== undefined && t.value !== '') {
      const x = S.media[Number(t.value)]; if (x) { S.app[d.pickImageConfig] = x.url; dirty(); render(); }
    }
  }
  function click(b) {
    const act = b.dataset.act, i = Number(b.dataset.i);
    if (act === 'reset-image-config') { delete S.app[b.dataset.key]; dirty(); render(); return true; }
    if (act === 'tree-add' || act === 'tree-remove') {
      const path = JSON.parse(b.dataset.path);
      if (act === 'tree-remove') {
        if (!confirm('Retirer ce champ du brouillon ?')) return true;
        const key = path.pop(), parent = treeGet(path);
        if (Array.isArray(parent)) parent.splice(key,1); else delete parent[key];
      } else {
        const parent = treeGet(path);
        if (Array.isArray(parent)) {
          const sample = parent[0];
          parent.push(sample && typeof sample === 'object' ? (Array.isArray(sample) ? [] : Object.fromEntries(Object.keys(sample).map(k => [k, typeof sample[k] === 'number' ? 0 : typeof sample[k] === 'boolean' ? false : Array.isArray(sample[k]) ? [] : typeof sample[k] === 'object' && sample[k] ? {} : '']))) : '');
        } else {
          const name = prompt('Nom du nouveau champ');
          if (!name || Object.prototype.hasOwnProperty.call(parent,name)) return true;
          const type = prompt('Type du champ : texte, nombre, case, liste ou groupe', 'texte');
          if (type === null) return true;
          parent[name] = ({nombre:0,case:false,liste:[],groupe:{}})[type.toLowerCase()] ?? '';
        }
        openTree.add(JSON.stringify(path));
      }
      dirty(); render(); return true;
    }
    if (act === 'reset-text') { delete S.texts[b.dataset.id]; markText(); render(); return true; }
    if (act === 'page-text') { S.textPage = Number(b.dataset.page); $('#text-list').innerHTML = textList(); return true; }
    if (act === 'layout-up' || act === 'layout-down') {
      const ids = layoutOrder(), j = i + (act === 'layout-up' ? -1 : 1);
      if (j >= 0 && j < ids.length) { [ids[i],ids[j]] = [ids[j],ids[i]]; S.data.ui.homeTileOrder = ids.join(','); dirty(); render(); }
      return true;
    }
    if (act === 'media-link') { S.media.push({name:'',url:''}); markMedia(); render(); return true; }
    if (act === 'media-remove') { S.media.splice(i,1); markMedia(); render(); return true; }
    if (act === 'media-upload') {
      S.mediaUpload = true; S.attach = null; S.up = null; $('#file').multiple = true; $('#file').click(); return true;
    }
    return false;
  }
  async function readFile(file) {
    return new Promise((resolve,reject) => {
      const reader = new FileReader(); reader.onload = () => resolve(String(reader.result)); reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    });
  }
  async function files(e) {
    if (!S.mediaUpload) return false;
    S.mediaUpload = false;
    const files = Array.from(e.target.files); e.target.value = '';
    const errors = [];
    for (const f of files) {
      if (f.size > 90 * 1024 * 1024) { errors.push(f.name + ' dépasse 90 Mo'); continue; }
      try { toast('Ajout de ' + f.name + '…'); const url = await upload(f,'media'); S.media.push({name:f.name,url,originalName:f.name}); markMedia(); }
      catch (err) { errors.push(f.name + ' : ' + err.message); }
    }
    render(); if (errors.length) alert(errors.join('\n')); else toast('Fichiers ajoutés. Pensez à enregistrer.');
    return true;
  }
  function draft() { return { data:S.data, app:S.app, texts:S.texts, media:S.media }; }
  async function saveDraft() { await window.CgtDraftStore.write(draft()); }
  async function openLocal() {
    try {
      const saved = await window.CgtDraftStore.read();
      const [data,app,texts,media] = await Promise.all(['content.json','app-config.json','text-overrides.json','media-library.json'].map(json));
      stateDefaults(); await loadCatalog();
      Object.assign(S, { data:saved?.data || data, app:saved?.app || app, texts:saved?.texts || texts,
        media:saved?.media || media, localMode:true, tab:'infos' });
      prepare(); showEditor(); dirty(false); render(); toast(saved ? 'Brouillon local chargé' : 'Éditeur local ouvert');
    } catch (err) { alert('Impossible d’ouvrir le brouillon local : ' + err.message); }
  }
  async function restoreDraft() {
    try {
      const saved = await window.CgtDraftStore.read();
      if (!saved) return toast('Aucun brouillon local disponible.');
      if (!confirm('Charger le brouillon local à la place des modifications en cours ?')) return;
      Object.assign(S, {data:saved.data, app:saved.app, texts:saved.texts || {}, media:saved.media || []});
      S.textsDirty = true; S.mediaDirty = true; prepare(); dirty(); render(); toast('Brouillon chargé');
    } catch (err) { alert('Impossible de charger le brouillon : ' + err.message); }
  }
  async function preview() {
    const tab = window.open('about:blank', '_blank');
    try {
      await saveDraft();
      const url = new URL('./index.html?apercu-admin=1#/', location.href).href;
      if (tab) tab.location.href = url; else location.href = url;
    } catch (err) { if (tab) tab.close(); alert('Aperçu impossible : ' + err.message); }
  }
  async function materialize() {
    const uploaded = new Map();
    async function walk(value) {
      if (!value || typeof value !== 'object') return;
      for (const key of Object.keys(value)) {
        const v = value[key];
        if ((key === 'url' || key.endsWith('Url')) && typeof v === 'string' && v.startsWith('data:')) {
          if (!uploaded.has(v)) {
            const blob = await (await fetch(v)).blob();
            const ext = ({'image/png':'png','image/jpeg':'jpg','image/gif':'gif','image/webp':'webp','image/avif':'avif','image/svg+xml':'svg','application/pdf':'pdf'})[blob.type] || 'bin';
            let name = value.originalName || value.name || (key === 'logoUrl' ? 'logo' : 'fichier');
            if (!/\.[a-z0-9]{1,8}$/i.test(name)) name += '.' + ext;
            uploaded.set(v, await upload(new File([blob],name,{type:blob.type}), key === 'logoUrl' ? 'icons' : 'media'));
          }
          value[key] = uploaded.get(v);
        } else if (v && typeof v === 'object') await walk(v);
      }
    }
    await walk(S.data); await walk(S.app); await walk(S.media);
    for (const [id,v] of Object.entries(S.texts)) {
      if (typeof v !== 'string' || !v.startsWith('data:')) continue;
      if (!uploaded.has(v)) {
        const blob = await (await fetch(v)).blob();
        uploaded.set(v, await upload(new File([blob],'image.' + (blob.type.split('/')[1] || 'bin')),'media'));
      }
      S.texts[id] = uploaded.get(v); S.textsDirty = true;
    }
  }
  async function saveRemote() {
    if (S.textsDirty) {
      const body = { message:'Mise à jour des textes', content:b64(JSON.stringify(S.texts,null,2) + '\n') };
      if (S.textSha) body.sha = S.textSha;
      const r = await gh('PUT',P('text-overrides.json'),body); S.textSha = r.content.sha; S.textsDirty = false;
    }
    if (S.mediaDirty) {
      const body = { message:'Mise à jour de la médiathèque', content:b64(JSON.stringify(S.media,null,2) + '\n') };
      if (S.mediaSha) body.sha = S.mediaSha;
      const r = await gh('PUT',P('media-library.json'),body); S.mediaSha = r.content.sha; S.mediaDirty = false;
    }
  }
  stateDefaults();
  function treeToggle(e) {
    const p = e.target.dataset.treeOpen;
    if (p) { const key = JSON.stringify(JSON.parse(p)); if (e.target.open) openTree.add(key); else openTree.delete(key); }
  }
  return { loadRemote, layout, texts, images, media, tree, treeToggle, mediaAttachment, logoPicker, input, change, click, files,
    readFile, openLocal, restoreDraft, preview, saveDraft, materialize, saveRemote };
};
