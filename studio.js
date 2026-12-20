(function() {
'use strict';
const poster = document.querySelector('.poster');
const canvasStage = document.getElementById('canvasStage');
const canvasScaler = document.getElementById('canvasScaler');
const canvasScalerWrap = document.getElementById('canvasScalerWrap');
const workspaceGrid = document.getElementById('workspaceGrid');
const leftPanel = document.getElementById('leftPanel');
const rightPanel = document.getElementById('rightPanel');
const leftDrawerTitle = document.getElementById('leftDrawerTitle');
const leftDrawerBody = document.getElementById('leftDrawerBody');
const inspectorBody = document.getElementById('inspectorBody');
const inspHeaderTitle = document.getElementById('inspHeaderTitle');
const gizmoEl = document.getElementById('selectionGizmo');
const ghostOverlay = document.getElementById('ghostOverlay');
const customOverlay = document.getElementById('customLayersOverlay');
const snapLineX = document.getElementById('snapLineX');
const snapLineY = document.getElementById('snapLineY');
const toastBox = document.getElementById('toastBox');
const btnModeFrame = document.getElementById('btnModeFrame');
const btnModeImage = document.getElementById('btnModeImage');
const btnUndo = document.getElementById('btnUndo');
const btnRedo = document.getElementById('btnRedo');
const btnPreview = document.getElementById('btnPreview');
const btnPrint = document.getElementById('btnPrint');
const btnSaveHtml = document.getElementById('btnSaveHtml');
const slotPhotoInput = document.getElementById('slotPhotoInput');
const uploadLibraryInput = document.getElementById('uploadLibraryInput');
const bgPhotoInput = document.getElementById('bgPhotoInput');
const BUILTIN_ASSETS = JSON.parse(document.getElementById('builtinAssetsData').textContent || '[]');
const PRO_FRAMES = [
{ id: 'circle', name: 'गोल मेडॅलियन', css: 'border-radius:50%;' },
{ id: 'arch', name: 'मंदिर कमान', css: 'border-radius:50% 50% 6px 6px / 38% 38% 6px 6px;' },
{ id: 'scallop', name: 'शाही मोहोर', css: 'clip-path:polygon(50% 2%,63% 7%,77% 6%,86% 17%,96% 28%,95% 42%,99% 55%,91% 67%,91% 81%,79% 89%,67% 97%,54% 94%,41% 98%,29% 90%,16% 86%,10% 74%,2% 62%,6% 48%,3% 34%,13% 23%,20% 11%,34% 8%);' },
{ id: 'lotus', name: 'कमळ फ्रेम', css: 'clip-path:polygon(50% 0%,68% 14%,88% 10%,96% 32%,100% 56%,88% 82%,68% 96%,50% 100%,32% 96%,12% 82%,0% 56%,4% 32%,12% 10%,32% 14%);' },
{ id: 'kalash', name: 'मंगल कलश', css: 'clip-path:polygon(36% 0%,64% 0%,60% 14%,76% 22%,94% 46%,92% 76%,72% 98%,28% 98%,8% 76%,6% 46%,24% 22%,40% 14%);' },
{ id: 'dome', name: 'घुमट आकार', css: 'border-radius:50% 50% 14px 14px / 50% 50% 10px 10px;' },
{ id: 'oval', name: 'अंडाकृती', css: 'border-radius:50% / 40%;' },
{ id: 'rounded', name: 'राउंड कार्ड', css: 'border-radius:12px;' },
{ id: 'hexagon', name: 'षटकोन', css: 'clip-path:polygon(50% 0%,95% 25%,95% 75%,50% 100%,5% 75%,5% 25%);' },
{ id: 'octagon', name: 'अष्टकोन', css: 'clip-path:polygon(30% 0%,70% 0%,100% 30%,100% 70%,70% 100%,30% 100%,0% 70%,0% 30%);' },
{ id: 'diamond', name: 'तिलक हिरा', css: 'clip-path:polygon(50% 0%,100% 50%,50% 100%,0% 50%);' },
{ id: 'shield', name: 'मराठा ढाल', css: 'clip-path:polygon(50% 0%,96% 14%,92% 62%,50% 100%,8% 62%,4% 14%);' },
{ id: 'star', name: 'सूर्य तारा', css: 'clip-path:polygon(50% 0%,62% 16%,82% 8%,82% 28%,100% 38%,88% 56%,96% 76%,76% 80%,68% 98%,50% 88%,32% 98%,24% 80%,4% 76%,12% 56%,0% 38%,18% 28%,18% 8%,38% 16%);' },
{ id: 'leaf', name: 'पिंपळ पान', css: 'border-radius:4px 50% 4px 50%;' },
{ id: 'pill', name: 'कॅप्सूल', css: 'border-radius:999px;' },
{ id: 'square', name: 'चौकोन फ्रेम', css: 'border-radius:3px;' }
];
const PRO_ELEMENTS = [
{ id: 'om', name: 'पवित्र ॐ', w: 140, h: 140, svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="54" fill="var(--c2)" stroke="var(--c1)" stroke-width="4"/><circle cx="60" cy="60" r="46" fill="none" stroke="var(--c1)" stroke-width="1.5" stroke-dasharray="4 3"/><text x="60" y="79" text-anchor="middle" font-size="60" font-family="Rozha One, serif" fill="var(--c1)">ॐ</text></svg>` },
{ id: 'swastik', name: 'मंगल स्वस्तिक', w: 130, h: 130, svg: `<svg viewBox="0 0 120 120"><rect x="12" y="12" width="96" height="96" rx="16" fill="var(--c2)" stroke="var(--c1)" stroke-width="4"/><path d="M60 24 V96 M24 60 H96 M60 24 H88 M60 96 H32 M24 60 V32 M96 60 V88" stroke="var(--c1)" stroke-width="9" stroke-linecap="round" fill="none"/><circle cx="42" cy="42" r="4" fill="var(--c1)"/><circle cx="78" cy="42" r="4" fill="var(--c1)"/><circle cx="42" cy="78" r="4" fill="var(--c1)"/><circle cx="78" cy="78" r="4" fill="var(--c1)"/></svg>` },
{ id: 'kalash', name: 'मंगल कलश', w: 150, h: 170, svg: `<svg viewBox="0 0 120 140"><path d="M35 48 Q20 30 42 28 Q52 40 50 48 Z" fill="#15803D"/><path d="M85 48 Q100 30 78 28 Q68 40 70 48 Z" fill="#15803D"/><ellipse cx="60" cy="36" rx="18" ry="22" fill="#92400E" stroke="var(--c1)" stroke-width="2"/><path d="M40 52 H80 L74 62 C92 74 96 106 76 124 H44 C24 106 28 74 46 62 Z" fill="var(--c1)" stroke="var(--c2)" stroke-width="3"/><path d="M42 86 Q60 96 78 86" fill="none" stroke="var(--c2)" stroke-width="3"/><text x="60" y="110" text-anchor="middle" font-size="22" fill="var(--c2)" font-weight="bold">ॐ</text></svg>` },
{ id: 'diya', name: 'तेजोमय दिवा', w: 150, h: 130, svg: `<svg viewBox="0 0 140 120"><path d="M70 10 C84 32 82 52 70 60 C58 52 56 32 70 10 Z" fill="#FDE047"/><path d="M70 24 C77 38 76 50 70 56 C64 50 63 38 70 24 Z" fill="#F97316"/><path d="M18 68 Q70 54 122 68 C112 96 92 108 70 108 C48 108 28 96 18 68 Z" fill="var(--c2)" stroke="var(--c1)" stroke-width="3.5"/><path d="M34 78 Q70 92 106 78" fill="none" stroke="var(--c1)" stroke-width="2.5"/></svg>` },
{ id: 'lotus_svg', name: 'सुवर्ण कमळ', w: 170, h: 120, svg: `<svg viewBox="0 0 160 110"><path d="M80 14 C96 42 96 74 80 94 C64 74 64 42 80 14 Z" fill="var(--c1)" stroke="var(--c2)" stroke-width="2.5"/><path d="M80 94 C52 78 38 48 48 24 C66 42 74 66 80 94 Z" fill="var(--c1)" opacity="0.9" stroke="var(--c2)" stroke-width="2"/><path d="M80 94 C108 78 122 48 112 24 C94 42 86 66 80 94 Z" fill="var(--c1)" opacity="0.9" stroke="var(--c2)" stroke-width="2"/><path d="M80 94 C38 92 14 72 16 48 C40 56 60 72 80 94 Z" fill="var(--c2)" stroke="var(--c1)" stroke-width="2"/><path d="M80 94 C122 92 146 72 144 48 C120 56 100 72 80 94 Z" fill="var(--c2)" stroke="var(--c1)" stroke-width="2"/></svg>` },
{ id: 'toran', name: 'झेंडूचे तोरण', w: 380, h: 100, svg: `<svg viewBox="0 0 380 100"><path d="M8 14 Q95 72 190 22 Q285 72 372 14" fill="none" stroke="#15803D" stroke-width="6"/><g fill="#F97316" stroke="#FDE047" stroke-width="2"><circle cx="38" cy="30" r="11"/><circle cx="72" cy="44" r="12"/><circle cx="110" cy="47" r="12"/><circle cx="150" cy="38" r="12"/><circle cx="190" cy="24" r="13" fill="var(--c1)"/><circle cx="230" cy="38" r="12"/><circle cx="270" cy="47" r="12"/><circle cx="308" cy="44" r="12"/><circle cx="342" cy="30" r="11"/></g></svg>` },
{ id: 'ribbon', name: 'शाही रिबन पट्टी', w: 340, h: 86, svg: `<svg viewBox="0 0 340 86"><polygon points="24,14 316,14 334,43 316,72 24,72 6,43" fill="var(--c2)" stroke="var(--c1)" stroke-width="3.5"/><polygon points="32,22 308,22 322,43 308,64 32,64 18,43" fill="none" stroke="var(--c1)" stroke-width="1.2" stroke-dasharray="4 3"/></svg>` },
{ id: 'seal', name: 'मोहोर बॅज', w: 170, h: 170, svg: `<svg viewBox="0 0 160 160"><polygon points="80,4 96,16 116,12 124,30 144,36 142,56 156,72 144,88 148,108 130,118 124,138 104,136 88,152 72,140 52,146 42,128 22,122 24,102 8,86 20,70 14,50 32,40 38,20 58,22" fill="var(--c2)" stroke="var(--c1)" stroke-width="3.5"/><circle cx="80" cy="80" r="56" fill="none" stroke="var(--c1)" stroke-width="1.8" stroke-dasharray="4 3"/></svg>` },
{ id: 'divider', name: 'सोनेरी विभाजक', w: 360, h: 40, svg: `<svg viewBox="0 0 360 40"><line x1="12" y1="20" x2="148" y2="20" stroke="var(--c1)" stroke-width="3"/><line x1="212" y1="20" x2="348" y2="20" stroke="var(--c1)" stroke-width="3"/><polygon points="180,4 198,20 180,36 162,20" fill="var(--c1)" stroke="var(--c2)" stroke-width="2"/><circle cx="152" cy="20" r="4" fill="var(--c1)"/><circle cx="208" cy="20" r="4" fill="var(--c1)"/></svg>` },
{ id: 'corner', name: 'कोपरा नक्षी', w: 140, h: 140, svg: `<svg viewBox="0 0 120 120"><path d="M10 110 V10 H110" fill="none" stroke="var(--c1)" stroke-width="5"/><path d="M22 96 V22 H96" fill="none" stroke="var(--c1)" stroke-width="2"/><path d="M10 10 Q46 10 46 46 Q10 46 10 10 Z" fill="var(--c1)" opacity="0.85"/><circle cx="62" cy="22" r="4" fill="var(--c1)"/><circle cx="22" cy="62" r="4" fill="var(--c1)"/></svg>` },
{ id: 'sunburst', name: 'प्रभामंडळ (Aura)', w: 220, h: 220, svg: `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="88" fill="none" stroke="var(--c1)" stroke-width="2" stroke-dasharray="6 6"/><circle cx="100" cy="100" r="72" fill="var(--c1)" opacity="0.24"/><circle cx="100" cy="100" r="56" fill="none" stroke="var(--c1)" stroke-width="3"/></svg>` },
{ id: 'dhwaj', name: 'भगवा ध्वज', w: 140, h: 160, svg: `<svg viewBox="0 0 120 140"><line x1="22" y1="12" x2="22" y2="132" stroke="var(--c1)" stroke-width="6" stroke-linecap="round"/><polygon points="25,18 108,34 82,52 108,70 25,84" fill="#F97316" stroke="var(--c1)" stroke-width="2.5"/><text x="48" y="60" font-size="24" fill="#FFF8DC" font-family="Rozha One, serif">ॐ</text></svg>` },
{ id: 'veena', name: 'वीणा व टाळ', w: 160, h: 150, svg: `<svg viewBox="0 0 140 130"><circle cx="42" cy="92" r="24" fill="var(--c2)" stroke="var(--c1)" stroke-width="3"/><line x1="56" y1="76" x2="112" y2="20" stroke="var(--c1)" stroke-width="7" stroke-linecap="round"/><circle cx="114" cy="18" r="7" fill="var(--c1)"/><circle cx="96" cy="96" r="14" fill="var(--c1)" stroke="var(--c2)" stroke-width="2.5"/><circle cx="114" cy="84" r="14" fill="var(--c1)" stroke="var(--c2)" stroke-width="2.5"/></svg>` },
{ id: 'shankh', name: 'पाञ्चजन्य शंख', w: 150, h: 120, svg: `<svg viewBox="0 0 140 110"><path d="M22 60 C22 30 62 18 96 34 C118 44 124 62 108 76 C88 94 42 90 22 60 Z" fill="#FFF9EB" stroke="var(--c1)" stroke-width="3.5"/><path d="M44 40 Q68 58 46 78 M68 34 Q90 54 72 80" fill="none" stroke="var(--c1)" stroke-width="2.5"/></svg>` },
{ id: 'bell', name: 'मंदिर घंटा', w: 130, h: 150, svg: `<svg viewBox="0 0 120 140"><line x1="60" y1="6" x2="60" y2="30" stroke="var(--c1)" stroke-width="5"/><path d="M36 46 C36 28 84 28 84 46 L96 104 H24 Z" fill="var(--c1)" stroke="var(--c2)" stroke-width="3"/><circle cx="60" cy="112" r="9" fill="var(--c2)" stroke="var(--c1)" stroke-width="2.5"/></svg>` },
{ id: 'frame_arch_gold', name: 'सुवर्ण कमान', w: 260, h: 280, svg: `<svg viewBox="0 0 220 240"><path d="M16 228 V96 C16 38 72 16 110 16 C148 16 204 38 204 96 V228 Z" fill="none" stroke="var(--c1)" stroke-width="7"/><path d="M28 218 V98 C28 48 76 28 110 28 C144 28 192 48 192 98 V218 Z" fill="none" stroke="var(--c1)" stroke-width="2" stroke-dasharray="5 4"/></svg>` }
];
const PRO_TEXT_PRESETS = [
{ name: 'मुख्य ३डी शीर्षक', text: 'अखंड हरिनाम सप्ताह', font: "'Yatra One', serif", size: 64, color: '#FFE484', bg: 'transparent' },
{ name: 'सुलेखन आशीर्वाद', text: '॥ जय हरी विठ्ठल ॥', font: "'Tillana', cursive", size: 36, color: '#FFF4C2', bg: 'transparent' },
{ name: 'भव्य उपशीर्षक', text: 'श्रीमद् भागवत कथा सोहळा', font: "'Rozha One', serif", size: 44, color: '#FFF8DC', bg: 'transparent' },
{ name: 'तारीख रिबन पट्टी', text: 'दि. ०४/१२/२०२६ • शुक्रवार', font: "'Khand', sans-serif", size: 28, color: '#FFF7D6', bg: '#123458' },
{ name: 'कीर्तनकार नाव', text: 'ह.भ.प. महाराज', font: "'Mukta', sans-serif", size: 34, color: '#52060E', bg: '#FFF3D4' },
{ name: 'संपर्क / विनीत', text: 'आपले विनीत : समस्त गावकरी मंडळी', font: "'Mukta', sans-serif", size: 28, color: '#FFE484', bg: '#52060E' }
];
const PRO_THEMES = [
{ id: 'default', name: 'शाही सिंदूर-सुवर्ण', grad: 'linear-gradient(135deg,#52060E,#A81420,#FFE484)' },
{ id: 'saffron', name: 'केसरी-भगवा उत्सव', grad: 'linear-gradient(135deg,#5A1504,#D94E0F,#FFE484)' },
{ id: 'peacock', name: 'मोरपंखी भक्ती', grad: 'linear-gradient(135deg,#0B253A,#1D618C,#FFE484)' },
{ id: 'emerald', name: 'तुळशी-पाचू हरित', grad: 'linear-gradient(135deg,#0B3324,#1D7552,#FFE484)' },
{ id: 'plum', name: 'राजसी जांभळा-सुवर्ण', grad: 'linear-gradient(135deg,#2D0B38,#7E2296,#FFE484)' },
{ id: 'ivory', name: 'सुवर्ण रेशीम', grad: 'linear-gradient(135deg,#6B1D14,#BA3B27,#FFF3D4)' }
];
let state = {
theme: 'default',
slots: {},       // slotId -> { fx, fy, fs, fr, shape, border, z, visible, locked, clip, ix, iy, is, ir, ifx, ify, io, ib, ic, isat }
movables: {},    // layerId -> { lx, ly, ls, lr, z, visible, locked, c1, c2, opacity }
bg: { visible: true, veilOpacity: 1, hairline: true },
customCounter: 0
};
let userUploads = []; // { name, dataUrl }
let activeDrawer = 'layers';
let layerFilter = 'all';
let selectedId = null;
let selectedType = null;       // 'slot' | 'movable' | 'custom-text' | 'ornament' | 'bg' | 'inline-text'
let selectedInlineEl = null;   // when user clicks any template editable text
let selectionTarget = 'frame'; // 'frame' | 'image'
let zoomMode = 'fit';
let currentScale = 0.5;
let undoStack = [];
let redoStack = [];
let pendingPhotoSlotId = null;
let toastTimer = null;
function showToast(msg) {
toastBox.textContent = msg;
toastBox.classList.add('show');
clearTimeout(toastTimer);
toastTimer = setTimeout(() => toastBox.classList.remove('show'), 2500);
}
const editableSelectors = [
'.d-name', '.hn', '.hs', '.hero-blessing', '.hero-sub-glow', '.village-ribbon span',
'.y1', '.y2', '.invite-copy', '.mr', '.mn',
'.st1', '.st2', '.st3', '.st4', '.daily-ribbon', '.daily-lines',
'.k-date-pill', '.k-time', '.k-name', '.k-place', '.vitthal-tag',
'.credits-copy', '.sound-ribbon', '.a-role', '.a-name',
'.fs-h', '.fs-d', '.fs-t', '.vo-kicker', '.vo-main', '.vo-sub', '.vo-tip'
];
function initEditableTexts() {
poster.querySelectorAll(editableSelectors.join(', ')).forEach(el => {
el.setAttribute('data-editable', '1');
el.setAttribute('contenteditable', 'true');
el.setAttribute('spellcheck', 'false');
});
}
initEditableTexts();
function fitImageNaturally(frameEl, imgEl, mode) {
const clip = frameEl.querySelector('.canva-clip');
if (!clip || !imgEl) return;
const fw = clip.clientWidth || frameEl.clientWidth || 120;
const fh = clip.clientHeight || frameEl.clientHeight || 120;
const nw = imgEl.naturalWidth || fw;
const nh = imgEl.naturalHeight || fh;
const frameRatio = fw / fh;
const imgRatio = nw / nh;
const kind = frameEl.dataset.slotKind || 'medallion';
const useContain = mode === 'contain' || (mode !== 'cover' && (kind === 'popout' || kind === 'vitthal' || kind === 'free'));
if (useContain) {
if (imgRatio >= frameRatio) { imgEl.style.width = fw + 'px'; imgEl.style.height = 'auto'; }
else { imgEl.style.height = fh + 'px'; imgEl.style.width = 'auto'; }
} else {
if (imgRatio >= frameRatio) { imgEl.style.height = fh + 'px'; imgEl.style.width = 'auto'; }
else { imgEl.style.width = fw + 'px'; imgEl.style.height = 'auto'; }
}
}
function defaultSlotState(frameEl) {
const defaultClip = frameEl.dataset.clip !== 'false';
const kind = frameEl.dataset.slotKind || 'medallion';
return {
fx: 0, fy: 0, fs: 1, fr: 0,
shape: kind === 'vitthal' ? 'arch' : (kind === 'free' ? 'square' : 'circle'),
border: 'default',
z: parseInt(getComputedStyle(frameEl).zIndex, 10) || 4,
visible: true, locked: false, clip: defaultClip,
ix: 0, iy: 0, is: 1, ir: 0, ifx: 1, ify: 1, io: 1, ib: 100, ic: 100, isat: 100
};
}
function defaultMovableState(el) {
return {
lx: 0, ly: 0, ls: 1, lr: 0,
z: parseInt(getComputedStyle(el).zIndex, 10) || 5,
visible: true, locked: false, c1: '#FFE484', c2: '#7D0C17', opacity: 1
};
}
function initAllLayers() {
try {
const saved = document.getElementById('studioStateData');
if (saved && saved.textContent.trim().length > 2) {
const parsed = JSON.parse(saved.textContent);
if (parsed && parsed.slots) state = parsed;
}
} catch (e) {}
poster.querySelectorAll('.canva-frame').forEach(frameEl => {
const id = frameEl.dataset.slotId;
if (!state.slots[id]) state.slots[id] = defaultSlotState(frameEl);
const imgEl = frameEl.querySelector('.canva-img');
if (imgEl) {
if (imgEl.complete && imgEl.naturalWidth > 0) fitImageNaturally(frameEl, imgEl);
else imgEl.addEventListener('load', () => fitImageNaturally(frameEl, imgEl), { once: true });
}
applySlotToDOM(id);
});
poster.querySelectorAll('.movable-layer').forEach(el => {
const id = el.dataset.layerId;
if (!state.movables[id]) state.movables[id] = defaultMovableState(el);
applyMovableToDOM(id);
});
applyThemeAndBgToDOM();
}
function applySlotToDOM(slotId) {
const frameEl = poster.querySelector(`.canva-frame[data-slot-id="${slotId}"]`);
const s = state.slots[slotId];
if (!frameEl || !s) return;
frameEl.style.setProperty('--fx', s.fx + 'px');
frameEl.style.setProperty('--fy', s.fy + 'px');
frameEl.style.setProperty('--fs', s.fs);
frameEl.style.setProperty('--fr', s.fr + 'deg');
frameEl.style.zIndex = s.z;
frameEl.dataset.clip = s.clip ? 'true' : 'false';
if (s.shape && s.shape !== 'default') frameEl.dataset.shape = s.shape;
else frameEl.removeAttribute('data-shape');
if (s.border && s.border !== 'default') frameEl.dataset.border = s.border;
else frameEl.removeAttribute('data-border');
frameEl.classList.toggle('layer-hidden', !s.visible);
frameEl.classList.toggle('layer-locked', !!s.locked);
const imgEl = frameEl.querySelector('.canva-img');
if (imgEl) {
imgEl.style.setProperty('--ix', s.ix + 'px');
imgEl.style.setProperty('--iy', s.iy + 'px');
imgEl.style.setProperty('--is', s.is);
imgEl.style.setProperty('--ir', s.ir + 'deg');
imgEl.style.setProperty('--ifx', s.ifx);
imgEl.style.setProperty('--ify', s.ify);
imgEl.style.setProperty('--io', s.io);
imgEl.style.setProperty('--ib', (s.ib ?? 100) + '%');
imgEl.style.setProperty('--ic', (s.ic ?? 100) + '%');
imgEl.style.setProperty('--isat', (s.isat ?? 100) + '%');
}
}
function applyMovableToDOM(layerId) {
const el = poster.querySelector(`[data-layer-id="${layerId}"]`);
const m = state.movables[layerId];
if (!el || !m) return;
el.style.setProperty('--lx', m.lx + 'px');
el.style.setProperty('--ly', m.ly + 'px');
el.style.setProperty('--ls', m.ls);
el.style.setProperty('--lr', m.lr + 'deg');
el.style.zIndex = m.z;
el.style.opacity = m.opacity ?? 1;
if (m.c1) el.style.setProperty('--c1', m.c1);
if (m.c2) el.style.setProperty('--c2', m.c2);
el.classList.toggle('layer-hidden', !m.visible);
el.classList.toggle('layer-locked', !!m.locked);
}
function applyThemeAndBgToDOM() {
if (state.theme && state.theme !== 'default') poster.dataset.theme = state.theme;
else poster.removeAttribute('data-theme');
const bgLayer = document.getElementById('posterBgLayer');
const hairline = document.getElementById('posterGoldHairline');
if (bgLayer) bgLayer.classList.toggle('layer-hidden', !state.bg.visible);
poster.style.setProperty('--veil-opacity', state.bg.veilOpacity);
if (hairline) hairline.classList.toggle('layer-hidden', !state.bg.hairline);
}
function captureFullSnapshot() {
const slotSrcs = {};
poster.querySelectorAll('.canva-frame').forEach(f => {
const id = f.dataset.slotId;
const im = f.querySelector('.canva-img');
if (im && !id.startsWith('custom_slot_')) slotSrcs[id] = im.src;
});
return JSON.stringify({
state,
customHtml: customOverlay.innerHTML,
slotSrcs
});
}
function pushHistory() {
undoStack.push(captureFullSnapshot());
if (undoStack.length > 35) undoStack.shift();
redoStack = [];
updateHistoryButtons();
}
function updateHistoryButtons() {
btnUndo.disabled = undoStack.length === 0;
btnRedo.disabled = redoStack.length === 0;
}
function restoreFullSnapshot(snapStr) {
try {
const snap = JSON.parse(snapStr);
state = snap.state;
customOverlay.innerHTML = snap.customHtml || '';
if (snap.slotSrcs) {
Object.keys(snap.slotSrcs).forEach(id => {
const im = poster.querySelector(`.canva-frame[data-slot-id="${id}"] .canva-img`);
if (im && im.src !== snap.slotSrcs[id]) im.src = snap.slotSrcs[id];
});
}
Object.keys(state.slots).forEach(applySlotToDOM);
Object.keys(state.movables).forEach(applyMovableToDOM);
applyThemeAndBgToDOM();
renderLeftDrawer();
renderInspector();
updateSelectionGizmo();
} catch (e) {}
}
btnUndo.addEventListener('click', () => {
if (!undoStack.length) return;
redoStack.push(captureFullSnapshot());
restoreFullSnapshot(undoStack.pop());
updateHistoryButtons();
showToast('↶ Undo केले');
});
btnRedo.addEventListener('click', () => {
if (!redoStack.length) return;
undoStack.push(captureFullSnapshot());
restoreFullSnapshot(redoStack.pop());
updateHistoryButtons();
showToast('↷ Redo केले');
});
function setSelection(id, type, target, inlineEl) {
selectedId = id;
selectedType = type;
selectedInlineEl = inlineEl || null;
selectionTarget = (type === 'slot') ? (target || selectionTarget || 'frame') : 'frame';
btnModeFrame.classList.toggle('active-frame', selectionTarget === 'frame');
btnModeImage.classList.toggle('active-image', selectionTarget === 'image');
poster.querySelectorAll('.canva-frame').forEach(el => {
el.classList.remove('is-selected-frame', 'is-selected-image');
if (type === 'slot' && el.dataset.slotId === id) {
el.classList.add(selectionTarget === 'image' ? 'is-selected-image' : 'is-selected-frame');
}
});
if (activeDrawer === 'layers') renderLeftDrawer();
renderInspector();
updateSelectionGizmo();
}
btnModeFrame.addEventListener('click', () => {
selectionTarget = 'frame';
btnModeFrame.classList.add('active-frame');
btnModeImage.classList.remove('active-image');
if (selectedType === 'slot' && selectedId) {
setSelection(selectedId, 'slot', 'frame');
showToast('⬜ फ्रेम मोड — आता फ्रेम हलवा, स्केल किंवा शेप बदला');
}
});
btnModeImage.addEventListener('click', () => {
selectionTarget = 'image';
btnModeImage.classList.add('active-image');
btnModeFrame.classList.remove('active-frame');
if (selectedType === 'slot' && selectedId) {
setSelection(selectedId, 'slot', 'image');
showToast('🖼️ फोटो मोड — आतला फोटो ड्रॅग, झूम किंवा रोटेट करा');
} else {
showToast('🖼️ फोटो मोड सक्रिय — कोणत्याही फोटोवर क्लिक करा');
}
});
function updateSelectionGizmo() {
ghostOverlay.innerHTML = '';
if (!document.body.classList.contains('edit-mode') || !selectedId || selectedType === 'bg' || selectedType === 'inline-text') {
gizmoEl.style.display = 'none';
return;
}
const targetEl = (selectedType === 'slot')
? poster.querySelector(`.canva-frame[data-slot-id="${selectedId}"]`)
: poster.querySelector(`[data-layer-id="${selectedId}"]`);
if (!targetEl) { gizmoEl.style.display = 'none'; return; }
const pRect = poster.getBoundingClientRect();
const tRect = targetEl.getBoundingClientRect();
const isImageMode = selectedType === 'slot' && selectionTarget === 'image';
const imgEl = isImageMode ? targetEl.querySelector('.canva-img') : null;
const boxRect = (isImageMode && imgEl) ? imgEl.getBoundingClientRect() : tRect;
const left = (boxRect.left - pRect.left) / currentScale;
const top = (boxRect.top - pRect.top) / currentScale;
const width = boxRect.width / currentScale;
const height = boxRect.height / currentScale;
gizmoEl.style.display = 'block';
gizmoEl.style.left = left + 'px';
gizmoEl.style.top = top + 'px';
gizmoEl.style.width = Math.max(24, width) + 'px';
gizmoEl.style.height = Math.max(24, height) + 'px';
gizmoEl.classList.toggle('mode-image', isImageMode);
if (isImageMode && imgEl && state.slots[selectedId] && state.slots[selectedId].clip) {
const s = state.slots[selectedId];
const fCx = (tRect.left + tRect.width / 2 - pRect.left) / currentScale;
const fCy = (tRect.top + tRect.height / 2 - pRect.top) / currentScale;
const clip = targetEl.querySelector('.canva-clip');
const cw = clip ? clip.clientWidth : targetEl.clientWidth;
const ch = clip ? clip.clientHeight : targetEl.clientHeight;
const mirror = document.createElement('div');
mirror.className = 'ghost-frame-mirror';
mirror.style.left = (fCx - cw / 2) + 'px';
mirror.style.top = (fCy - ch / 2) + 'px';
mirror.style.width = cw + 'px';
mirror.style.height = ch + 'px';
mirror.style.transform = `scale(${s.fs}) rotate(${s.fr}deg)`;
const gImg = document.createElement('img');
gImg.src = imgEl.src;
gImg.className = 'ghost-clone-img';
gImg.style.width = imgEl.style.width || '100%';
gImg.style.height = imgEl.style.height || 'auto';
gImg.style.transform = `translate(-50%, -50%) translate(${s.ix}px, ${s.iy}px) scale(${s.is}) rotate(${s.ir}deg) scaleX(${s.ifx}) scaleY(${s.ify})`;
mirror.appendChild(gImg);
ghostOverlay.appendChild(mirror);
}
const label = selectedType === 'slot'
? (isImageMode ? '🖼️ फोटो एडिट' : '⬜ फ्रेम')
: (selectedType === 'ornament' ? '🪷 घटक' : '📦 लेयर');
const switchBtn = selectedType === 'slot'
? `<button type="button" class="gizmo-pill-btn" id="gizmoSwitchTarget">${isImageMode ? '⬜ फ्रेम निवडा' : '🖼️ फोटो एडिट'}</button>`
: '';
const moveBtn = (selectedType === 'movable' || selectedType === 'custom-text' || selectedType === 'ornament')
? `<button type="button" class="gizmo-pill-btn" id="gizmoDragLayer" title="येथून ड्रॅग करा">✥ हलवा</button>`
: '';
gizmoEl.innerHTML = `
<div class="gizmo-badge">
<span>${label}</span>
${switchBtn}
${moveBtn}
</div>
<div class="gizmo-handle nw" data-corner="nw"></div>
<div class="gizmo-handle ne" data-corner="ne"></div>
<div class="gizmo-handle sw" data-corner="sw"></div>
<div class="gizmo-handle se" data-corner="se"></div>
<div class="gizmo-rotate-handle" id="gizmoRotate" title="फिरवण्यासाठी ड्रॅग करा">↻</div>
`;
const sw = document.getElementById('gizmoSwitchTarget');
if (sw) {
sw.addEventListener('pointerdown', e => e.stopPropagation());
sw.addEventListener('click', e => {
e.stopPropagation();
setSelection(selectedId, 'slot', isImageMode ? 'frame' : 'image');
});
}
const dragBtn = document.getElementById('gizmoDragLayer');
if (dragBtn) {
dragBtn.addEventListener('pointerdown', (e) => {
e.stopPropagation(); e.preventDefault();
const m = state.movables[selectedId];
if (!m || m.locked) return;
pushHistory();
dragOp = { kind: 'move-movable', id: selectedId, startX: e.clientX, startY: e.clientY, origX: m.lx, origY: m.ly };
});
}
gizmoEl.querySelectorAll('.gizmo-handle').forEach(h => {
h.addEventListener('pointerdown', (e) => startCornerScale(e, h.dataset.corner, boxRect));
});
const rotBtn = document.getElementById('gizmoRotate');
if (rotBtn) {
rotBtn.addEventListener('pointerdown', (e) => startRotateDrag(e, boxRect));
}
}
let dragOp = null;
poster.addEventListener('pointerdown', (e) => {
if (!document.body.classList.contains('edit-mode')) return;
const frameEl = e.target.closest('.canva-frame');
if (frameEl) {
const slotId = frameEl.dataset.slotId;
const s = state.slots[slotId];
if (!s || s.locked) return;
const targetMode = (selectedType === 'slot' && selectedId === slotId && selectionTarget === 'image')
? 'image'
: (btnModeImage.classList.contains('active-image') ? 'image' : 'frame');
setSelection(slotId, 'slot', targetMode);
e.preventDefault();
pushHistory();
dragOp = {
kind: targetMode === 'image' ? 'pan-image' : 'move-frame',
id: slotId,
startX: e.clientX,
startY: e.clientY,
origX: targetMode === 'image' ? s.ix : s.fx,
origY: targetMode === 'image' ? s.iy : s.fy
};
return;
}
const editTxt = e.target.closest('[data-editable="1"]');
if (editTxt) {
const customTxtParent = editTxt.closest('.custom-text-layer');
if (customTxtParent) {
setSelection(customTxtParent.dataset.layerId, 'custom-text', 'frame');
} else {
setSelection('inline_text', 'inline-text', 'frame', editTxt);
}
return;
}
const movEl = e.target.closest('.movable-layer');
if (movEl) {
const lid = movEl.dataset.layerId;
const m = state.movables[lid];
if (!m || m.locked) return;
const t = movEl.classList.contains('custom-ornament-layer')
? 'ornament'
: (movEl.classList.contains('custom-text-layer') ? 'custom-text' : 'movable');
setSelection(lid, t, 'frame');
e.preventDefault();
pushHistory();
dragOp = { kind: 'move-movable', id: lid, startX: e.clientX, startY: e.clientY, origX: m.lx, origY: m.ly };
}
});
poster.addEventListener('dblclick', (e) => {
if (!document.body.classList.contains('edit-mode')) return;
const frameEl = e.target.closest('.canva-frame');
if (!frameEl) return;
const slotId = frameEl.dataset.slotId;
if (state.slots[slotId] && state.slots[slotId].locked) return;
const nextMode = (selectedId === slotId && selectionTarget === 'image') ? 'frame' : 'image';
setSelection(slotId, 'slot', nextMode);
showToast(nextMode === 'image' ? '🖼️ फोटो एडिट मोड — ड्रॅग व झूम करा' : '⬜ फ्रेम मोड सुरू');
});
poster.addEventListener('wheel', (e) => {
if (!document.body.classList.contains('edit-mode')) return;
if (selectedType !== 'slot' || !selectedId || selectionTarget !== 'image') return;
const frameEl = e.target.closest('.canva-frame');
if (!frameEl || frameEl.dataset.slotId !== selectedId) return;
e.preventDefault();
const s = state.slots[selectedId];
if (!s || s.locked) return;
const delta = e.deltaY < 0 ? 0.06 : -0.06;
s.is = Math.max(0.15, Math.min(4.0, +(s.is + delta).toFixed(2)));
applySlotToDOM(selectedId);
updateSelectionGizmo();
syncInspectorInputs();
}, { passive: false });
function startCornerScale(e, corner, boxRect) {
e.stopPropagation(); e.preventDefault();
if (!selectedId) return;
pushHistory();
const cx = boxRect.left + boxRect.width / 2;
const cy = boxRect.top + boxRect.height / 2;
const startDist = Math.max(12, Math.hypot(e.clientX - cx, e.clientY - cy));
let origScale = 1;
if (selectedType === 'slot') {
const s = state.slots[selectedId];
origScale = selectionTarget === 'image' ? s.is : s.fs;
} else if (state.movables[selectedId]) {
origScale = state.movables[selectedId].ls;
}
dragOp = { kind: 'scale-corner', id: selectedId, type: selectedType, target: selectionTarget, cx, cy, startDist, origScale };
}
function startRotateDrag(e, boxRect) {
e.stopPropagation(); e.preventDefault();
if (!selectedId) return;
pushHistory();
const cx = boxRect.left + boxRect.width / 2;
const cy = boxRect.top + boxRect.height / 2;
const startAngle = Math.atan2(e.clientY - cy, e.clientX - cx) * 180 / Math.PI;
let origRot = 0;
if (selectedType === 'slot') {
const s = state.slots[selectedId];
origRot = selectionTarget === 'image' ? s.ir : s.fr;
} else if (state.movables[selectedId]) {
origRot = state.movables[selectedId].lr;
}
dragOp = { kind: 'rotate', id: selectedId, type: selectedType, target: selectionTarget, cx, cy, startAngle, origRot };
}
window.addEventListener('pointermove', (e) => {
if (!dragOp) return;
const dx = (e.clientX - dragOp.startX) / currentScale;
const dy = (e.clientY - dragOp.startY) / currentScale;
if (dragOp.kind === 'move-frame') {
const s = state.slots[dragOp.id];
s.fx = Math.round(dragOp.origX + dx);
s.fy = Math.round(dragOp.origY + dy);
applySlotToDOM(dragOp.id);
checkSnapGuides(poster.querySelector(`.canva-frame[data-slot-id="${dragOp.id}"]`));
} else if (dragOp.kind === 'pan-image') {
const s = state.slots[dragOp.id];
const rad = -(s.fr || 0) * Math.PI / 180;
const rx = (dx * Math.cos(rad) - dy * Math.sin(rad)) / (s.fs || 1);
const ry = (dx * Math.sin(rad) + dy * Math.cos(rad)) / (s.fs || 1);
s.ix = Math.round(dragOp.origX + rx);
s.iy = Math.round(dragOp.origY + ry);
applySlotToDOM(dragOp.id);
} else if (dragOp.kind === 'move-movable') {
const m = state.movables[dragOp.id];
m.lx = Math.round(dragOp.origX + dx);
m.ly = Math.round(dragOp.origY + dy);
applyMovableToDOM(dragOp.id);
checkSnapGuides(poster.querySelector(`[data-layer-id="${dragOp.id}"]`));
} else if (dragOp.kind === 'scale-corner') {
const curDist = Math.max(8, Math.hypot(e.clientX - dragOp.cx, e.clientY - dragOp.cy));
const ratio = curDist / dragOp.startDist;
const nextScale = Math.max(0.2, Math.min(4.0, +(dragOp.origScale * ratio).toFixed(2)));
if (dragOp.type === 'slot') {
const s = state.slots[dragOp.id];
if (dragOp.target === 'image') s.is = nextScale;
else s.fs = nextScale;
applySlotToDOM(dragOp.id);
} else if (state.movables[dragOp.id]) {
state.movables[dragOp.id].ls = nextScale;
applyMovableToDOM(dragOp.id);
}
} else if (dragOp.kind === 'rotate') {
const curAngle = Math.atan2(e.clientY - dragOp.cy, e.clientX - dragOp.cx) * 180 / Math.PI;
let nextRot = Math.round(dragOp.origRot + (curAngle - dragOp.startAngle));
if (e.shiftKey) nextRot = Math.round(nextRot / 15) * 15;
while (nextRot > 180) nextRot -= 360;
while (nextRot < -180) nextRot += 360;
if (dragOp.type === 'slot') {
const s = state.slots[dragOp.id];
if (dragOp.target === 'image') s.ir = nextRot;
else s.fr = nextRot;
applySlotToDOM(dragOp.id);
} else if (state.movables[dragOp.id]) {
state.movables[dragOp.id].lr = nextRot;
applyMovableToDOM(dragOp.id);
}
}
updateSelectionGizmo();
syncInspectorInputs();
});
window.addEventListener('pointerup', () => {
if (dragOp) {
dragOp = null;
snapLineX.style.display = 'none';
snapLineY.style.display = 'none';
renderInspector();
}
});
function checkSnapGuides(el) {
if (!el) return;
const pRect = poster.getBoundingClientRect();
const r = el.getBoundingClientRect();
const cx = (r.left + r.width / 2 - pRect.left) / currentScale;
const cy = (r.top + r.height / 2 - pRect.top) / currentScale;
snapLineX.style.display = Math.abs(cx - 620) < 10 ? 'block' : 'none';
snapLineY.style.display = Math.abs(cy - 877) < 10 ? 'block' : 'none';
}
function replaceSlotPhotoWithUrl(slotId, dataUrl) {
const frameEl = poster.querySelector(`.canva-frame[data-slot-id="${slotId}"]`);
const imgEl = frameEl ? frameEl.querySelector('.canva-img') : null;
if (!frameEl || !imgEl) return;
pushHistory();
imgEl.onload = () => {
fitImageNaturally(frameEl, imgEl, 'cover');
const s = state.slots[slotId];
s.ix = 0; s.iy = 0; s.is = 1; s.ir = 0; s.ifx = 1; s.ify = 1;
applySlotToDOM(slotId);
setSelection(slotId, 'slot', 'image');
showToast('🖼️ फोटो स्वतंत्र इमेज लेयरमध्ये सेट झाला! आता स्केल/पोझिशन बदला');
};
imgEl.src = dataUrl;
}
function triggerReplacePhoto(slotId) {
pendingPhotoSlotId = slotId;
slotPhotoInput.value = '';
slotPhotoInput.click();
}
slotPhotoInput.addEventListener('change', (e) => {
const file = e.target.files && e.target.files[0];
if (!file || !pendingPhotoSlotId) return;
const slotId = pendingPhotoSlotId;
const reader = new FileReader();
reader.onload = () => {
userUploads.unshift({ name: file.name, dataUrl: reader.result });
replaceSlotPhotoWithUrl(slotId, reader.result);
if (activeDrawer === 'photos') renderLeftDrawer();
};
reader.readAsDataURL(file);
});
uploadLibraryInput.addEventListener('change', (e) => {
const files = Array.from(e.target.files || []);
if (!files.length) return;
files.forEach((file, idx) => {
const reader = new FileReader();
reader.onload = () => {
userUploads.unshift({ name: file.name, dataUrl: reader.result });
if (idx === files.length - 1) {
renderLeftDrawer();
showToast(`📷 ${files.length} फोटो लायब्ररीमध्ये अपलोड झाले!`);
}
};
reader.readAsDataURL(file);
});
});
function createCustomImageSlot(dataUrl, shapeId, withFrame, initialLeft, initialTop, customLabel) {
pushHistory();
state.customCounter += 1;
const id = 'custom_slot_' + state.customCounter;
const frameDiv = document.createElement('div');
frameDiv.className = 'canva-frame custom-free-slot' + (withFrame ? '' : ' free-unframed');
frameDiv.dataset.slotId = id;
frameDiv.dataset.slotLabel = customLabel || (withFrame ? `शेप फ्रेम ${state.customCounter}` : `फ्री फोटो ${state.customCounter}`);
frameDiv.dataset.groupId = 'sec_custom';
frameDiv.dataset.slotKind = withFrame ? 'medallion' : 'free';
frameDiv.dataset.clip = withFrame ? 'true' : 'false';
frameDiv.style.left = (initialLeft ?? 500) + 'px';
frameDiv.style.top = (initialTop ?? 540) + 'px';
const clipDiv = document.createElement('div');
clipDiv.className = 'canva-clip';
const imgEl = document.createElement('img');
imgEl.className = 'canva-img';
imgEl.draggable = false;
imgEl.dataset.imgOf = id;
clipDiv.appendChild(imgEl);
frameDiv.appendChild(clipDiv);
customOverlay.appendChild(frameDiv);
state.slots[id] = {
fx: 0, fy: 0, fs: 1, fr: 0,
shape: shapeId || (withFrame ? 'circle' : 'square'),
border: withFrame ? 'default' : 'none',
z: 35 + state.customCounter,
visible: true, locked: false, clip: !!withFrame,
ix: 0, iy: 0, is: 1, ir: 0, ifx: 1, ify: 1, io: 1, ib: 100, ic: 100, isat: 100
};
imgEl.onload = () => {
fitImageNaturally(frameDiv, imgEl, withFrame ? 'cover' : 'contain');
applySlotToDOM(id);
setSelection(id, 'slot', withFrame ? 'frame' : 'frame');
showToast(withFrame ? '🔷 नवीन शेप फ्रेम + फोटो लेयर जोडला!' : '🖼️ नवीन स्वतंत्र फोटो लेयर जोडला!');
};
imgEl.src = dataUrl;
}
function addProElementToCanvas(elem) {
pushHistory();
state.customCounter += 1;
const id = 'custom_orn_' + state.customCounter;
const div = document.createElement('div');
div.className = 'movable-layer custom-ornament-layer';
div.dataset.layerId = id;
div.dataset.layerLabel = elem.name;
div.dataset.groupId = 'sec_custom';
div.style.left = Math.round(620 - elem.w / 2) + 'px';
div.style.top = Math.round(780 - elem.h / 2) + 'px';
div.style.width = elem.w + 'px';
div.style.height = elem.h + 'px';
div.innerHTML = elem.svg;
customOverlay.appendChild(div);
state.movables[id] = {
lx: 0, ly: 0, ls: 1, lr: 0,
z: 38 + state.customCounter,
visible: true, locked: false,
c1: '#FFE484', c2: '#7D0C17', opacity: 1
};
applyMovableToDOM(id);
setSelection(id, 'ornament', 'frame');
showToast(`🪷 "${elem.name}" पोस्टरवर जोडले!`);
}
function addProTextPreset(preset) {
pushHistory();
state.customCounter += 1;
const id = 'custom_txt_' + state.customCounter;
const div = document.createElement('div');
div.className = 'movable-layer custom-text-layer';
div.dataset.layerId = id;
div.dataset.layerLabel = preset.name;
div.dataset.groupId = 'sec_custom';
div.dataset.editable = '1';
div.contentEditable = 'true';
div.spellcheck = false;
div.style.left = '410px';
div.style.top = '740px';
div.style.fontFamily = preset.font;
div.style.fontSize = preset.size + 'px';
div.style.color = preset.color;
if (preset.bg && preset.bg !== 'transparent') {
div.style.background = preset.bg;
div.style.borderRadius = '999px';
div.style.border = '2px solid #FFE484';
div.style.padding = '6px 26px';
}
div.textContent = preset.text;
customOverlay.appendChild(div);
state.movables[id] = {
lx: 0, ly: 0, ls: 1, lr: 0,
z: 42 + state.customCounter,
visible: true, locked: false, opacity: 1
};
applyMovableToDOM(id);
setSelection(id, 'custom-text', 'frame');
showToast(`🔤 "${preset.name}" मजकूर जोडला!`);
}
function detachImageToFreeLayer(slotId) {
const frameEl = poster.querySelector(`.canva-frame[data-slot-id="${slotId}"]`);
const imgEl = frameEl ? frameEl.querySelector('.canva-img') : null;
if (!frameEl || !imgEl) return;
const pRect = poster.getBoundingClientRect();
const fRect = frameEl.getBoundingClientRect();
const left = Math.round((fRect.left - pRect.left) / currentScale) + 28;
const top = Math.round((fRect.top - pRect.top) / currentScale) + 28;
createCustomImageSlot(imgEl.src, 'square', false, left, top, `${frameEl.dataset.slotLabel} (वेगळा फोटो)`);
}
bgPhotoInput.addEventListener('change', (e) => {
const file = e.target.files && e.target.files[0];
if (!file) return;
const reader = new FileReader();
reader.onload = () => {
const bgImg = document.getElementById('posterBgImg');
if (bgImg) bgImg.src = reader.result;
showToast('🎨 पार्श्वभूमी (Background) बदलली!');
};
reader.readAsDataURL(file);
});
const DRAWER_TITLES = {
layers: '🗂️ सर्व लेयर्स (Layers)',
frames: '🔷 शेप फ्रेम्स (१६ Canva फ्रेम्स)',
elements: '🪷 सप्ताह घटक (१६ SVG स्टिकर्स)',
photos: '🖼️ फोटो लायब्ररी व अपलोड',
text: '🔤 मराठी मजकूर व ५ फॉन्ट्स',
themes: '🎨 थीम्स व पार्श्वभूमी'
};
function openDrawer(name) {
activeDrawer = name;
workspaceGrid.classList.remove('drawer-closed');
leftDrawerTitle.textContent = DRAWER_TITLES[name] || 'स्टुडिओ';
document.querySelectorAll('.rail-btn').forEach(b => b.classList.toggle('active', b.dataset.drawer === name));
renderLeftDrawer();
setTimeout(applyZoom, 40);
}
document.querySelectorAll('.rail-btn').forEach(btn => {
btn.addEventListener('click', () => {
const d = btn.dataset.drawer;
if (activeDrawer === d && !workspaceGrid.classList.contains('drawer-closed')) {
workspaceGrid.classList.add('drawer-closed');
setTimeout(applyZoom, 40);
} else {
openDrawer(d);
}
});
});
document.getElementById('btnCloseLeft').addEventListener('click', () => {
leftPanel.classList.remove('mobile-open');
if (window.innerWidth >= 1024) { workspaceGrid.classList.add('drawer-closed'); setTimeout(applyZoom, 40); }
});
document.getElementById('btnCloseRight').addEventListener('click', () => rightPanel.classList.remove('mobile-open'));
document.querySelectorAll('[data-m-drawer]').forEach(btn => {
btn.addEventListener('click', () => {
rightPanel.classList.remove('mobile-open');
openDrawer(btn.dataset.mDrawer);
leftPanel.classList.add('mobile-open');
});
});
document.getElementById('mBtnInspector').addEventListener('click', () => {
leftPanel.classList.remove('mobile-open');
rightPanel.classList.toggle('mobile-open');
});
function renderLeftDrawer() {
leftDrawerBody.innerHTML = '';
if (activeDrawer === 'layers') {
renderLayersDrawer();
} else if (activeDrawer === 'frames') {
const note = document.createElement('div');
note.style.cssText = 'font-size:12px;color:var(--ui-muted);line-height:1.4;';
note.innerHTML = 'कोणत्याही फ्रेमवर क्लिक करा — पोस्टरवर <b>फ्रेम + स्वतंत्र फोटो लेयर</b> जोडला जाईल. नंतर आतला फोटो बदलून झूम/पोझिशन करता येते.';
leftDrawerBody.appendChild(note);
const grid = document.createElement('div');
grid.className = 'lib-grid-2';
const defaultSampleSrc = document.getElementById('asset_img_vitthal_center')?.src || document.getElementById('asset_img_deity_1')?.src || '';
PRO_FRAMES.forEach(fr => {
const card = document.createElement('button');
card.type = 'button';
card.className = 'lib-card';
card.innerHTML = `<div class="shape-preview" style="${fr.css}"></div><div class="lib-lbl">${fr.name}</div>`;
card.addEventListener('click', () => {
if (selectedType === 'slot' && selectedId && selectionTarget === 'frame') {
pushHistory();
state.slots[selectedId].shape = fr.id;
state.slots[selectedId].clip = true;
applySlotToDOM(selectedId);
updateSelectionGizmo();
renderInspector();
showToast(`🔷 निवडलेल्या फ्रेमचा आकार "${fr.name}" केला!`);
} else {
createCustomImageSlot(defaultSampleSrc, fr.id, true, 500, 560, fr.name);
}
});
grid.appendChild(card);
});
leftDrawerBody.appendChild(grid);
} else if (activeDrawer === 'elements') {
const note = document.createElement('div');
note.style.cssText = 'font-size:12px;color:var(--ui-muted);';
note.textContent = 'क्लिक करून पोस्टरवर जोडा — रंग, आकार व रोटेशन उजव्या पॅनेलमधून बदलता येते.';
leftDrawerBody.appendChild(note);
const grid = document.createElement('div');
grid.className = 'lib-grid-2';
PRO_ELEMENTS.forEach(el => {
const card = document.createElement('button');
card.type = 'button';
card.className = 'lib-card';
card.style.setProperty('--c1', '#FFE484');
card.style.setProperty('--c2', '#7D0C17');
card.innerHTML = `<div class="orn-preview">${el.svg}</div><div class="lib-lbl">${el.name}</div>`;
card.addEventListener('click', () => addProElementToCanvas(el));
grid.appendChild(card);
});
leftDrawerBody.appendChild(grid);
} else if (activeDrawer === 'photos') {
const upBtn = document.createElement('button');
upBtn.type = 'button';
upBtn.className = 'insp-btn image-primary';
upBtn.textContent = '📤 डिव्हाइसवरून फोटो अपलोड करा (Multi)';
upBtn.addEventListener('click', () => { uploadLibraryInput.value = ''; uploadLibraryInput.click(); });
leftDrawerBody.appendChild(upBtn);
if (userUploads.length) {
const h1 = document.createElement('div');
h1.style.cssText = 'font-size:12px;font-weight:800;color:var(--gold-bright);margin-top:4px;';
h1.textContent = `तुमचे अपलोड केलेले फोटो (${userUploads.length})`;
leftDrawerBody.appendChild(h1);
const uGrid = document.createElement('div');
uGrid.className = 'lib-grid-2';
userUploads.forEach(u => {
const c = document.createElement('button');
c.type = 'button'; c.className = 'lib-card';
c.innerHTML = `<img class="photo-asset-thumb" src="${u.dataUrl}" alt=""><div class="lib-lbl">${u.name.slice(0,16)}</div>`;
c.addEventListener('click', () => {
if (selectedType === 'slot' && selectedId) replaceSlotPhotoWithUrl(selectedId, u.dataUrl);
else createCustomImageSlot(u.dataUrl, 'square', false, 490, 520, u.name.slice(0,18));
});
uGrid.appendChild(c);
});
leftDrawerBody.appendChild(uGrid);
}
const h2 = document.createElement('div');
h2.style.cssText = 'font-size:12px;font-weight:800;color:var(--gold-bright);margin-top:6px;';
h2.textContent = 'सप्ताह बिल्ट-इन फोटो लायब्ररी (२५)';
leftDrawerBody.appendChild(h2);
const hint = document.createElement('div');
hint.style.cssText = 'font-size:11px;color:var(--ui-muted);';
hint.textContent = 'फ्रेम निवडलेली असल्यास त्यात फोटो बसेल; नाहीतर नवीन स्वतंत्र लेयर जोडला जाईल.';
leftDrawerBody.appendChild(hint);
const bGrid = document.createElement('div');
bGrid.className = 'lib-grid-2';
BUILTIN_ASSETS.forEach(a => {
const srcEl = document.getElementById(a.imgId);
if (!srcEl) return;
const c = document.createElement('button');
c.type = 'button'; c.className = 'lib-card';
c.innerHTML = `<img class="photo-asset-thumb" src="${srcEl.src}" alt=""><div class="lib-lbl">${a.label.slice(0,18)}</div>`;
c.addEventListener('click', () => {
if (selectedType === 'slot' && selectedId) replaceSlotPhotoWithUrl(selectedId, srcEl.src);
else createCustomImageSlot(srcEl.src, 'square', false, 490, 520, a.label);
});
bGrid.appendChild(c);
});
leftDrawerBody.appendChild(bGrid);
} else if (activeDrawer === 'text') {
const note = document.createElement('div');
note.style.cssText = 'font-size:12px;color:var(--ui-muted);';
note.textContent = '५ प्रमाणित मराठी फॉन्ट्स (Yatra One, Rozha One, Tillana, Khand, Mukta):';
leftDrawerBody.appendChild(note);
PRO_TEXT_PRESETS.forEach(p => {
const btn = document.createElement('button');
btn.type = 'button';
btn.className = 'lib-card';
btn.style.cssText = 'padding:11px 10px;align-items:flex-start;text-align:left;';
btn.innerHTML = `<div style="font-family:${p.font};font-size:20px;color:${p.color === '#52060E' ? '#FFE484' : p.color};">${p.text}</div><div class="lib-lbl" style="opacity:0.75;">+ ${p.name} जोडा</div>`;
btn.addEventListener('click', () => addProTextPreset(p));
leftDrawerBody.appendChild(btn);
});
} else if (activeDrawer === 'themes') {
const tTitle = document.createElement('div');
tTitle.style.cssText = 'font-size:12.5px;font-weight:800;color:var(--gold-bright);';
tTitle.textContent = '६ शाही सप्ताह कलर थीम्स';
leftDrawerBody.appendChild(tTitle);
const tGrid = document.createElement('div');
tGrid.className = 'lib-grid-2';
PRO_THEMES.forEach(th => {
const c = document.createElement('button');
c.type = 'button';
c.className = 'lib-card';
if (state.theme === th.id) c.style.borderColor = '#FFE484';
c.innerHTML = `<div class="theme-swatch" style="background:${th.grad};"></div><div class="lib-lbl">${th.name}</div>`;
c.addEventListener('click', () => {
pushHistory();
state.theme = th.id;
applyThemeAndBgToDOM();
renderLeftDrawer();
showToast(`🎨 "${th.name}" थीम लागू केली!`);
});
tGrid.appendChild(c);
});
leftDrawerBody.appendChild(tGrid);
const bgBtn = document.createElement('button');
bgBtn.type = 'button';
bgBtn.className = 'insp-btn image-primary';
bgBtn.style.marginTop = '8px';
bgBtn.textContent = '📷 नवीन बॅकग्राउंड फोटो अपलोड करा';
bgBtn.addEventListener('click', () => bgPhotoInput.click());
leftDrawerBody.appendChild(bgBtn);
}
}
const groupDefs = [
{ id: 'sec_custom', title: '✨ नवीन फ्री लेयर्स (Custom)' },
{ id: 'sec_hero', title: '👑 मुख्य शीर्षक व पॉप-आउट' },
{ id: 'sec_main', title: '🕉️ कीर्तनकार (८) व विठ्ठल-रुक्मिणी' },
{ id: 'sec_deities', title: '🙏 देवता व संत पट्टी (१२)' },
{ id: 'sec_schedule', title: '📅 प्रारंभ, दैनंदिन व सांगता' },
{ id: 'sec_invite', title: '📜 आमंत्रण व वादक मंडळी' },
{ id: 'sec_credits', title: '🎵 सहकारी, साऊंड व कलाकार' },
{ id: 'sec_footer', title: '🏮 महाप्रसाद, विनीत व स्थळ' }
];
function renderLayersDrawer() {
const tabs = document.createElement('div');
tabs.className = 'panel-tabs';
tabs.innerHTML = `
<button class="p-tab ${layerFilter==='all'?'active':''}" data-f="all" type="button">सर्व</button>
<button class="p-tab ${layerFilter==='photos'?'active':''}" data-f="photos" type="button">फक्त फोटो</button>
<button class="p-tab ${layerFilter==='custom'?'active':''}" data-f="custom" type="button">नवीन</button>
`;
tabs.querySelectorAll('.p-tab').forEach(t => t.addEventListener('click', () => { layerFilter = t.dataset.f; renderLeftDrawer(); }));
leftDrawerBody.appendChild(tabs);
if (layerFilter === 'all') {
const bgCard = document.createElement('div');
bgCard.className = 'layer-pair';
bgCard.innerHTML = `
<div class="layer-row ${selectedType === 'bg' ? 'active-frame' : ''}" id="layerRowBg">
<span class="layer-icon">🎨</span>
<span class="layer-name">पार्श्वभूमी व सोनेरी बॉर्डर</span>
<div class="layer-mini-btns">
<button type="button" class="mini-icon-btn ${state.bg.visible ? '' : 'is-off'}" data-bg-vis="1">👁️</button>
</div>
</div>
`;
bgCard.querySelector('#layerRowBg').addEventListener('click', (e) => {
if (e.target.closest('[data-bg-vis]')) {
pushHistory(); state.bg.visible = !state.bg.visible; applyThemeAndBgToDOM(); renderLeftDrawer(); return;
}
setSelection('poster_bg', 'bg', 'frame');
});
leftDrawerBody.appendChild(bgCard);
}
groupDefs.forEach(g => {
if (layerFilter === 'custom' && g.id !== 'sec_custom') return;
const slots = Array.from(poster.querySelectorAll(`.canva-frame[data-group-id="${g.id}"]`));
const movs = layerFilter === 'photos' ? [] : Array.from(poster.querySelectorAll(`.movable-layer[data-group-id="${g.id}"]`));
if (slots.length === 0 && movs.length === 0) return;
const grpEl = document.createElement('div');
grpEl.className = 'layer-group';
const head = document.createElement('div');
head.className = 'group-head';
head.innerHTML = `<span>${g.title}</span><span style="opacity:0.7;">${slots.length + movs.length} ▾</span>`;
head.addEventListener('click', () => grpEl.classList.toggle('collapsed'));
grpEl.appendChild(head);
const body = document.createElement('div');
body.className = 'group-body';
slots.forEach(frameEl => {
const slotId = frameEl.dataset.slotId;
const label = frameEl.dataset.slotLabel || slotId;
const s = state.slots[slotId];
const imgEl = frameEl.querySelector('.canva-img');
const isFrameSel = selectedType === 'slot' && selectedId === slotId && selectionTarget === 'frame';
const isImgSel = selectedType === 'slot' && selectedId === slotId && selectionTarget === 'image';
const pair = document.createElement('div');
pair.className = 'layer-pair' + ((isFrameSel || isImgSel) ? ' has-active' : '');
pair.innerHTML = `
<div class="layer-row ${isFrameSel ? 'active-frame' : ''}" data-pf="${slotId}">
<span class="layer-icon">⬜</span>
<span class="layer-name" title="${label}">फ्रेम: ${label}</span>
<div class="layer-mini-btns">
<button type="button" class="mini-icon-btn ${s.visible ? '' : 'is-off'}" data-v="${slotId}">👁️</button>
<button type="button" class="mini-icon-btn ${s.locked ? '' : 'is-off'}" data-l="${slotId}">🔒</button>
</div>
</div>
<div class="layer-row sub-img-row ${isImgSel ? 'active-image' : ''}" data-pi="${slotId}">
<img class="layer-thumb" src="${imgEl ? imgEl.src : ''}" alt="">
<span class="layer-name">↳ 🖼️ फोटो (${Math.round(s.is * 100)}%)</span>
<div class="layer-mini-btns">
<button type="button" class="mini-icon-btn" data-rep="${slotId}" title="फोटो बदला">📷</button>
</div>
</div>
`;
pair.querySelector(`[data-pf="${slotId}"]`).addEventListener('click', (e) => {
if (e.target.closest('[data-v]')) { pushHistory(); s.visible = !s.visible; applySlotToDOM(slotId); renderLeftDrawer(); updateSelectionGizmo(); return; }
if (e.target.closest('[data-l]')) { pushHistory(); s.locked = !s.locked; applySlotToDOM(slotId); renderLeftDrawer(); updateSelectionGizmo(); return; }
setSelection(slotId, 'slot', 'frame');
});
pair.querySelector(`[data-pi="${slotId}"]`).addEventListener('click', (e) => {
if (e.target.closest('[data-rep]')) { triggerReplacePhoto(slotId); return; }
setSelection(slotId, 'slot', 'image');
});
body.appendChild(pair);
});
movs.forEach(el => {
const lid = el.dataset.layerId;
const label = el.dataset.layerLabel || lid;
const m = state.movables[lid];
const isSel = (selectedType === 'movable' || selectedType === 'custom-text' || selectedType === 'ornament') && selectedId === lid;
const icon = el.classList.contains('custom-ornament-layer') ? '🪷' : (el.classList.contains('custom-text-layer') ? '🔤' : '📦');
const rowWrap = document.createElement('div');
rowWrap.className = 'layer-pair';
rowWrap.innerHTML = `
<div class="layer-row ${isSel ? 'active-frame' : ''}" data-pm="${lid}">
<span class="layer-icon">${icon}</span>
<span class="layer-name" title="${label}">${label}</span>
<div class="layer-mini-btns">
<button type="button" class="mini-icon-btn ${m.visible ? '' : 'is-off'}" data-mv="${lid}">👁️</button>
<button type="button" class="mini-icon-btn ${m.locked ? '' : 'is-off'}" data-ml="${lid}">🔒</button>
</div>
</div>
`;
rowWrap.querySelector(`[data-pm="${lid}"]`).addEventListener('click', (e) => {
if (e.target.closest('[data-mv]')) { pushHistory(); m.visible = !m.visible; applyMovableToDOM(lid); renderLeftDrawer(); updateSelectionGizmo(); return; }
if (e.target.closest('[data-ml]')) { pushHistory(); m.locked = !m.locked; applyMovableToDOM(lid); renderLeftDrawer(); updateSelectionGizmo(); return; }
const t = el.classList.contains('custom-ornament-layer') ? 'ornament' : (el.classList.contains('custom-text-layer') ? 'custom-text' : 'movable');
setSelection(lid, t, 'frame');
});
body.appendChild(rowWrap);
});
grpEl.appendChild(body);
leftDrawerBody.appendChild(grpEl);
});
}
function renderInspector() {
inspectorBody.innerHTML = '';
if (!selectedId) {
inspHeaderTitle.textContent = '🎛️ पोस्टर सेटिंग्स';
const svgTexts = poster.querySelectorAll('.hero-svg-3d text');
const curTitle = svgTexts[0] ? svgTexts[0].textContent : 'अखंड हरिनाम सप्ताह';
inspectorBody.innerHTML = `
<div class="insp-card">
<div class="insp-card-title">✨ ३डी मुख्य शीर्षक</div>
<input type="text" class="insp-input" id="inspHero3DTitle" value="${curTitle.replace(/"/g, '&quot;')}">
</div>
<div class="insp-card">
<div class="insp-card-title">💡 Canva-स्टाईल नियंत्रण</div>
<div style="font-size:12.5px;color:var(--ui-text);line-height:1.55;">
• <b>१ क्लिक</b> = <b>फ्रेम</b> निवडा (हलवा, स्केल, १६ शेप्स, बॉर्डर).<br>
• <b>२ क्लिक</b> = <b>फोटो</b> निवडा (पॅन, झूम, रोटेट, फ्लिप, फिल्टर, पॉप-आउट).<br>
• <b>डाव्या रेलमधून</b> फ्रेम्स, १६ SVG घटक, २५+ फोटो व मराठी मजकूर जोडा.<br>
• कोणत्याही मजकुरावर क्लिक करून थेट संपादन व फॉन्ट बदला.
</div>
</div>
`;
document.getElementById('inspHero3DTitle').addEventListener('input', (e) => {
const v = e.target.value || 'अखंड हरिनाम सप्ताह';
svgTexts.forEach(t => { t.textContent = v; });
});
return;
}
if (selectedType === 'inline-text' && selectedInlineEl) {
inspHeaderTitle.textContent = '🔤 मजकूर स्टाइल (Text)';
const cs = getComputedStyle(selectedInlineEl);
const curSize = parseInt(cs.fontSize, 10) || 18;
inspectorBody.innerHTML = `
<div class="insp-card">
<div class="insp-card-title">निवडलेला मराठी मजकूर</div>
<select class="insp-select" id="selInlineFont">
<option value="'Mukta', sans-serif" ${cs.fontFamily.includes('Mukta')?'selected':''}>Mukta (स्पष्ट)</option>
<option value="'Rozha One', serif" ${cs.fontFamily.includes('Rozha')?'selected':''}>Rozha One (भव्य शीर्षक)</option>
<option value="'Yatra One', serif" ${cs.fontFamily.includes('Yatra')?'selected':''}>Yatra One (उत्सव ३डी)</option>
<option value="'Tillana', cursive" ${cs.fontFamily.includes('Tillana')?'selected':''}>Tillana (सुलेखन)</option>
<option value="'Khand', sans-serif" ${cs.fontFamily.includes('Khand')?'selected':''}>Khand (तारीख/वेळ)</option>
</select>
<div class="insp-row">
<div class="insp-label-line"><span>फॉन्ट आकार</span><b id="valInlSz">${curSize}px</b></div>
<input type="range" class="insp-range" id="rngInlSz" min="9" max="72" value="${curSize}">
</div>
<div class="btn-grid-4">
<button type="button" class="insp-btn" data-ic="#FFE484" style="color:#FFE484;">सोनेरी</button>
<button type="button" class="insp-btn" data-ic="#FFFFFF" style="color:#FFFFFF;">पांढरा</button>
<button type="button" class="insp-btn" data-ic="#52060E" style="background:#FFF3D4;color:#52060E;">मरून</button>
<button type="button" class="insp-btn" data-ic="#123458" style="background:#FFF3D4;color:#123458;">निळा</button>
</div>
</div>
`;
document.getElementById('selInlineFont').addEventListener('change', e => { selectedInlineEl.style.fontFamily = e.target.value; });
document.getElementById('rngInlSz').addEventListener('input', e => {
selectedInlineEl.style.fontSize = e.target.value + 'px';
document.getElementById('valInlSz').textContent = e.target.value + 'px';
});
inspectorBody.querySelectorAll('[data-ic]').forEach(b => b.addEventListener('click', () => { selectedInlineEl.style.color = b.dataset.ic; }));
return;
}
if (selectedType === 'bg') {
inspHeaderTitle.textContent = '🎨 पार्श्वभूमी (Background)';
inspectorBody.innerHTML = `
<div class="insp-card">
<div class="insp-card-title">पार्श्वभूमी व ग्रेडिंग</div>
<button type="button" class="insp-btn image-primary" id="btnReplaceBg">📷 नवीन बॅकग्राउंड फोटो</button>
<div class="insp-row">
<div class="insp-label-line"><span>रंग ग्रेडिंग (Veil)</span><b id="valVeil">${Math.round(state.bg.veilOpacity * 100)}%</b></div>
<input type="range" class="insp-range" id="rngVeil" min="0" max="100" value="${Math.round(state.bg.veilOpacity * 100)}">
</div>
<div class="toggle-pill ${state.bg.hairline ? 'is-on' : ''}" id="togHairline">
<span>सोनेरी बॉर्डर (Gold Hairline)</span>
<div class="toggle-switch"></div>
</div>
</div>
`;
document.getElementById('btnReplaceBg').addEventListener('click', () => bgPhotoInput.click());
document.getElementById('rngVeil').addEventListener('input', (e) => {
state.bg.veilOpacity = e.target.value / 100;
document.getElementById('valVeil').textContent = e.target.value + '%';
applyThemeAndBgToDOM();
});
document.getElementById('togHairline').addEventListener('click', () => {
pushHistory(); state.bg.hairline = !state.bg.hairline; applyThemeAndBgToDOM(); renderInspector();
});
return;
}
if (selectedType === 'slot') {
const frameEl = poster.querySelector(`.canva-frame[data-slot-id="${selectedId}"]`);
const s = state.slots[selectedId];
if (!frameEl || !s) return;
const isImg = selectionTarget === 'image';
const isCustom = selectedId.startsWith('custom_slot_');
inspHeaderTitle.textContent = isImg ? '🖼️ फोटो लेयर (Image)' : '⬜ फ्रेम लेयर (Frame)';
const switcherHtml = `
<div class="insp-card">
<div class="insp-card-title"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${frameEl.dataset.slotLabel}</span></div>
<div class="btn-grid-2">
<button type="button" class="insp-btn ${!isImg ? 'frame-primary' : ''}" id="inspPickFrame">⬜ फ्रेम निवडा</button>
<button type="button" class="insp-btn ${isImg ? 'image-primary' : ''}" id="inspPickImage">🖼️ फोटो निवडा</button>
</div>
</div>
`;
if (isImg) {
inspectorBody.innerHTML = switcherHtml + `
<div class="insp-card">
<div class="insp-card-title">🖼️ स्वतंत्र फोटो नियंत्रण</div>
<button type="button" class="insp-btn image-primary" id="btnInspReplacePhoto">📷 नवीन फोटो इम्पोर्ट / बदला</button>
<div class="insp-row"><div class="insp-label-line"><span>झूम / स्केल</span><b id="valIS">${Math.round(s.is * 100)}%</b></div><input type="range" class="insp-range image-accent" id="rngIS" min="20" max="350" value="${Math.round(s.is * 100)}"></div>
<div class="insp-row"><div class="insp-label-line"><span>पोझिशन X</span><b id="valIX">${s.ix}px</b></div><input type="range" class="insp-range image-accent" id="rngIX" min="-280" max="280" value="${s.ix}"></div>
<div class="insp-row"><div class="insp-label-line"><span>पोझिशन Y</span><b id="valIY">${s.iy}px</b></div><input type="range" class="insp-range image-accent" id="rngIY" min="-280" max="280" value="${s.iy}"></div>
<div class="insp-row"><div class="insp-label-line"><span>फिरवा (Rotate)</span><b id="valIR">${s.ir}°</b></div><input type="range" class="insp-range image-accent" id="rngIR" min="-180" max="180" value="${s.ir}"></div>
<div class="btn-grid-2">
<button type="button" class="insp-btn" id="btnFlipH">⇄ आडवा फ्लिप</button>
<button type="button" class="insp-btn" id="btnFlipV">⇅ उभा फ्लिप</button>
</div>
<div class="btn-grid-3">
<button type="button" class="insp-btn" id="btnFitCover">कव्हर (Fill)</button>
<button type="button" class="insp-btn" id="btnFitContain">पूर्ण (Fit)</button>
<button type="button" class="insp-btn" id="btnResetImg">↺ रीसेट</button>
</div>
</div>
<div class="insp-card">
<div class="insp-card-title">✨ फोटो कलर व फिल्टर</div>
<div class="insp-row"><div class="insp-label-line"><span>प्रकाश (Brightness)</span><b id="valIB">${s.ib ?? 100}%</b></div><input type="range" class="insp-range image-accent" id="rngIB" min="50" max="160" value="${s.ib ?? 100}"></div>
<div class="insp-row"><div class="insp-label-line"><span>कॉन्ट्रास्ट (Contrast)</span><b id="valIC">${s.ic ?? 100}%</b></div><input type="range" class="insp-range image-accent" id="rngIC" min="50" max="160" value="${s.ic ?? 100}"></div>
<div class="insp-row"><div class="insp-label-line"><span>रंग तीव्रता (Saturation)</span><b id="valISat">${s.isat ?? 100}%</b></div><input type="range" class="insp-range image-accent" id="rngISat" min="0" max="180" value="${s.isat ?? 100}"></div>
<div class="insp-row"><div class="insp-label-line"><span>अपारदर्शकता (Opacity)</span><b id="valIO">${Math.round(s.io * 100)}%</b></div><input type="range" class="insp-range image-accent" id="rngIO" min="10" max="100" value="${Math.round(s.io * 100)}"></div>
</div>
<div class="insp-card">
<div class="insp-card-title">✂️ क्लिपिंग व वेगळा लेयर</div>
<div class="toggle-pill ${s.clip ? 'is-on' : ''}" id="togClip">
<span>फ्रेममध्ये क्लिप ठेवा (Mask)</span>
<div class="toggle-switch"></div>
</div>
<button type="button" class="insp-btn" id="btnDetachImg">↗️ फोटो फ्रेममधून वेगळा करा (Free)</button>
</div>
`;
document.getElementById('btnInspReplacePhoto').addEventListener('click', () => triggerReplacePhoto(selectedId));
bindSlotRange('rngIS', 'valIS', v => { s.is = v / 100; return v + '%'; });
bindSlotRange('rngIX', 'valIX', v => { s.ix = +v; return v + 'px'; });
bindSlotRange('rngIY', 'valIY', v => { s.iy = +v; return v + 'px'; });
bindSlotRange('rngIR', 'valIR', v => { s.ir = +v; return v + '°'; });
bindSlotRange('rngIB', 'valIB', v => { s.ib = +v; return v + '%'; });
bindSlotRange('rngIC', 'valIC', v => { s.ic = +v; return v + '%'; });
bindSlotRange('rngISat', 'valISat', v => { s.isat = +v; return v + '%'; });
bindSlotRange('rngIO', 'valIO', v => { s.io = v / 100; return v + '%'; });
document.getElementById('btnFlipH').addEventListener('click', () => { pushHistory(); s.ifx *= -1; applySlotToDOM(selectedId); updateSelectionGizmo(); });
document.getElementById('btnFlipV').addEventListener('click', () => { pushHistory(); s.ify *= -1; applySlotToDOM(selectedId); updateSelectionGizmo(); });
document.getElementById('btnFitCover').addEventListener('click', () => {
pushHistory(); fitImageNaturally(frameEl, frameEl.querySelector('.canva-img'), 'cover');
s.ix = 0; s.iy = 0; s.is = 1; applySlotToDOM(selectedId); updateSelectionGizmo(); renderInspector();
});
document.getElementById('btnFitContain').addEventListener('click', () => {
pushHistory(); fitImageNaturally(frameEl, frameEl.querySelector('.canva-img'), 'contain');
s.ix = 0; s.iy = 0; s.is = 1; applySlotToDOM(selectedId); updateSelectionGizmo(); renderInspector();
});
document.getElementById('btnResetImg').addEventListener('click', () => {
pushHistory(); Object.assign(s, { ix: 0, iy: 0, is: 1, ir: 0, ifx: 1, ify: 1, io: 1, ib: 100, ic: 100, isat: 100 });
applySlotToDOM(selectedId); updateSelectionGizmo(); renderInspector();
});
document.getElementById('togClip').addEventListener('click', () => {
pushHistory(); s.clip = !s.clip; applySlotToDOM(selectedId); updateSelectionGizmo(); renderInspector();
});
document.getElementById('btnDetachImg').addEventListener('click', () => detachImageToFreeLayer(selectedId));
} else {
inspectorBody.innerHTML = switcherHtml + `
<div class="insp-card">
<div class="insp-card-title">⬜ फ्रेम पोझिशन व आकार</div>
<div class="insp-row"><div class="insp-label-line"><span>फ्रेम स्केल</span><b id="valFS">${Math.round(s.fs * 100)}%</b></div><input type="range" class="insp-range frame-accent" id="rngFS" min="35" max="260" value="${Math.round(s.fs * 100)}"></div>
<div class="insp-row"><div class="insp-label-line"><span>फ्रेम X</span><b id="valFX">${s.fx}px</b></div><input type="range" class="insp-range frame-accent" id="rngFX" min="-450" max="450" value="${s.fx}"></div>
<div class="insp-row"><div class="insp-label-line"><span>फ्रेम Y</span><b id="valFY">${s.fy}px</b></div><input type="range" class="insp-range frame-accent" id="rngFY" min="-450" max="450" value="${s.fy}"></div>
<div class="insp-row"><div class="insp-label-line"><span>फ्रेम रोटेट</span><b id="valFR">${s.fr}°</b></div><input type="range" class="insp-range frame-accent" id="rngFR" min="-180" max="180" value="${s.fr}"></div>
</div>
<div class="insp-card">
<div class="insp-card-title">🔷 शेप व बॉर्डर स्टाइल</div>
<div class="btn-grid-3">
<button type="button" class="insp-btn ${s.shape==='circle'?'active':''}" data-sh="circle">⭕ गोल</button>
<button type="button" class="insp-btn ${s.shape==='arch'?'active':''}" data-sh="arch">⛩️ कमान</button>
<button type="button" class="insp-btn ${s.shape==='scallop'?'active':''}" data-sh="scallop">🏵️ मोहोर</button>
<button type="button" class="insp-btn ${s.shape==='lotus'?'active':''}" data-sh="lotus">🪷 कमळ</button>
<button type="button" class="insp-btn ${s.shape==='shield'?'active':''}" data-sh="shield">🛡️ ढाल</button>
<button type="button" class="insp-btn ${!s.clip?'active':''}" id="btnFramePopout">✨ पॉप-आउट</button>
</div>
<button type="button" class="insp-btn" id="btnMoreShapes">🔷 सर्व १६ फ्रेम शेप्स पहा →</button>
<div class="btn-grid-2">
<button type="button" class="insp-btn ${s.border==='default'?'active':''}" data-bd="default">मूळ रिंग</button>
<button type="button" class="insp-btn ${s.border==='double-gold'?'active':''}" data-bd="double-gold">डबल गोल्ड</button>
<button type="button" class="insp-btn ${s.border==='saffron-glow'?'active':''}" data-bd="saffron-glow">भगवा ग्लो</button>
<button type="button" class="insp-btn ${s.border==='none'?'active':''}" data-bd="none">बॉर्डर नाही</button>
</div>
</div>
<div class="insp-card">
<div class="insp-card-title">📚 लेयर क्रम (Z: ${s.z})</div>
<div class="btn-grid-4">
<button type="button" class="insp-btn" id="btnZTop">⏫ पुढे</button>
<button type="button" class="insp-btn" id="btnZUp">⬆️ वर</button>
<button type="button" class="insp-btn" id="btnZDown">⬇️ खाली</button>
<button type="button" class="insp-btn" id="btnZBot">⏬ मागे</button>
</div>
<div class="btn-grid-2">
<button type="button" class="insp-btn" id="btnResetFrame">↺ रीसेट</button>
${isCustom ? '<button type="button" class="insp-btn danger" id="btnDeleteCustom">🗑️ डिलीट</button>' : '<button type="button" class="insp-btn image-primary" id="btnQuickReplace">📷 फोटो बदला</button>'}
</div>
</div>
`;
bindSlotRange('rngFS', 'valFS', v => { s.fs = v / 100; return v + '%'; });
bindSlotRange('rngFX', 'valFX', v => { s.fx = +v; return v + 'px'; });
bindSlotRange('rngFY', 'valFY', v => { s.fy = +v; return v + 'px'; });
bindSlotRange('rngFR', 'valFR', v => { s.fr = +v; return v + '°'; });
inspectorBody.querySelectorAll('[data-sh]').forEach(b => b.addEventListener('click', () => {
pushHistory(); s.shape = b.dataset.sh; s.clip = true; applySlotToDOM(selectedId); updateSelectionGizmo(); renderInspector();
}));
document.getElementById('btnMoreShapes').addEventListener('click', () => openDrawer('frames'));
document.getElementById('btnFramePopout').addEventListener('click', () => {
pushHistory(); s.clip = false; applySlotToDOM(selectedId); updateSelectionGizmo(); renderInspector();
});
inspectorBody.querySelectorAll('[data-bd]').forEach(b => b.addEventListener('click', () => {
pushHistory(); s.border = b.dataset.bd; applySlotToDOM(selectedId); updateSelectionGizmo(); renderInspector();
}));
document.getElementById('btnZTop').addEventListener('click', () => { pushHistory(); s.z = 48; applySlotToDOM(selectedId); renderInspector(); });
document.getElementById('btnZUp').addEventListener('click', () => { pushHistory(); s.z += 1; applySlotToDOM(selectedId); renderInspector(); });
document.getElementById('btnZDown').addEventListener('click', () => { pushHistory(); s.z = Math.max(1, s.z - 1); applySlotToDOM(selectedId); renderInspector(); });
document.getElementById('btnZBot').addEventListener('click', () => { pushHistory(); s.z = 2; applySlotToDOM(selectedId); renderInspector(); });
document.getElementById('btnResetFrame').addEventListener('click', () => {
pushHistory(); s.fx = 0; s.fy = 0; s.fs = 1; s.fr = 0; applySlotToDOM(selectedId); updateSelectionGizmo(); renderInspector();
});
const qr = document.getElementById('btnQuickReplace');
if (qr) qr.addEventListener('click', () => triggerReplacePhoto(selectedId));
const del = document.getElementById('btnDeleteCustom');
if (del) del.addEventListener('click', () => {
pushHistory(); frameEl.remove(); delete state.slots[selectedId];
selectedId = null; selectedType = null; renderLeftDrawer(); renderInspector(); updateSelectionGizmo();
});
}
document.getElementById('inspPickFrame').addEventListener('click', () => setSelection(selectedId, 'slot', 'frame'));
document.getElementById('inspPickImage').addEventListener('click', () => setSelection(selectedId, 'slot', 'image'));
return;
}
const el = poster.querySelector(`[data-layer-id="${selectedId}"]`);
const m = state.movables[selectedId];
if (!el || !m) return;
const isCustomText = selectedType === 'custom-text';
const isOrnament = selectedType === 'ornament';
inspHeaderTitle.textContent = isOrnament ? '🪷 SVG घटक (Element)' : (isCustomText ? '🔤 मराठी मजकूर' : '📦 लेयर');
let extraHtml = '';
if (isOrnament) {
extraHtml = `
<div class="insp-card">
<div class="insp-card-title">🎨 घटक रंग (SVG Colors)</div>
<div class="btn-grid-2">
<label style="font-size:11.5px;color:var(--ui-muted);">मुख्य रंग <input type="color" id="colC1" value="${m.c1 || '#FFE484'}" style="width:100%;height:30px;border:none;border-radius:6px;margin-top:3px;"></label>
<label style="font-size:11.5px;color:var(--ui-muted);">दुय्यम रंग <input type="color" id="colC2" value="${m.c2 || '#7D0C17'}" style="width:100%;height:30px;border:none;border-radius:6px;margin-top:3px;"></label>
</div>
<div class="insp-row"><div class="insp-label-line"><span>अपारदर्शकता</span><b id="valMO">${Math.round((m.opacity ?? 1)*100)}%</b></div><input type="range" class="insp-range" id="rngMO" min="15" max="100" value="${Math.round((m.opacity ?? 1)*100)}"></div>
</div>
`;
} else if (isCustomText) {
const cs = getComputedStyle(el);
const curSize = parseInt(cs.fontSize, 10) || 44;
extraHtml = `
<div class="insp-card">
<div class="insp-card-title">🔤 ५ प्रमाणित मराठी फॉन्ट्स</div>
<select class="insp-select" id="selMarathiFont">
<option value="'Yatra One', serif" ${cs.fontFamily.includes('Yatra')?'selected':''}>Yatra One (उत्सव ३डी)</option>
<option value="'Rozha One', serif" ${cs.fontFamily.includes('Rozha')?'selected':''}>Rozha One (भव्य शीर्षक)</option>
<option value="'Tillana', cursive" ${cs.fontFamily.includes('Tillana')?'selected':''}>Tillana (सुलेखन)</option>
<option value="'Khand', sans-serif" ${cs.fontFamily.includes('Khand')?'selected':''}>Khand (तारीख/वेळ)</option>
<option value="'Mukta', sans-serif" ${cs.fontFamily.includes('Mukta')?'selected':''}>Mukta (स्पष्ट मजकूर)</option>
</select>
<div class="insp-row"><div class="insp-label-line"><span>फॉन्ट आकार</span><b id="valFontSz">${curSize}px</b></div><input type="range" class="insp-range" id="rngFontSz" min="16" max="120" value="${curSize}"></div>
<div class="btn-grid-4">
<button type="button" class="insp-btn" data-tcol="#FFE484" style="color:#FFE484;">सोनेरी</button>
<button type="button" class="insp-btn" data-tcol="#FFF9EB" style="color:#FFF9EB;">पांढरा</button>
<button type="button" class="insp-btn" data-tcol="#52060E" style="background:#FFF3D4;color:#52060E;">मरून</button>
<button type="button" class="insp-btn" data-tcol="#123458" style="background:#FFF3D4;color:#123458;">निळा</button>
</div>
</div>
`;
}
inspectorBody.innerHTML = extraHtml + `
<div class="insp-card">
<div class="insp-card-title">${el.dataset.layerLabel}</div>
<div class="insp-row"><div class="insp-label-line"><span>स्केल</span><b id="valMLS">${Math.round(m.ls * 100)}%</b></div><input type="range" class="insp-range frame-accent" id="rngMLS" min="30" max="250" value="${Math.round(m.ls * 100)}"></div>
<div class="insp-row"><div class="insp-label-line"><span>पोझिशन X</span><b id="valMLX">${m.lx}px</b></div><input type="range" class="insp-range frame-accent" id="rngMLX" min="-500" max="500" value="${m.lx}"></div>
<div class="insp-row"><div class="insp-label-line"><span>पोझिशन Y</span><b id="valMLY">${m.ly}px</b></div><input type="range" class="insp-range frame-accent" id="rngMLY" min="-500" max="500" value="${m.ly}"></div>
<div class="insp-row"><div class="insp-label-line"><span>रोटेट</span><b id="valMLR">${m.lr}°</b></div><input type="range" class="insp-range frame-accent" id="rngMLR" min="-180" max="180" value="${m.lr}"></div>
<div class="btn-grid-2">
<button type="button" class="insp-btn" id="btnMovReset">↺ रीसेट</button>
${(isCustomText || isOrnament) ? '<button type="button" class="insp-btn danger" id="btnDelMov">🗑️ डिलीट</button>' : ''}
</div>
</div>
`;
if (isOrnament) {
document.getElementById('colC1').addEventListener('input', e => { m.c1 = e.target.value; applyMovableToDOM(selectedId); });
document.getElementById('colC2').addEventListener('input', e => { m.c2 = e.target.value; applyMovableToDOM(selectedId); });
bindMovRange('rngMO', 'valMO', v => { m.opacity = v / 100; return v + '%'; });
}
if (isCustomText) {
document.getElementById('selMarathiFont').addEventListener('change', e => { el.style.fontFamily = e.target.value; });
document.getElementById('rngFontSz').addEventListener('input', e => {
el.style.fontSize = e.target.value + 'px'; document.getElementById('valFontSz').textContent = e.target.value + 'px'; updateSelectionGizmo();
});
inspectorBody.querySelectorAll('[data-tcol]').forEach(b => b.addEventListener('click', () => { el.style.color = b.dataset.tcol; }));
}
const delBtn = document.getElementById('btnDelMov');
if (delBtn) delBtn.addEventListener('click', () => {
pushHistory(); el.remove(); delete state.movables[selectedId];
selectedId = null; selectedType = null; renderLeftDrawer(); renderInspector(); updateSelectionGizmo();
});
bindMovRange('rngMLS', 'valMLS', v => { m.ls = v / 100; return v + '%'; });
bindMovRange('rngMLX', 'valMLX', v => { m.lx = +v; return v + 'px'; });
bindMovRange('rngMLY', 'valMLY', v => { m.ly = +v; return v + 'px'; });
bindMovRange('rngMLR', 'valMLR', v => { m.lr = +v; return v + '°'; });
document.getElementById('btnMovReset').addEventListener('click', () => {
pushHistory(); m.lx = 0; m.ly = 0; m.ls = 1; m.lr = 0;
applyMovableToDOM(selectedId); updateSelectionGizmo(); renderInspector();
});
}
function bindSlotRange(rid, lid, fn) {
const inp = document.getElementById(rid);
const lbl = document.getElementById(lid);
if (!inp) return;
inp.addEventListener('pointerdown', () => pushHistory());
inp.addEventListener('input', () => { lbl.textContent = fn(inp.value); applySlotToDOM(selectedId); updateSelectionGizmo(); });
}
function bindMovRange(rid, lid, fn) {
const inp = document.getElementById(rid);
const lbl = document.getElementById(lid);
if (!inp) return;
inp.addEventListener('pointerdown', () => pushHistory());
inp.addEventListener('input', () => { lbl.textContent = fn(inp.value); applyMovableToDOM(selectedId); updateSelectionGizmo(); });
}
function syncInspectorInputs() {
const setPair = (rid, lid, val, txt) => {
const r = document.getElementById(rid), l = document.getElementById(lid);
if (r) r.value = val;
if (l) l.textContent = txt;
};
if (selectedType === 'slot' && state.slots[selectedId]) {
const s = state.slots[selectedId];
setPair('rngIS', 'valIS', Math.round(s.is * 100), Math.round(s.is * 100) + '%');
setPair('rngIX', 'valIX', s.ix, s.ix + 'px');
setPair('rngIY', 'valIY', s.iy, s.iy + 'px');
setPair('rngIR', 'valIR', s.ir, s.ir + '°');
setPair('rngFS', 'valFS', Math.round(s.fs * 100), Math.round(s.fs * 100) + '%');
setPair('rngFX', 'valFX', s.fx, s.fx + 'px');
setPair('rngFY', 'valFY', s.fy, s.fy + 'px');
setPair('rngFR', 'valFR', s.fr, s.fr + '°');
} else if (state.movables[selectedId]) {
const m = state.movables[selectedId];
setPair('rngMLS', 'valMLS', Math.round(m.ls * 100), Math.round(m.ls * 100) + '%');
setPair('rngMLX', 'valMLX', m.lx, m.lx + 'px');
setPair('rngMLY', 'valMLY', m.ly, m.ly + 'px');
setPair('rngMLR', 'valMLR', m.lr, m.lr + '°');
}
}
function applyZoom() {
const availW = Math.max(260, canvasStage.clientWidth - 40);
const availH = Math.max(340, canvasStage.clientHeight - 84);
if (zoomMode === 'fit') currentScale = Math.min(1, availW / 1240, availH / 1754);
canvasScaler.style.transform = `scale(${currentScale})`;
canvasScalerWrap.style.width = Math.round(1240 * currentScale) + 'px';
canvasScalerWrap.style.height = Math.round(1754 * currentScale) + 'px';
document.getElementById('zoomLabel').textContent = Math.round(currentScale * 100) + '%';
updateSelectionGizmo();
}
document.getElementById('btnZoomIn').addEventListener('click', () => { zoomMode = 'manual'; currentScale = Math.min(1.5, +(currentScale + 0.1).toFixed(2)); applyZoom(); });
document.getElementById('btnZoomOut').addEventListener('click', () => { zoomMode = 'manual'; currentScale = Math.max(0.2, +(currentScale - 0.1).toFixed(2)); applyZoom(); });
document.getElementById('btnZoomFit').addEventListener('click', () => { zoomMode = 'fit'; applyZoom(); });
window.addEventListener('resize', applyZoom);
btnPreview.addEventListener('click', () => {
const isEdit = document.body.classList.toggle('edit-mode');
poster.querySelectorAll('[data-editable="1"]').forEach(el => el.setAttribute('contenteditable', isEdit ? 'true' : 'false'));
btnPreview.textContent = isEdit ? '👁️ प्रिव्ह्यू' : '✏️ एडिट मोड';
updateSelectionGizmo();
});
btnPrint.addEventListener('click', () => {
gizmoEl.style.display = 'none'; ghostOverlay.innerHTML = '';
window.print();
updateSelectionGizmo();
});
function saveStudioHtml() {
const stateScript = document.getElementById('studioStateData');
if (stateScript) stateScript.textContent = JSON.stringify(state);
gizmoEl.style.display = 'none';
ghostOverlay.innerHTML = '';
const savedLeft = leftDrawerBody.innerHTML;
const savedRight = inspectorBody.innerHTML;
leftDrawerBody.innerHTML = '';
inspectorBody.innerHTML = '';
toastBox.classList.remove('show');
const fullDoc = '<!DOCTYPE html>\n' + document.documentElement.outerHTML;
leftDrawerBody.innerHTML = savedLeft;
inspectorBody.innerHTML = savedRight;
renderLeftDrawer();
renderInspector();
updateSelectionGizmo();
const blob = new Blob([fullDoc], { type: 'text/html;charset=utf-8' });
const a = document.createElement('a');
a.href = URL.createObjectURL(blob);
a.download = 'saptah_poster_pro_edited.html';
a.click();
setTimeout(() => URL.revokeObjectURL(a.href), 1500);
showToast('💾 सर्व लेयर्ससह पोस्टर सेव्ह झाले (.html)!');
}
btnSaveHtml.addEventListener('click', saveStudioHtml);
window.addEventListener('keydown', (e) => {
if (document.activeElement && (document.activeElement.isContentEditable || ['INPUT','SELECT'].includes(document.activeElement.tagName))) return;
if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !e.shiftKey) { e.preventDefault(); btnUndo.click(); return; }
if ((e.ctrlKey || e.metaKey) && (e.key.toLowerCase() === 'y' || (e.key.toLowerCase() === 'z' && e.shiftKey))) { e.preventDefault(); btnRedo.click(); return; }
if (e.key === 'Escape') {
if (selectedType === 'slot' && selectionTarget === 'image') setSelection(selectedId, 'slot', 'frame');
else { selectedId = null; selectedType = null; renderLeftDrawer(); renderInspector(); updateSelectionGizmo(); }
return;
}
if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key) && selectedId && selectedType !== 'bg') {
e.preventDefault();
const step = e.shiftKey ? 10 : 1;
const dx = e.key === 'ArrowLeft' ? -step : (e.key === 'ArrowRight' ? step : 0);
const dy = e.key === 'ArrowUp' ? -step : (e.key === 'ArrowDown' ? step : 0);
if (selectedType === 'slot') {
const s = state.slots[selectedId];
if (!s || s.locked) return;
if (selectionTarget === 'image') { s.ix += dx; s.iy += dy; } else { s.fx += dx; s.fy += dy; }
applySlotToDOM(selectedId);
} else if (state.movables[selectedId]) {
const m = state.movables[selectedId];
if (m.locked) return;
m.lx += dx; m.ly += dy; applyMovableToDOM(selectedId);
}
updateSelectionGizmo(); syncInspectorInputs();
}
});
canvasStage.addEventListener('pointerdown', (e) => {
if (e.target === canvasStage) {
selectedId = null; selectedType = null; selectedInlineEl = null;
renderLeftDrawer(); renderInspector(); updateSelectionGizmo();
}
});
(function(){const m=Object.assign({},window.SAPTAH_BG||{},window.SAPTAH_VITTHAL||{},window.SAPTAH_HERO||{},window.SAPTAH_MED1||{},window.SAPTAH_MED2||{});poster.querySelectorAll('img[data-asset-key]').forEach(i=>{const k=i.getAttribute('data-asset-key');if(m[k]&&!i.getAttribute('src'))i.src=m[k];});})();
initAllLayers();
renderLeftDrawer();
renderInspector();
applyZoom();
})();