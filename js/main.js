// ICT Live Lab VR — main menu and level switching.
import { app, ui, redraw, setButtons, region, F, rr, wrapText, start, power, setView, V3 } from './core.js';
import { pcLevel } from './pc.js';
import { officeLevel } from './office.js';

const LEVELS = [
  { id: 'pc', level: pcLevel, title: 'PC Build Lab', line: 'Assemble a desktop computer', facts: '12 parts in order · power on · boot test' },
  { id: 'office', level: officeLevel, title: 'Office Network Lab', line: 'Build and configure a small-office network', facts: '11 devices · 13 cables · IP, DHCP, DNS, Wi-Fi · 11 live tests' },
];
let current = null, menuOpen = false;

function drawMenu(g) {
  g.fillStyle = '#3ddc84'; g.font = F(800, 64); g.fillText('ICT Live Lab VR', 56, 110);
  g.fillStyle = '#c9d4de'; g.font = F(400, 30); g.fillText('Hands-on IT training. Choose a game:', 56, 160);
  LEVELS.forEach((L, i) => {
    const x = 56 + i * 594, y = 200, w = 574, h = 330, hv = region('go-' + L.id, x, y, w, h);
    g.fillStyle = hv ? 'rgba(61,220,132,.16)' : 'rgba(255,255,255,.06)'; rr(g, x, y, w, h, 24); g.fill();
    g.strokeStyle = hv ? '#3ddc84' : 'rgba(255,255,255,.16)'; g.lineWidth = 4; g.stroke();
    g.fillStyle = '#8fa3b8'; g.font = F(600, 26); g.fillText(`Game ${i + 1}`, x + 32, y + 52);
    g.fillStyle = '#eef2f6'; g.font = F(800, 46); g.fillText(L.title, x + 32, y + 110);
    g.fillStyle = '#c9d4de'; g.font = F(400, 30); wrapText(g, L.line, x + 32, y + 160, w - 64, 38);
    g.fillStyle = '#9fb0c0'; g.font = F(600, 24); wrapText(g, L.facts, x + 32, y + 250, w - 64, 32);
    g.fillStyle = hv ? '#3ddc84' : '#6b7b8c'; g.font = F(800, 26); g.fillText(current === L.level ? 'Restart ›' : 'Play ›', x + w - 150, y + h - 28);
  });
  g.fillStyle = '#6c7783'; g.font = F(400, 24); g.fillText('Coming next: Wi-Fi router, network switch, server cabinet', 56, 600);
}
export function showMenu() {
  menuOpen = true; ui.draw = drawMenu;
  app.level = { update: (dt, t) => current?.update(dt, t), targets: () => [] };
  setButtons(current ? [{ id: 'resume', label: 'Back to game', primary: true }] : []);
  redraw();
}
export function select(id) {
  const L = LEVELS.find(l => l.id === id).level;
  current?.leave(); current = L; menuOpen = false; app.level = L; L.enter();
}
function resume() { menuOpen = false; app.level = current; current.onButton('show'); }
app.onButton = id => { if (id === 'menu') showMenu(); else if (id === 'resume') resume(); else if (!menuOpen) current?.onButton(id); };
app.onRegion = id => { if (menuOpen) { if (id.startsWith('go-')) select(id.slice(3)); } else current?.onRegion?.(id); };

select('office'); showMenu();
start();
document.getElementById('load')?.remove();
window.__game = { pc: pcLevel, office: officeLevel, select, showMenu, app, power, view: (a, b) => setView(new V3(...a), new V3(...b)) };
