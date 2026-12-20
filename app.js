(() => {
  const STORAGE_KEY = 'marathi_patrika_studio_v2';
  let state = {
    templateId: 'marathi-varshashraddha',
    title: 'प्रथम वर्षश्राद्ध निमंत्रण पत्रिका',
    width: 1123,
    height: 1587,
    background: '#FDF5E6',
    elements: []
  };

  let stage, layer, guideLayer, transformer, bgRect;
  let selectedId = null;
  let scale = 0.45;
  let history = [];
  let historyIndex = -1;
  const imageCache = new Map();
  const userUploads = [];

  const $ = (id) => document.getElementById(id);

  function showToast(msg) {
    const t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove('show'), 2400);
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadImg(src) {
    if (imageCache.has(src)) return Promise.resolve(imageCache.get(src));
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => { imageCache.set(src, img); resolve(img); };
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function getPortraitSrc(el) {
    if (el.src) return el.src;
    if (el.portraitKey && window.MARATHI_PORTRAITS[el.portraitKey]) {
      return window.MARATHI_PORTRAITS[el.portraitKey];
    }
    return '';
  }

  function pushHistory() {
    const snap = JSON.stringify(state);
    if (history[historyIndex] === snap) return;
    history = history.slice(0, historyIndex + 1);
    history.push(snap);
    if (history.length > 35) history.shift();
    historyIndex = history.length - 1;
    updateUndoRedo();
    try {
      localStorage.setItem(STORAGE_KEY, snap);
      $('saveIndicator').textContent = '● Auto-saved';
    } catch {
      $('saveIndicator').textContent = '● Ready';
    }
  }

  function updateUndoRedo() {
    $('btnUndo').disabled = historyIndex <= 0;
    $('btnRedo').disabled = historyIndex >= history.length - 1;
  }

  function undo() {
    if (historyIndex <= 0) return;
    historyIndex--;
    state = JSON.parse(history[historyIndex]);
    $('projectTitle').value = state.title;
    renderCanvas();
    updateUndoRedo();
  }

  function redo() {
    if (historyIndex >= history.length - 1) return;
    historyIndex++;
    state = JSON.parse(history[historyIndex]);
    $('projectTitle').value = state.title;
    renderCanvas();
    updateUndoRedo();
  }

  function initStage() {
    stage = new Konva.Stage({
      container: 'konvaContainer',
      width: state.width,
      height: state.height
    });
    layer = new Konva.Layer();
    guideLayer = new Konva.Layer();
    stage.add(layer);
    stage.add(guideLayer);

    transformer = new Konva.Transformer({
      borderStroke: '#7c3aed',
      borderStrokeWidth: 2,
      anchorFill: '#ffffff',
      anchorStroke: '#7c3aed',
      anchorSize: 10,
      anchorCornerRadius: 3,
      rotateEnabled: true,
      keepRatio: false,
      boundBoxFunc: (oldBox, newBox) => (newBox.width < 20 || newBox.height < 16 ? oldBox : newBox)
    });
    layer.add(transformer);

    stage.on('mousedown touchstart', (e) => {
      if (e.target === stage || e.target === bgRect) {
        selectElement(null);
      }
    });
  }

  function fitZoom() {
    const vp = $('canvasViewport');
    const padX = 64, padY = 64;
    const sx = (vp.clientWidth - padX) / state.width;
    const sy = (vp.clientHeight - padY) / state.height;
    setZoom(Math.max(0.2, Math.min(1.0, Math.min(sx, sy))));
  }

  function setZoom(z) {
    scale = Math.max(0.2, Math.min(1.6, Number(z.toFixed(2))));
    stage.width(Math.round(state.width * scale));
    stage.height(Math.round(state.height * scale));
    stage.scale({ x: scale, y: scale });
    $('zoomLabel').textContent = `${Math.round(scale * 100)}%`;
  }

  function clearGuides() {
    guideLayer.destroyChildren();
    guideLayer.batchDraw();
  }

  function drawSnapGuide(x1, y1, x2, y2) {
    guideLayer.add(new Konva.Line({
      points: [x1, y1, x2, y2],
      stroke: '#e5b94b',
      strokeWidth: 2 / scale,
      dash: [6 / scale, 4 / scale]
    }));
  }

  function handleSnap(node) {
    clearGuides();
    const cx = state.width / 2;
    const cy = state.height / 2;
    const box = node.getClientRect({ relativeTo: layer });
    const nodeCx = box.x + box.width / 2;
    const nodeCy = box.y + box.height / 2;
    const snapDist = 10;

    if (Math.abs(nodeCx - cx) < snapDist) {
      node.x(node.x() + (cx - nodeCx));
      drawSnapGuide(cx, 0, cx, state.height);
    }
    if (Math.abs(nodeCy - cy) < snapDist) {
      node.y(node.y() + (cy - nodeCy));
      drawSnapGuide(0, cy, state.width, cy);
    }
    guideLayer.batchDraw();
  }

  async function renderCanvas() {
    layer.destroyChildren();
    bgRect = new Konva.Rect({
      x: 0, y: 0, width: state.width, height: state.height,
      fill: state.background, listening: true
    });
    layer.add(bgRect);

    for (const el of state.elements) {
      if (el.hidden) continue;
      let node = null;

      if (el.type === 'rect') {
        node = new Konva.Rect({
          id: el.id,
          x: el.x, y: el.y, width: el.width, height: el.height,
          fill: el.fill || '#ffffff',
          stroke: el.stroke || undefined,
          strokeWidth: el.strokeWidth || 0,
          cornerRadius: el.cornerRadius || 0,
          opacity: el.opacity ?? 1,
          rotation: el.rotation || 0,
          draggable: !el.locked
        });
      } else if (el.type === 'text') {
        node = new Konva.Text({
          id: el.id,
          x: el.x, y: el.y, width: el.width,
          text: el.text,
          fontFamily: el.fontFamily || 'Mukta',
          fontSize: el.fontSize || 28,
          fontStyle: el.fontStyle || 'bold',
          lineHeight: el.lineHeight || 1.3,
          fill: el.fill || '#331122',
          align: el.align || 'center',
          rotation: el.rotation || 0,
          draggable: !el.locked,
          shadowColor: el.shadow ? 'rgba(30,0,20,0.55)' : undefined,
          shadowBlur: el.shadow ? 10 : 0,
          shadowOffset: el.shadow ? { x: 2, y: 4 } : { x: 0, y: 0 }
        });
        node.on('dblclick dbltap', () => openInlineTextEditor(el, node));
      } else if (el.type === 'image') {
        const src = getPortraitSrc(el);
        const imgObj = src ? await loadImg(src) : null;
        const group = new Konva.Group({
          id: el.id,
          x: el.x, y: el.y, width: el.width, height: el.height,
          rotation: el.rotation || 0,
          draggable: !el.locked
        });

        const isCircle = el.mask !== 'rect';
        const rx = el.width / 2;
        const ry = el.height / 2;

        // Soft cream/gold studio backdrop inside portrait frame
        if (isCircle) {
          group.add(new Konva.Ellipse({
            x: rx, y: ry, radiusX: rx, radiusY: ry,
            fill: '#F7E4B4',
            shadowColor: 'rgba(58, 6, 42, 0.32)',
            shadowBlur: 18,
            shadowOffsetY: 8
          }));
        } else {
          group.add(new Konva.Rect({
            x: 0, y: 0, width: el.width, height: el.height,
            fill: '#F7E4B4', cornerRadius: 14,
            shadowColor: 'rgba(58, 6, 42, 0.28)', shadowBlur: 16, shadowOffsetY: 6
          }));
        }

        const clipGroup = new Konva.Group({
          clipFunc: (ctx) => {
            if (isCircle) {
              ctx.beginPath();
              ctx.ellipse(rx, ry, rx, ry, 0, 0, Math.PI * 2);
              ctx.closePath();
            } else {
              const r = 14;
              ctx.beginPath();
              ctx.moveTo(r, 0);
              ctx.lineTo(el.width - r, 0);
              ctx.quadraticCurveTo(el.width, 0, el.width, r);
              ctx.lineTo(el.width, el.height - r);
              ctx.quadraticCurveTo(el.width, el.height, el.width - r, el.height);
              ctx.lineTo(r, el.height);
              ctx.quadraticCurveTo(0, el.height, 0, el.height - r);
              ctx.lineTo(0, r);
              ctx.quadraticCurveTo(0, 0, r, 0);
              ctx.closePath();
            }
          }
        });

        if (imgObj) {
          const imgRatio = imgObj.width / imgObj.height;
          const boxRatio = el.width / el.height;
          let drawW = el.width, drawH = el.height, ox = 0, oy = 0;
          if (imgRatio > boxRatio) {
            drawH = el.height;
            drawW = el.height * imgRatio;
            ox = (el.width - drawW) / 2;
          } else {
            drawW = el.width;
            drawH = el.width / imgRatio;
            oy = (el.height - drawH) * 0.25;
          }
          clipGroup.add(new Konva.Image({ image: imgObj, x: ox, y: oy, width: drawW, height: drawH }));
        }
        group.add(clipGroup);

        if ((el.borderWidth || 0) > 0) {
          if (isCircle) {
            group.add(new Konva.Ellipse({
              x: rx, y: ry, radiusX: rx, radiusY: ry,
              stroke: el.borderColor || '#D4A12A',
              strokeWidth: el.borderWidth || 6,
              listening: false
            }));
          } else {
            group.add(new Konva.Rect({
              x: 0, y: 0, width: el.width, height: el.height,
              cornerRadius: 14,
              stroke: el.borderColor || '#D4A12A',
              strokeWidth: el.borderWidth || 6,
              listening: false
            }));
          }
        }
        node = group;
      }

      if (!node) continue;

      node.on('mousedown touchstart', (e) => {
        e.cancelBubble = true;
        selectElement(el.id);
      });

      node.on('dragmove', () => handleSnap(node));
      node.on('dragend', () => {
        clearGuides();
        el.x = Math.round(node.x());
        el.y = Math.round(node.y());
        pushHistory();
      });

      node.on('transformend', () => {
        const sx = node.scaleX();
        const sy = node.scaleY();
        el.x = Math.round(node.x());
        el.y = Math.round(node.y());
        el.rotation = Math.round(node.rotation());
        if (el.type === 'text') {
          el.width = Math.max(40, Math.round(node.width() * sx));
          if (Math.abs(sy - 1) > 0.04) {
            el.fontSize = Math.max(12, Math.round((el.fontSize || 28) * sy));
          }
        } else {
          el.width = Math.max(24, Math.round((el.width || node.width()) * sx));
          el.height = Math.max(24, Math.round((el.height || node.height()) * sy));
        }
        node.scaleX(1);
        node.scaleY(1);
        pushHistory();
        renderCanvas();
      });

      layer.add(node);
    }

    layer.add(transformer);
    syncTransformer();
    layer.batchDraw();
    renderLayersPanel();
  }

  function syncTransformer() {
    if (!selectedId) {
      transformer.nodes([]);
      updatePropBar(null);
      return;
    }
    const el = state.elements.find((x) => x.id === selectedId);
    const node = layer.findOne(`#${selectedId}`);
    if (!el || !node || el.locked || el.hidden) {
      transformer.nodes([]);
      updatePropBar(el || null);
      return;
    }
    transformer.nodes([node]);
    transformer.moveToTop();
    updatePropBar(el);
  }

  function selectElement(id) {
    selectedId = id;
    syncTransformer();
    layer.batchDraw();
    renderLayersPanel();
  }

  function updatePropBar(el) {
    $('propEmpty').style.display = el ? 'none' : 'block';
    $('propText').style.display = el && el.type === 'text' ? 'flex' : 'none';
    $('propImage').style.display = el && el.type === 'image' ? 'flex' : 'none';
    $('propShape').style.display = el && el.type === 'rect' ? 'flex' : 'none';
    $('propCommon').style.display = el ? 'flex' : 'none';

    if (!el) return;
    if (el.type === 'text') {
      $('tFont').value = el.fontFamily || 'Mukta';
      $('tSize').value = el.fontSize || 28;
      $('tColor').value = el.fill || '#331122';
      $('tBold').classList.toggle('active', (el.fontStyle || '').includes('bold'));
      document.querySelectorAll('#propText [data-align]').forEach((b) => {
        b.classList.toggle('active', b.dataset.align === (el.align || 'center'));
      });
    } else if (el.type === 'image') {
      $('iBorderColor').value = el.borderColor || '#D4A12A';
      $('iBorderW').value = el.borderWidth ?? 6;
    } else if (el.type === 'rect') {
      $('sFill').value = el.fill && el.fill.startsWith('#') ? el.fill : '#6B104E';
      $('sStroke').value = el.stroke && el.stroke.startsWith('#') ? el.stroke : '#D4A12A';
      $('sStrokeW').value = el.strokeWidth ?? 0;
      $('sOpacity').value = el.opacity ?? 1;
    }
  }

  function openInlineTextEditor(el, textNode) {
    const pos = textNode.absolutePosition();
    const wrap = $('stageWrapper');
    const ta = document.createElement('textarea');
    ta.value = el.text;
    ta.style.position = 'absolute';
    ta.style.left = `${pos.x}px`;
    ta.style.top = `${pos.y}px`;
    ta.style.width = `${Math.max(120, textNode.width() * scale)}px`;
    ta.style.minHeight = `${Math.max(44, textNode.height() * scale + 16)}px`;
    ta.style.fontFamily = el.fontFamily || 'Mukta';
    ta.style.fontSize = `${Math.max(14, (el.fontSize || 28) * scale)}px`;
    ta.style.fontWeight = (el.fontStyle || '').includes('bold') ? '700' : '400';
    ta.style.textAlign = el.align || 'center';
    ta.style.color = '#111827';
    ta.style.background = '#ffffff';
    ta.style.border = '2px solid #7c3aed';
    ta.style.borderRadius = '8px';
    ta.style.padding = '6px 8px';
    ta.style.zIndex = '60';
    ta.style.boxShadow = '0 12px 32px rgba(0,0,0,0.45)';
    wrap.appendChild(ta);
    ta.focus();
    ta.select();

    const finish = () => {
      if (!ta.parentNode) return;
      el.text = ta.value;
      ta.remove();
      pushHistory();
      renderCanvas();
    };
    ta.addEventListener('blur', finish);
    ta.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') { ta.remove(); }
      if (ev.key === 'Enter' && (ev.ctrlKey || ev.metaKey)) { finish(); }
    });
  }

  function loadTemplate(tplId, silent = false) {
    const tpl = window.MARATHI_TEMPLATES.find((t) => t.id === tplId) || window.MARATHI_TEMPLATES[0];
    state = {
      templateId: tpl.id,
      title: tpl.name,
      width: tpl.width,
      height: tpl.height,
      background: tpl.background,
      elements: clone(tpl.elements)
    };
    $('projectTitle').value = state.title;
    selectedId = null;
    fitZoom();
    pushHistory();
    renderCanvas();
    renderTemplatesPanel();
    if (!silent) showToast(`टेम्पलेट लोड झाले: ${tpl.name}`);
  }

  function renderTemplatesPanel() {
    const list = $('templateList');
    list.innerHTML = '';
    for (const tpl of window.MARATHI_TEMPLATES) {
      const btn = document.createElement('button');
      btn.className = `tpl-card ${state.templateId === tpl.id ? 'active' : ''}`;
      btn.innerHTML = `
        <div class="tpl-thumb">
          <div class="tpl-thumb-top" style="background:${tpl.thumbColors[0]};border-bottom:2px solid ${tpl.thumbColors[2]}"></div>
          <div class="tpl-thumb-body" style="background:${tpl.thumbColors[1]};color:${tpl.thumbColors[0]}">✦</div>
        </div>
        <div class="tpl-info">
          <strong>${tpl.name}</strong>
          <small>${tpl.subtitle}</small>
        </div>
      `;
      btn.onclick = () => loadTemplate(tpl.id);
      list.appendChild(btn);
    }
  }

  function addOrReplacePhoto(src, label) {
    const sel = state.elements.find((x) => x.id === selectedId);
    if (sel && sel.type === 'image') {
      sel.src = src;
      delete sel.portraitKey;
      sel.name = `फोटो: ${label}`;
      pushHistory();
      renderCanvas();
      showToast(`फोटो बदलला: ${label}`);
      return;
    }
    const id = 'img-' + Date.now();
    state.elements.push({
      id,
      type: 'image',
      name: `फोटो: ${label}`,
      src,
      x: Math.round(state.width / 2 - 120),
      y: Math.round(state.height / 2 - 120),
      width: 240,
      height: 240,
      mask: 'circle',
      borderColor: '#D4A12A',
      borderWidth: 6
    });
    selectedId = id;
    pushHistory();
    renderCanvas();
    showToast(`नवा फोटो जोडला: ${label}`);
  }

  function renderPortraitsPanel() {
    const grid = $('portraitGallery');
    grid.innerHTML = '';
    for (const p of window.STUDIO_PORTRAIT_META) {
      const src = window.MARATHI_PORTRAITS[p.key];
      const btn = document.createElement('button');
      btn.className = 'portrait-item';
      btn.innerHTML = `<img src="${src}" alt="${p.label}" /><span>${p.label}</span>`;
      btn.onclick = () => addOrReplacePhoto(src, p.label);
      grid.appendChild(btn);
    }
  }

  function renderUserUploads() {
    const grid = $('userUploadsGrid');
    $('userUploadsLabel').style.display = userUploads.length ? 'block' : 'none';
    grid.innerHTML = '';
    for (const u of userUploads) {
      const btn = document.createElement('button');
      btn.className = 'portrait-item';
      btn.innerHTML = `<img src="${u.src}" alt="${u.name}" /><span>${u.name}</span>`;
      btn.onclick = () => addOrReplacePhoto(u.src, u.name);
      grid.appendChild(btn);
    }
  }

  function handleUploadedFiles(files, dropPoint = null) {
    for (const file of files) {
      if (file.name.endsWith('.json')) {
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const loaded = JSON.parse(String(reader.result));
            if (loaded && Array.isArray(loaded.elements)) {
              state = loaded;
              $('projectTitle').value = state.title || 'मराठी पत्रिका';
              fitZoom();
              pushHistory();
              renderCanvas();
              showToast('प्रोजेक्ट फाईल उघडली!');
            }
          } catch {
            showToast('अवैध JSON प्रोजेक्ट फाईल');
          }
        };
        reader.readAsText(file);
        continue;
      }
      if (!file.type.startsWith('image/')) continue;
      const reader = new FileReader();
      reader.onload = () => {
        const src = String(reader.result);
        const cleanName = file.name.replace(/\.[^.]+$/, '');
        userUploads.unshift({ name: cleanName, src });
        renderUserUploads();

        if (dropPoint) {
          // Check if dropped on top of an existing portrait
          const hit = [...state.elements].reverse().find((el) =>
            el.type === 'image' && !el.hidden &&
            dropPoint.x >= el.x && dropPoint.x <= el.x + el.width &&
            dropPoint.y >= el.y && dropPoint.y <= el.y + el.height
          );
          if (hit) {
            hit.src = src;
            delete hit.portraitKey;
            hit.name = `फोटो: ${cleanName}`;
            selectedId = hit.id;
            pushHistory();
            renderCanvas();
            showToast(`फोटो बदलला: ${cleanName}`);
            return;
          }
          const id = 'img-' + Date.now();
          state.elements.push({
            id, type: 'image', name: `फोटो: ${cleanName}`, src,
            x: Math.round(dropPoint.x - 110), y: Math.round(dropPoint.y - 110),
            width: 220, height: 220, mask: 'circle', borderColor: '#D4A12A', borderWidth: 6
          });
          selectedId = id;
          pushHistory();
          renderCanvas();
          showToast(`फोटो जोडला: ${cleanName}`);
        } else {
          addOrReplacePhoto(src, cleanName);
        }
      };
      reader.readAsDataURL(file);
    }
  }

  function renderLayersPanel() {
    const list = $('layersList');
    list.innerHTML = '';
    const reversed = [...state.elements].reverse();
    for (const el of reversed) {
      const row = document.createElement('div');
      row.className = `layer-row ${el.id === selectedId ? 'selected' : ''}`;
      const icon = el.type === 'text' ? 'T' : el.type === 'image' ? '🖼️' : '▢';
      row.innerHTML = `
        <span class="layer-name">${icon} ${el.name || el.text?.slice(0, 22) || el.id}</span>
        <div class="layer-actions">
          <button data-act="eye" title="दाखवा / लपवा">${el.hidden ? '🙈' : '👁️'}</button>
          <button data-act="lock" title="लॉक">${el.locked ? '🔒' : '🔓'}</button>
          <button data-act="del" title="हटवा">✕</button>
        </div>
      `;
      row.onclick = (e) => {
        const act = e.target.dataset?.act;
        if (act === 'eye') { el.hidden = !el.hidden; pushHistory(); renderCanvas(); return; }
        if (act === 'lock') { el.locked = !el.locked; pushHistory(); renderCanvas(); return; }
        if (act === 'del') {
          state.elements = state.elements.filter((x) => x.id !== el.id);
          if (selectedId === el.id) selectedId = null;
          pushHistory(); renderCanvas(); return;
        }
        selectElement(el.id);
      };
      list.appendChild(row);
    }
  }

  function applyTheme(themeId) {
    const palettes = {
      'royal-maroon': { bg: '#FDF5E6', primary: '#6B104E', secondary: '#8E0F2F', accent: '#D4A12A' },
      'saffron-saptah': { bg: '#FFF3D6', primary: '#8C1218', secondary: '#B91C1C', accent: '#F5AF19' },
      'royal-blue': { bg: '#EDF4FC', primary: '#163D5E', secondary: '#1E40AF', accent: '#D4AF37' },
      'emerald-gold': { bg: '#F7FEE7', primary: '#14532D', secondary: '#166534', accent: '#EAB308' }
    };
    const p = palettes[themeId];
    if (!p) return;
    state.background = p.bg;
    for (const el of state.elements) {
      if (el.id === 'bg-frame' || el.id === 'sp-frame') { el.fill = p.bg; el.stroke = p.accent; }
      else if (el.type === 'rect' && ['#6B104E', '#741152', '#8C1218', '#7F0D12', '#163D5E', '#14532D'].includes(el.fill)) {
        el.fill = p.primary;
      }
      if (el.type === 'image') el.borderColor = p.accent;
    }
    pushHistory();
    renderCanvas();
    showToast('रंग थीम बदलली!');
  }

  function exportDesign(format) {
    const prevSel = selectedId;
    selectElement(null);
    const prevScale = scale;
    stage.scale({ x: 1, y: 1 });
    stage.width(state.width);
    stage.height(state.height);
    layer.draw();

    const safeTitle = (state.title || 'marathi-patrika').replace(/[^\w\u0900-\u097F-]+/g, '_');

    if (format === 'json') {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `${safeTitle}.json`;
      a.click();
      showToast('प्रोजेक्ट फाईल सेव्ह झाली (.json)');
    } else if (format === 'png' || format === 'jpg') {
      const mime = format === 'png' ? 'image/png' : 'image/jpeg';
      const dataUrl = stage.toDataURL({ pixelRatio: format === 'png' ? 2 : 1.8, mimeType: mime, quality: 0.95 });
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `${safeTitle}.${format}`;
      a.click();
      showToast(`${format.toUpperCase()} डाउनलोड सुरू झाले!`);
    } else if (format === 'pdf') {
      const dataUrl = stage.toDataURL({ pixelRatio: 2, mimeType: 'image/jpeg', quality: 0.95 });
      const { jsPDF } = window.jspdf;
      const orientation = state.width > state.height ? 'l' : 'p';
      const pdf = new jsPDF({ orientation, unit: 'px', format: [state.width, state.height] });
      pdf.addImage(dataUrl, 'JPEG', 0, 0, state.width, state.height);
      pdf.save(`${safeTitle}.pdf`);
      showToast('Print-Ready PDF डाउनलोड झाले!');
    }

    setZoom(prevScale);
    selectElement(prevSel);
    $('exportModal').style.display = 'none';
  }

  function bindEvents() {
    // Rail tabs
    document.querySelectorAll('.rail-btn').forEach((btn) => {
      btn.onclick = () => {
        document.querySelectorAll('.rail-btn').forEach((b) => b.classList.remove('active'));
        document.querySelectorAll('.drawer-panel').forEach((p) => p.classList.remove('active'));
        btn.classList.add('active');
        $(`tab-${btn.dataset.tab}`).classList.add('active');
      };
    });

    $('projectTitle').onchange = (e) => { state.title = e.target.value; pushHistory(); };
    $('btnUndo').onclick = undo;
    $('btnRedo').onclick = redo;
    $('btnZoomOut').onclick = () => setZoom(scale - 0.1);
    $('btnZoomIn').onclick = () => setZoom(scale + 0.1);
    $('btnZoomFit').onclick = fitZoom;

    // Import & Uploads
    $('btnImportFile').onclick = () => $('globalFileInput').click();
    $('globalFileInput').onchange = (e) => { handleUploadedFiles(e.target.files); e.target.value = ''; };

    const dz = $('dropZone');
    dz.onclick = () => $('photoUploadInput').click();
    $('photoUploadInput').onchange = (e) => { handleUploadedFiles(e.target.files); e.target.value = ''; };
    dz.ondragover = (e) => { e.preventDefault(); dz.classList.add('dragover'); };
    dz.ondragleave = () => dz.classList.remove('dragover');
    dz.ondrop = (e) => { e.preventDefault(); dz.classList.remove('dragover'); handleUploadedFiles(e.dataTransfer.files); };

    // Direct Canvas Drag & Drop
    const sw = $('stageWrapper');
    const ov = $('canvasDropOverlay');
    sw.ondragover = (e) => { e.preventDefault(); ov.classList.add('show'); };
    sw.ondragleave = () => ov.classList.remove('show');
    sw.ondrop = (e) => {
      e.preventDefault();
      ov.classList.remove('show');
      const rect = sw.getBoundingClientRect();
      const dropPoint = { x: (e.clientX - rect.left) / scale, y: (e.clientY - rect.top) / scale };
      handleUploadedFiles(e.dataTransfer.files, dropPoint);
    };

    // Text presets
    const presetDefs = {
      title: { text: 'नवे शीर्षक येथे लिहा', fontFamily: 'Rozha One', fontSize: 54, fontStyle: 'normal', fill: '#8E0F2F' },
      subtitle: { text: 'उपशीर्षक / नाव', fontFamily: 'Mukta', fontSize: 34, fontStyle: 'bold', fill: '#46172A' },
      verse: { text: '॥ श्री गणेशाय नमः ॥', fontFamily: 'Tillana', fontSize: 26, fontStyle: 'bold', fill: '#6B104E' },
      body: { text: 'कार्यक्रमाचा तपशील, तारीख व वेळ येथे लिहा.', fontFamily: 'Mukta', fontSize: 26, fontStyle: 'bold', fill: '#361221' },
      phone: { text: 'Mo. 9975364336', fontFamily: 'Khand', fontSize: 28, fontStyle: 'bold', fill: '#3E082C' }
    };
    document.querySelectorAll('.text-preset-btn').forEach((btn) => {
      btn.onclick = () => {
        const p = presetDefs[btn.dataset.preset];
        const id = 'txt-' + Date.now();
        state.elements.push({
          id, type: 'text', name: p.text.slice(0, 20),
          x: Math.round(state.width / 2 - 300), y: Math.round(state.height / 2 - 40), width: 600,
          lineHeight: 1.3, align: 'center', ...p
        });
        selectedId = id;
        pushHistory();
        renderCanvas();
      };
    });

    // Elements
    document.querySelectorAll('.elem-card').forEach((btn) => {
      btn.onclick = () => {
        const k = btn.dataset.elem;
        const id = 'el-' + Date.now();
        const cx = Math.round(state.width / 2);
        const cy = Math.round(state.height / 2);
        if (k === 'goldFrame') state.elements.push({ id, type: 'rect', name: 'सोनेरी बॉक्स', x: cx - 260, y: cy - 110, width: 520, height: 220, fill: '#FFFDF8', stroke: '#D4A12A', strokeWidth: 3, cornerRadius: 18 });
        if (k === 'royalRibbon') state.elements.push({ id, type: 'rect', name: 'रॉयल रिबन', x: cx - 350, y: cy - 26, width: 700, height: 52, fill: '#6B104E', stroke: '#F4CF67', strokeWidth: 2.5, cornerRadius: 26 });
        if (k === 'goldCircle') state.elements.push({ id, type: 'image', name: 'गोल फोटो फ्रेम', portraitKey: 'madhav', x: cx - 100, y: cy - 100, width: 200, height: 200, mask: 'circle', borderColor: '#D4A12A', borderWidth: 6 });
        if (k === 'divider') state.elements.push({ id, type: 'text', name: 'सजावटीची रेषा', x: cx - 360, y: cy - 18, width: 720, text: '────────────  ✦  ────────────', fontFamily: 'Mukta', fontSize: 24, fontStyle: 'bold', fill: '#C69320', align: 'center' });
        if (k === 'badgePill') state.elements.push({ id, type: 'rect', name: 'शीर्षक बॅज', x: cx - 95, y: cy - 20, width: 190, height: 40, fill: '#741152', stroke: '#E5B94B', strokeWidth: 2, cornerRadius: 20 });
        if (k === 'inviteBox') state.elements.push({ id, type: 'rect', name: 'श्री ____ बॉक्स', x: cx - 300, y: cy - 48, width: 600, height: 96, fill: '#FFFDF8', stroke: '#E5B94B', strokeWidth: 3, cornerRadius: 16 });
        selectedId = id;
        pushHistory();
        renderCanvas();
      };
    });

    // Themes
    document.querySelectorAll('.theme-card').forEach((btn) => {
      btn.onclick = () => applyTheme(btn.dataset.theme);
    });

    // Property controls
    const withSel = (fn) => {
      const el = state.elements.find((x) => x.id === selectedId);
      if (!el) return;
      fn(el);
      pushHistory();
      renderCanvas();
    };
    $('tFont').onchange = (e) => withSel((el) => { el.fontFamily = e.target.value; });
    $('tSize').onchange = (e) => withSel((el) => { el.fontSize = Math.max(10, Number(e.target.value) || 24); });
    $('tSizeDec').onclick = () => withSel((el) => { el.fontSize = Math.max(10, (el.fontSize || 28) - 2); });
    $('tSizeInc').onclick = () => withSel((el) => { el.fontSize = Math.min(180, (el.fontSize || 28) + 2); });
    $('tColor').oninput = (e) => withSel((el) => { el.fill = e.target.value; });
    $('tBold').onclick = () => withSel((el) => { el.fontStyle = (el.fontStyle || '').includes('bold') ? 'normal' : 'bold'; });
    document.querySelectorAll('#propText [data-align]').forEach((b) => {
      b.onclick = () => withSel((el) => { el.align = b.dataset.align; });
    });
    $('tEditBtn').onclick = () => {
      const el = state.elements.find((x) => x.id === selectedId);
      const node = layer.findOne(`#${selectedId}`);
      if (el && node) openInlineTextEditor(el, node);
    };

    $('iReplaceBtn').onclick = () => $('replacePhotoInput').click();
    $('replacePhotoInput').onchange = (e) => { handleUploadedFiles(e.target.files); e.target.value = ''; };
    $('iMaskToggle').onclick = () => withSel((el) => { el.mask = el.mask === 'rect' ? 'circle' : 'rect'; });
    $('iBorderColor').oninput = (e) => withSel((el) => { el.borderColor = e.target.value; });
    $('iBorderW').onchange = (e) => withSel((el) => { el.borderWidth = Math.max(0, Number(e.target.value) || 0); });
    $('iBorderDec').onclick = () => withSel((el) => { el.borderWidth = Math.max(0, (el.borderWidth ?? 6) - 1); });
    $('iBorderInc').onclick = () => withSel((el) => { el.borderWidth = Math.min(24, (el.borderWidth ?? 6) + 1); });

    $('sFill').oninput = (e) => withSel((el) => { el.fill = e.target.value; });
    $('sStroke').oninput = (e) => withSel((el) => { el.stroke = e.target.value; });
    $('sStrokeW').onchange = (e) => withSel((el) => { el.strokeWidth = Math.max(0, Number(e.target.value) || 0); });
    $('sStrokeDec').onclick = () => withSel((el) => { el.strokeWidth = Math.max(0, (el.strokeWidth ?? 2) - 1); });
    $('sStrokeInc').onclick = () => withSel((el) => { el.strokeWidth = Math.min(20, (el.strokeWidth ?? 2) + 1); });
    $('sOpacity').oninput = (e) => withSel((el) => { el.opacity = Number(e.target.value); });

    $('cFront').onclick = () => {
      const idx = state.elements.findIndex((x) => x.id === selectedId);
      if (idx >= 0 && idx < state.elements.length - 1) {
        const [item] = state.elements.splice(idx, 1);
        state.elements.splice(idx + 1, 0, item);
        pushHistory(); renderCanvas();
      }
    };
    $('cBack').onclick = () => {
      const idx = state.elements.findIndex((x) => x.id === selectedId);
      if (idx > 0) {
        const [item] = state.elements.splice(idx, 1);
        state.elements.splice(idx - 1, 0, item);
        pushHistory(); renderCanvas();
      }
    };
    $('cDup').onclick = () => {
      const el = state.elements.find((x) => x.id === selectedId);
      if (!el) return;
      const copy = clone(el);
      copy.id = 'dup-' + Date.now();
      copy.x += 24; copy.y += 24;
      state.elements.push(copy);
      selectedId = copy.id;
      pushHistory(); renderCanvas();
    };
    $('cDelete').onclick = () => {
      if (!selectedId) return;
      state.elements = state.elements.filter((x) => x.id !== selectedId);
      selectedId = null;
      pushHistory(); renderCanvas();
    };

    $('btnResetTemplate').onclick = () => loadTemplate(state.templateId);

    // Export modal
    $('btnOpenExport').onclick = () => { $('exportModal').style.display = 'grid'; };
    $('btnCloseExport').onclick = () => { $('exportModal').style.display = 'none'; };
    $('exportModal').onclick = (e) => { if (e.target.id === 'exportModal') $('exportModal').style.display = 'none'; };
    document.querySelectorAll('.export-option').forEach((btn) => {
      btn.onclick = () => exportDesign(btn.dataset.format);
    });

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA') return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(); }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') { e.preventDefault(); redo(); }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'd') { e.preventDefault(); $('cDup').click(); }
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedId) { e.preventDefault(); $('cDelete').click(); }
    });

    window.addEventListener('resize', fitZoom);
  }

  async function boot() {
    initStage();
    renderPortraitsPanel();
    bindEvents();

    // Wait for Marathi Google Fonts before initial draw
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.elements) && parsed.elements.length > 0) {
          state = parsed;
          $('projectTitle').value = state.title || 'प्रथम वर्षश्राद्ध निमंत्रण पत्रिका';
          fitZoom();
          pushHistory();
          renderCanvas();
          renderTemplatesPanel();
          return;
        }
      }
    } catch { /* ignore corrupted storage */ }

    loadTemplate('marathi-varshashraddha', true);
  }

  boot();
})();
