/* Pochoir drawing tool. Draws any subject as print: flat colour slipped under an ink line.
   <pochoir-art name="cup"></pochoir-art>          decorative
   <pochoir-art name="cup" label="A cup"></pochoir-art>   described
   Pochoir.add('kite', 160, 160, p => p.fill('M80 10L140 70 80 130 20 70z', 'red') + p.line('M80 10v120'))
   Colours are names from pochoir.css: ink paper red yellow sky blue deep tar clay steel, plus "cloth". */
(() => {
  let count = 0;
  const models = {};
  const tools = id => {
    const paint = c => c === 'cloth' ? `url(#${id})` : `var(--${c})`;
    const p = {
      /* A flat colour and its outline. slip: how far the colour slides (0 for a part that must stay in place). */
      fill: (d, colour, slip = 5) => `<path d="${d}" fill="${paint(colour)}" transform="translate(${slip} ${slip})"/><path d="${d}" fill="none" stroke="var(--ink)" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>`,
      /* Detail: an open line, no colour. */
      line: (d, colour = 'ink', width = 3) => `<path d="${d}" fill="none" stroke="var(--${colour})" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`,
      /* A mass without outline: hair, a hole, an open mouth. */
      solid: (d, colour = 'ink') => `<path d="${d}" fill="${paint(colour)}"/>`,
      /* Path of a circle or an ellipse, for fill, line and solid. */
      round: (x, y, r, ry = r) => `M${x - r} ${y}a${r} ${ry} 0 1 0 ${2 * r} 0a${r} ${ry} 0 1 0 ${-2 * r} 0z`,
      at: (x, y, content, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})">${content}</g>`,
    };
    return p;
  };
  const svg = (name, label) => {
    const m = models[name];
    if (!m) { console.error(`Pochoir: no drawing named "${name}"`); return ''; }
    const id = `cloth-${++count}`;
    const safe = (label || '').replace(/[&"<]/g, c => `&#${c.charCodeAt(0)};`);
    return `<svg viewBox="-3 -3 ${m.w + 10} ${m.h + 5}" ${safe ? `role="img" aria-label="${safe}"` : 'aria-hidden="true"'}><defs><pattern id="${id}" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M0 0h24v24H0z" fill="var(--paper)"/><path d="M0 0h7v24H0zM0 0h24v7H0z" fill="var(--blue)" opacity=".75"/><path d="M12 0h6v24h-6zM0 12h24v6H0z" fill="var(--red)" opacity=".75"/></pattern></defs>${m.draw(tools(id))}</svg>`;
  };
  const add = (name, w, h, draw) => {
    models[name] = { w, h, draw };
    document.querySelectorAll(`pochoir-art[name="${name}"]`).forEach(e => e.draw?.());
  };
  window.Pochoir = { add, svg, names: () => Object.keys(models) };

  /* Models. They show the method; they are not a set to pick from. Each stands on y = 150. */
  add('house', 160, 150, p => p.fill('M108 52V18h17v46z', 'clay') + p.fill('M24 150V72h112v78z', 'paper') + p.fill('M10 74L80 20l70 54z', 'red') + p.fill('M88 150v-50h28v50z', 'blue') + p.fill('M40 92h30v28H40z', 'sky', 3) + p.line('M55 92v28M40 106h30M109 126v2'));
  add('cup', 160, 150, p => p.line('M114 72h12q18 0 18 18t-18 18h-14', 'ink', 9) + p.line('M114 72h12q18 0 18 18t-18 18h-14', 'paper', 3) + p.fill('M26 56h88v48q0 36-34 36H60q-34 0-34-36z', 'paper') + p.solid('M31 79h83v22H31z', 'cloth') + p.line('M26 76h88M26 98h88') + p.fill('M8 140h126l-12 10H20z', 'yellow', 3) + p.line('M54 42q-9-9 0-18t0-18M84 42q-9-9 0-18t0-18'));
  add('plant', 160, 150, p => p.fill('M78 98Q22 92 16 42q56-4 62 56z', 'sky') + p.fill('M80 98Q66 36 110 6q34 44-30 92z', 'blue') + p.fill('M84 98q8-40 62-38-6 40-62 38z', 'sky') + p.line('M78 98L36 58M81 96l26-66M86 97l40-24') + p.fill('M50 108h60l-8 42H58z', 'red') + p.fill('M42 96h76v14H42z', 'red'));
  add('person', 160, 150, p => p.fill('M14 150q0-44 42-48h48q42 4 42 48z', 'cloth') + p.fill('M66 86h28v20q-14 14-28 0z', 'clay', 2) + p.fill(p.round(80, 56, 29, 36), 'clay') + p.solid('M48 58Q42 10 82 10q38 2 32 48-4-20-16-28-26 12-40 6-8 8-10 22z') + p.line('M69 58v3M91 58v3M71 76q9 7 18 0') + p.line('M44 124v26M116 124v26'));
  add('lamp', 160, 150, p => p.fill('M75 78h10v60H75z', 'steel', 2) + p.fill('M48 14h64l26 66H22z', 'yellow') + p.fill('M46 136h68v14H46z', 'red', 4) + p.line('M62 30L50 66M122 80v22M122 108v2'));
  add('book', 160, 150, p => p.fill('M6 54l74 14 74-14v86l-74 10-74-10z', 'red', 4) + p.fill('M80 64Q52 38 14 46v84q40-6 66 14z', 'paper', 3) + p.fill('M80 64q28-26 66-18v84q-40-6-66 14z', 'paper', 3) + p.line('M28 66q20-2 38 8M28 84q20-2 38 8M28 102q20-2 38 8M94 92q18-10 38-8M94 110q18-10 38-8') + p.solid('M112 48h18v34l-9-8-9 8z', 'blue'));
  add('fish', 160, 150, p => p.fill('M108 92l42-32v64z', 'yellow') + p.fill('M8 92q28-44 66-44 34 0 46 44-12 44-46 44-38 0-66-44z', 'sky') + p.fill('M62 49q10-25 40-25l-4 33z', 'yellow', 3) + p.line('M52 62q16 30 0 60M72 74q8 6 0 14M90 84q8 6 0 14M72 100q8 6 0 14') + p.solid(p.round(32, 84, 4.5)));
  add('chair', 160, 150, p => p.fill('M36 8h13v142H36z', 'clay', 3) + p.fill('M108 90h13v60h-13z', 'clay', 3) + p.fill('M49 20h12v52H49z', 'blue', 3) + p.fill('M32 78h94v16H32z', 'cloth', 4) + p.line('M49 122h59'));

  customElements.define('pochoir-art', class extends HTMLElement {
    static observedAttributes = ['name', 'label'];
    connectedCallback() { this.draw(); }
    attributeChangedCallback() { if (this.isConnected) this.draw(); }
    draw() { const n = this.getAttribute('name'); if (models[n] || document.readyState === 'complete') this.innerHTML = svg(n, this.getAttribute('label')); }
  });

  /* Theme: any [data-theme-toggle] button. Follows the device until someone chooses. */
  const root = document.documentElement, dark = () => root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches;
  const name = () => document.querySelectorAll('[data-theme-toggle]').forEach(b => b.textContent = dark() ? 'Light' : 'Dark');
  document.addEventListener('click', e => { if (e.target.closest('[data-theme-toggle]')) { root.dataset.theme = dark() ? 'light' : 'dark'; name(); } });
  matchMedia('(prefers-color-scheme:dark)').addEventListener('change', name);
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', name) : name();
})();
