/* Both the installed app and the public reader use this view. */
window.createConceptView = function createConceptView(concepts) {
  const $ = selector => document.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const escapeHtml = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const decodeEnt = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
  const CALLOUT_LABEL = { tip: '💡 TIP', hint: '💡 HINT', warning: '⚠️ 주의', caution: '⚠️ 주의', example: '📝 예시', success: '✅ 정답', note: 'ℹ️ 노트', info: 'ℹ️ 정보', danger: '🚫 위험', error: '🚫 오류' };

  if (window.marked) marked.setOptions({ breaks: false, gfm: true });
  if (window.mermaid) mermaid.initialize({ startOnLoad: false, theme: 'dark', securityLevel: 'loose', flowchart: { htmlLabels: true } });

  function renderCallouts(md) {
    const lines = md.split('\n'), out = [];
    for (let i = 0; i < lines.length;) {
      const m = lines[i].match(/^>\s?\[!(\w+)\]([+-]?)\s*(.*)$/);
      if (m) {
        const type = m[1].toLowerCase();
        const title = (m[3] && m[3].trim()) || CALLOUT_LABEL[type] || type.toUpperCase();
        const body = []; i++;
        while (i < lines.length && /^>/.test(lines[i])) { body.push(lines[i].replace(/^>\s?/, '')); i++; }
        const bodyHtml = marked.parse(body.join('\n'));
        out.push(`\n\n<div class="callout cl-${type}"><div class="cl-title">${escapeHtml(title)}</div><div class="cl-body">${bodyHtml}</div></div>\n\n`);
      } else { out.push(lines[i]); i++; }
    }
    return out.join('\n');
  }
  function renderWikilinks(md) {
    return md
      .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, (_, t, l) => wl(t, l))
      .replace(/\[\[([^\]]+)\]\]/g, (_, t) => wl(t, t));
  }
  function wl(target, label) {
    const ci = concepts.findIndex(c => target.includes(c.domain) || ('00 - 개념집 · ' + c.domain) === target);
    if (ci >= 0) return `<a class="wikilink" onclick="App.openConceptDock(${ci},null,false)">${escapeHtml(label)}</a>`;
    return `<span class="wikilink" style="cursor:default;border:none;color:var(--muted)">${escapeHtml(label)}</span>`;
  }
  function renderMD(md, { callouts = true } = {}) {
    let src = md.replace(/\.\.\/문제집\/SAA-C03\/_attachments\//g, 'assets/');
    if (callouts) src = renderCallouts(src);
    src = renderWikilinks(src);
    let html = marked.parse(src);
    // mermaid 코드블록 → div.mermaid
    html = html.replace(/<pre><code class="language-mermaid">([\s\S]*?)<\/code><\/pre>/g,
      (_, code) => `<div class="mermaid">${decodeEnt(code)}</div>`);
    const clean = document.createElement('template'); clean.innerHTML = html;
    clean.content.querySelectorAll('script,iframe,object,embed,form,input,textarea,style,link,meta').forEach(el => el.remove());
    clean.content.querySelectorAll('*').forEach(el => {
      for (const attr of [...el.attributes]) {
        if (attr.name.startsWith('on') && !(attr.name === 'onclick' && /^App\.openConceptDock\(\d+,null,false\)$/.test(attr.value))) el.removeAttribute(attr.name);
        if (['href','src','xlink:href'].includes(attr.name) && /^\s*(javascript|vbscript):/i.test(attr.value)) el.removeAttribute(attr.name);
      }
    });
    return clean.innerHTML;
  }
  let readingDiagrams;
  function runMermaid(container) {
    if (!window.mermaid) return;
    const nodes = $$('.mermaid', container).filter(n => !n.dataset.done);
    nodes.forEach(n => n.dataset.done = '1');
    const rendered = nodes.length ? mermaid.run({ nodes }).catch(error => console.warn('mermaid', error)) : null;
    if (container.id === 'conceptContent') readingDiagrams = rendered;
  }

  function renderList(items, onOpen) {
    const conceptRoot = $('#conceptGrid');
    conceptRoot.innerHTML = items.map(item => `<button class="library-row" data-index="${item.index}"><span class="library-row-icon">▤</span><span>${escapeHtml(item.domain)}</span><span class="chevron">›</span></button>`).join('');
    $$('.library-row', conceptRoot).forEach(button => button.onclick = () => onOpen(+button.dataset.index));
    window.C03Outline?.annotateList(items, conceptRoot, onOpen, () => renderList(items, onOpen));
  }

  function renderBook(markdown, title) {
    $('.toc-disclosure').open = false;
    $('#navTitle').textContent = title;
    $('#todayNotice').hidden = true;
    const root = $('#conceptContent');
    const parsed = window.C03Outline?.parse(markdown) || {tasks:[]};
    document.getElementById('c03-book-controls')?.remove();
    let slot = root;
    let ctl;
    if (parsed.tasks.length) {
      ctl = document.createElement('div');
      ctl.id = 'c03-book-controls'; ctl.className = 'scope-controls';
      $('.toc-disclosure').before(ctl);
      slot = document.createElement('div');
      root.replaceChildren(slot);
    }
    function draw() {
      const filtered = ctl ? window.C03Outline.format(parsed) : {markdown, tasks:[]};
      slot.innerHTML = renderMD(filtered.markdown);
      if (ctl) window.C03Outline.controls(ctl, () => {
        draw();
        runMermaid(root);
      });
      const heads = $$('h2, h3', slot);
      const taskHeads = heads.filter(h => h.tagName === 'H2');
      filtered.tasks.forEach((task, idx) => { taskHeads[idx].dataset.task = task.id; });
      heads.forEach((h, idx) => h.id = 'h_' + idx);
      $('#conceptToc').innerHTML = '<b>목차</b>' + heads.map(h =>
        `<a role="button" tabindex="0" onclick="App.jumpToHeading('${h.id}')"
          style="${h.tagName === 'H3' ? 'padding-left:12px;font-size:12.5px' : ''}">${escapeHtml(h.textContent)}</a>`).join('');
      return heads;
    }
    return draw();
  }

  async function jumpToHeading(id) {
    const target = document.getElementById(id);
    if (!target) return;
    $('.toc-disclosure').open = false;
    // Diagrams above the heading can change its vertical position after Markdown renders.
    await readingDiagrams;
    requestAnimationFrame(() => {
      if (!target.isConnected || !target.getClientRects().length) return;
      const offset = $('header').getBoundingClientRect().height + ($('#todayNotice').hidden ? 0 : $('#todayNotice').getBoundingClientRect().height) + 12;
      window.scrollTo({ top: window.scrollY + target.getBoundingClientRect().top - offset, behavior: 'smooth' });
    });
  }

  return { renderMD, runMermaid, escapeHtml, renderBook, renderList, jumpToHeading };
};
