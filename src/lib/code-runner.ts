/**
 * Runs the JavaScript blocks on blog posts (```js run).
 *
 * The reader can edit the code, press Run (or Ctrl/Cmd+Enter) and see the console
 * underneath. A line ending in `//?` also becomes a control under the code, next to the output:
 *
 *   const query = 'flagil'; //? 'flagil' | 'panadol' | 'ventoline'   → buttons
 *   const days = 7;         //? 1..30                                → a slider
 *
 * Safety: code runs in a Web Worker inside a sandboxed iframe with an opaque origin
 * and a CSP that blocks all network access. It cannot see this page, its storage or
 * its cookies. Removing the iframe kills the worker, so endless loops can be stopped.
 */

const TIME_LIMIT_MS = 4000;
const MAX_ENTRIES = 200;

type Cell = { t: string; k: string };
type Entry =
  | { type: 'log'; level: string; parts: Cell[] }
  | { type: 'table'; head: string[]; rows: Cell[][] }
  | { type: 'error'; message: string; line: number | null }
  | { type: 'done' };

/* Everything here ends up on line 1 of the worker, so error line numbers match the editor. */
const PRELUDE = `
const __show = (v, d = 0, seen = []) => {
  if (typeof v === 'string') return d ? JSON.stringify(v) : v;
  if (typeof v === 'bigint') return v + 'n';
  if (typeof v === 'function') return 'ƒ ' + (v.name || 'anonymous') + '()';
  if (v === null || typeof v !== 'object') return Object.is(v, -0) ? '-0' : String(v);
  if (v instanceof Error) return v.name + ': ' + v.message;
  if (v instanceof Date) return isNaN(v) ? 'Invalid Date' : v.toISOString();
  if (v instanceof RegExp) return String(v);
  if (seen.includes(v)) return '[circular]';
  if (d > 4) return Array.isArray(v) ? '[…]' : '{…}';
  const s = [...seen, v];
  if (v instanceof Map) return 'Map { ' + [...v].map(([k, x]) => __show(k, d + 1, s) + ' => ' + __show(x, d + 1, s)).join(', ') + ' }';
  if (v instanceof Set) return 'Set { ' + [...v].map((x) => __show(x, d + 1, s)).join(', ') + ' }';
  if (Array.isArray(v) || ArrayBuffer.isView(v)) return '[' + Array.from(v).slice(0, 100).map((x) => __show(x, d + 1, s)).join(', ') + (v.length > 100 ? ', …' : '') + ']';
  const b = Object.entries(v).map(([k, x]) => k + ': ' + __show(x, d + 1, s)).join(', ');
  return b ? '{ ' + b + ' }' : '{}';
};
const __cell = (v) => ({ t: __show(v).slice(0, 4000), k: v === null ? 'null' : typeof v });
const __post = self.postMessage.bind(self);
for (const level of ['log', 'info', 'debug', 'warn', 'error']) console[level] = (...a) => __post({ type: 'log', level, parts: a.map(__cell) });
console.table = (data) => {
  if (!data || typeof data !== 'object') return console.log(data);
  const rows = Object.values(data);
  const flat = rows.some((r) => !r || typeof r !== 'object');
  const head = flat ? ['value'] : [...new Set(rows.flatMap((r) => Object.keys(r)))];
  __post({ type: 'table', head, rows: rows.slice(0, 100).map((r) => (flat ? [__cell(r)] : head.map((h) => (h in r ? __cell(r[h]) : { t: '', k: 'undefined' })))) });
};
const __fail = (e) => {
  const m = String((e && e.stack) || '').match(/blob:[^\\s)]*?:(\\d+):\\d+/);
  __post({ type: 'error', message: e instanceof Error ? e.name + ': ' + e.message : 'Uncaught ' + __show(e), line: m ? +m[1] : null });
};
`.replace(/\n\s*/g, ' ');

const FRAME_HTML = `<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' blob:; worker-src blob:"><script>
addEventListener('message', (e) => {
  if (e.source !== parent) return;
  const send = (m) => parent.postMessage(m, '*');
  const w = new Worker(URL.createObjectURL(new Blob([e.data], { type: 'text/javascript' })));
  w.onmessage = (m) => send(m.data);
  w.onerror = (x) => { x.preventDefault(); send({ type: 'error', message: (x.message || 'The code could not start.').replace(/^Uncaught /, ''), line: x.lineno || null }); send({ type: 'done' }); };
}, { once: true });
<\/script>`;

/** Starts the code; returns a function that stops it. */
function execute(code: string, onEntry: (e: Entry) => void): () => void {
  const iframe = document.createElement('iframe');
  iframe.setAttribute('sandbox', 'allow-scripts');
  iframe.setAttribute('aria-hidden', 'true');
  iframe.tabIndex = -1;
  iframe.style.cssText = 'position:absolute;width:0;height:0;border:0;visibility:hidden';
  iframe.srcdoc = FRAME_HTML;

  let timer = 0;
  const stop = () => {
    clearTimeout(timer);
    removeEventListener('message', listen);
    iframe.remove();
  };
  const listen = (e: MessageEvent) => {
    if (e.source !== iframe.contentWindow) return;
    onEntry(e.data as Entry);
    if (e.data?.type === 'done') stop();
  };
  addEventListener('message', listen);
  iframe.addEventListener(
    'load',
    () => {
      iframe.contentWindow?.postMessage(`${PRELUDE}(async () => {${code}\n})().catch(__fail).finally(() => __post({ type: 'done' }));`, '*');
      timer = window.setTimeout(() => {
        stop();
        onEntry({ type: 'error', message: `Stopped after ${TIME_LIMIT_MS / 1000} seconds. Is there a loop that never ends?`, line: null });
        onEntry({ type: 'done' });
      }, TIME_LIMIT_MS);
    },
    { once: true },
  );
  document.body.append(iframe);
  return stop;
}

/* ------------------------------------------------------------- highlighting */

const TOKEN =
  /(\/\/.*|\/\*[\s\S]*?(?:\*\/|$))|('(?:\\.|[^'\\\n])*'?|"(?:\\.|[^"\\\n])*"?|`(?:\\[\s\S]|[^`\\])*`?)|(\/(?![/*\s])(?:\\.|\[(?:\\.|[^\]\\\n])*\]|[^/\\[\n])+\/[a-z]*)|\b(0x[\da-f_]+|\d[\d_]*(?:\.\d+)?n?|true|false|null|undefined|NaN|Infinity)\b|\b(const|let|var|function|return|if|else|for|while|do|of|in|new|class|extends|static|async|await|switch|case|default|break|continue|throw|try|catch|finally|typeof|instanceof|this|delete|yield)\b|([A-Za-z_$][\w$]*)(?=\s*\()/gi;
const KINDS = ['comment', 'string', 'string', 'number', 'keyword', 'fn'];

/** Highlights code into one .line element per line. Uses text nodes only, never innerHTML. */
function paint(target: HTMLElement, code: string) {
  const lines: HTMLElement[] = [];
  let line: HTMLElement;
  const newLine = () => {
    line = document.createElement('span');
    line.className = 'line';
    lines.push(line);
  };
  const add = (text: string, kind?: string) => {
    text.split('\n').forEach((piece, i) => {
      if (i) newLine();
      if (!piece) return;
      if (!kind) return line.append(piece);
      const span = document.createElement('span');
      span.className = `tok-${kind}`;
      span.textContent = piece;
      line.append(span);
    });
  };
  newLine();
  let last = 0;
  for (const m of code.matchAll(TOKEN)) {
    const kind = KINDS[m.slice(1).findIndex((g) => g !== undefined)];
    /* A slash after a value is division, not the start of a pattern. */
    if (m[3] && /[\w)\]]\s*$/.test(code.slice(0, m.index))) continue;
    add(code.slice(last, m.index));
    add(m[0], kind);
    last = m.index + m[0].length;
  }
  add(code.slice(last));
  target.replaceChildren(...lines);
}

/* ----------------------------------------------------------------- controls */

interface Knob {
  line: number;
  name: string;
  value: string;
  options?: string[];
  range?: [number, number, number];
}

const KNOB = /^(\s*(?:const|let)\s+([\w$]+)\s*=\s*)(.+?)(;?\s*\/\/\?\s*)(.+?)\s*$/;

function readKnobs(code: string): Knob[] {
  return code.split('\n').flatMap((text, line): Knob[] => {
    const m = text.match(KNOB);
    if (!m) return [];
    const [, , name, value, , spec] = m;
    const r = spec.match(/^(-?[\d.]+?)\.\.(-?[\d.]+)(?:\s+step\s+([\d.]+))?$/);
    if (r) return [{ line, name, value, range: [+r[1], +r[2], +(r[3] ?? 1)] }];
    return [{ line, name, value, options: spec.split(' | ').map((o) => o.trim()) }];
  });
}

const words = (name: string) => name.replace(/([a-z\d])([A-Z])/g, '$1 $2').toLowerCase();
const bare = (literal: string) => literal.replace(/^(['"`])(.*)\1$/, '$2') || '(empty)';

/* -------------------------------------------------------------------- mount */

export function mountRunner(frame: HTMLElement, pre: HTMLPreElement, original: string, fileName: string): () => string {
  const mac = /Mac|iPhone|iPad/.test(navigator.platform);
  const keys = mac ? '⌘ Enter' : 'Ctrl Enter';
  const el = <T extends HTMLElement>(sel: string) => frame.querySelector<T>(sel)!;

  frame.classList.add('is-runnable');
  el('[data-act="wrap"]').remove();
  el('.pide-actions').insertAdjacentHTML(
    'afterbegin',
    `<button type="button" class="pide-btn" data-run="reset" title="Put the original code back" disabled>
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5"/></svg><span>Reset</span>
    </button>`,
  );
  el('.pide-tabs').insertAdjacentHTML('beforeend', '<span class="run-hint">live code · edit me</span>');
  el('.pide-body').insertAdjacentHTML(
    'afterend',
    `<div class="run-knobs" hidden></div>
    <div class="run-bar">
      <button type="button" class="run-go" data-run="run"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 3.5v17l15-8.5z"/></svg><span data-run-label>Run</span></button>
      <span class="run-keys">${keys}</span>
      <span class="run-time" data-run-time></span>
    </div>
    <div class="run-out" role="log" aria-label="Output of the code" tabindex="0"><p class="run-empty">Output shows up here.</p></div>`,
  );

  /* The editor: a real textarea with see-through text, sitting on top of the highlighted copy. */
  const stack = document.createElement('div');
  stack.className = 'run-editor';
  const input = document.createElement('textarea');
  input.value = original;
  input.spellcheck = false;
  input.setAttribute('autocapitalize', 'off');
  input.setAttribute('autocomplete', 'off');
  input.setAttribute('autocorrect', 'off');
  input.setAttribute('aria-label', `Edit ${fileName}. Press ${mac ? 'Command' : 'Control'} and Enter to run, Escape then Tab to leave the editor.`);
  pre.replaceWith(stack);
  pre.removeAttribute('tabindex');
  pre.setAttribute('aria-hidden', 'true');
  stack.append(pre, input);
  const painted = pre.querySelector<HTMLElement>('code') ?? pre;

  const knobBox = el<HTMLElement>('.run-knobs');
  const out = el<HTMLElement>('.run-out');
  const time = el('[data-run-time]');
  const label = el('[data-run-label]');
  const pos = el('[data-pos]');
  const reset = el<HTMLButtonElement>('[data-run="reset"]');
  let stop: (() => void) | null = null;
  let knobShape = '';

  const drawKnobs = () => {
    const knobs = readKnobs(input.value);
    const shape = JSON.stringify(knobs.map(({ value, ...k }) => k));
    knobBox.hidden = !knobs.length;
    if (shape !== knobShape) {
      knobShape = shape;
      knobBox.replaceChildren(
        ...knobs.map((k) => {
          const group = document.createElement('div');
          group.className = 'run-knob';
          group.setAttribute('role', 'group');
          group.setAttribute('aria-label', words(k.name));
          const name = document.createElement('span');
          name.className = 'run-knob-name';
          name.textContent = words(k.name);
          group.append(name);
          if (k.range) {
            const slider = document.createElement('input');
            slider.type = 'range';
            [slider.min, slider.max, slider.step] = k.range.map(String);
            slider.setAttribute('aria-label', words(k.name));
            slider.addEventListener('input', () => setKnob(k.name, slider.value));
            group.append(slider, document.createElement('output'));
          }
          k.options?.forEach((option) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'run-chip';
            b.textContent = bare(option);
            b.dataset.value = option;
            b.addEventListener('click', () => setKnob(k.name, option));
            group.append(b);
          });
          return group;
        }),
      );
    }
    knobs.forEach((k, i) => {
      const group = knobBox.children[i];
      group.querySelectorAll<HTMLElement>('.run-chip').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.value === k.value)));
      const slider = group.querySelector('input');
      if (slider) slider.value = k.value;
      const shown = group.querySelector('output');
      if (shown) shown.textContent = k.value;
    });
  };

  const refresh = () => {
    paint(painted, input.value);
    drawKnobs();
    reset.disabled = input.value === original;
  };

  const setKnob = (name: string, value: string) => {
    input.value = input.value
      .split('\n')
      .map((text) => {
        const m = text.match(KNOB);
        return m && m[2] === name ? m[1] + value + m[4] + m[5] : text;
      })
      .join('\n');
    refresh();
    run();
  };

  const print = (entry: Entry) => {
    if (entry.type === 'done') return;
    if (entry.type === 'table') {
      const wrap = document.createElement('div');
      wrap.className = 'run-table';
      const table = document.createElement('table');
      const head = table.createTHead().insertRow();
      entry.head.forEach((h) => {
        const th = document.createElement('th');
        th.scope = 'col';
        th.textContent = h;
        head.append(th);
      });
      const body = table.createTBody();
      entry.rows.forEach((r) => {
        const row = body.insertRow();
        r.forEach((c) => {
          const td = row.insertCell();
          td.textContent = c.t;
          td.className = `val-${c.k}`;
        });
      });
      wrap.append(table);
      out.append(wrap);
      return;
    }
    const row = document.createElement('p');
    if (entry.type === 'error') {
      row.className = 'run-line is-error';
      row.textContent = entry.message;
      if (entry.line && entry.line <= input.value.split('\n').length) {
        const jump = document.createElement('button');
        jump.type = 'button';
        jump.className = 'run-jump';
        jump.textContent = `line ${entry.line}`;
        jump.addEventListener('click', () => goTo(entry.line!));
        row.append(' ', jump);
        painted.children[entry.line - 1]?.classList.add('is-broken');
      }
    } else {
      row.className = `run-line is-${entry.level}`;
      entry.parts.forEach((p, i) => {
        if (i) row.append(' ');
        const span = document.createElement('span');
        span.className = `val-${p.k}`;
        span.textContent = p.t;
        row.append(span);
      });
    }
    out.append(row);
  };

  const run = () => {
    stop?.();
    painted.querySelectorAll('.is-broken').forEach((l) => l.classList.remove('is-broken'));
    const started = performance.now();
    let count = 0;
    /* Keep the old output until the first new line, so sliders do not make the page flicker. */
    let fresh = true;
    const clear = () => {
      if (fresh) out.replaceChildren();
      fresh = false;
    };
    label.textContent = 'Running';
    time.textContent = '';
    stop = execute(input.value, (entry) => {
      clear();
      if (entry.type === 'done') {
        stop = null;
        label.textContent = 'Run again';
        time.textContent = `${Math.max(1, Math.round(performance.now() - started))} ms`;
        if (!out.childElementCount) out.innerHTML = '<p class="run-empty">It ran, but nothing was logged. Try console.log().</p>';
        return;
      }
      count += 1;
      if (count === MAX_ENTRIES + 1) print({ type: 'log', level: 'warn', parts: [{ t: `Only the first ${MAX_ENTRIES} lines are shown.`, k: 'string' }] });
      if (count <= MAX_ENTRIES || entry.type === 'error') print(entry);
    });
  };

  const where = () => {
    const before = input.value.slice(0, input.selectionStart).split('\n');
    pos.textContent = `Ln ${before.length}, Col ${before[before.length - 1].length + 1}`;
    painted.querySelector('.is-active')?.classList.remove('is-active');
    painted.children[before.length - 1]?.classList.add('is-active');
  };
  const goTo = (line: number) => {
    const lines = input.value.split('\n');
    const start = lines.slice(0, line - 1).join('\n').length + (line > 1 ? 1 : 0);
    input.focus();
    input.setSelectionRange(start, start + lines[line - 1].length);
    where();
  };

  let leaving = false;
  input.addEventListener('input', () => {
    refresh();
    where();
  });
  input.addEventListener('click', where);
  input.addEventListener('keyup', where);
  input.addEventListener('blur', () => painted.querySelector('.is-active')?.classList.remove('is-active'));
  input.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      run();
    } else if (e.key === 'Escape') {
      leaving = true;
      return;
    } else if (e.key === 'Tab' && !e.shiftKey && !leaving) {
      e.preventDefault();
      input.setRangeText('  ', input.selectionStart, input.selectionEnd, 'end');
      refresh();
    }
    if (e.key !== 'Shift') leaving = false;
  });
  frame.addEventListener('click', (e) => {
    const act = (e.target as HTMLElement).closest<HTMLElement>('[data-run]')?.dataset.run;
    if (act === 'run') run();
    if (act === 'reset') {
      input.value = original;
      refresh();
      run();
    }
  });

  pos.textContent = 'Runs in your browser';
  refresh();

  /* Show a first result once the reader gets there, so the block never looks dead. */
  const seen = new IntersectionObserver(
    (entries) => {
      if (!entries.some((x) => x.isIntersecting)) return;
      seen.disconnect();
      run();
    },
    { rootMargin: '0px 0px -15% 0px' },
  );
  seen.observe(out);

  return () => input.value;
}
