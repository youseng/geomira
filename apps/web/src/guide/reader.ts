/** Progressive controls on a single, printable document. Reading needs no editor state. */
type Chapter = { link: HTMLAnchorElement; section: HTMLElement; words: string };
const get = (id: string) => document.getElementById(id);
const mobile = matchMedia('(max-width: 860px)');

function normalize(input: string) {
  return input
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

function chapters() {
  const list: Chapter[] = [];
  for (const link of document.querySelectorAll<HTMLAnchorElement>('#index nav a')) {
    const section = get(link.hash.slice(1));
    if (!section) continue;
    const words = normalize(
      [link.textContent, section.dataset['keywords'], section.textContent].join(' '),
    );
    list.push({ link, section, words });
  }
  return list;
}

function followReading(list: readonly Chapter[]) {
  let current: HTMLAnchorElement | undefined;
  function update() {
    const top = Math.min(160, innerHeight / 3);
    const item = list.filter(({ section }) => section.getBoundingClientRect().top <= top).at(-1);
    const link = (item ?? list[0])?.link;
    if (link === current) return;
    current?.removeAttribute('aria-current');
    link?.setAttribute('aria-current', 'location');
    current = link;
  }
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  addEventListener('load', update);
  update();
}

function contents() {
  const index = get('index'),
    toggle = get('contents');
  if (!index || !toggle) return;
  function show(open: boolean) {
    if (!index || !toggle) return;
    index.hidden = mobile.matches && !open;
    toggle.hidden = !mobile.matches;
    toggle.setAttribute('aria-expanded', String(!index.hidden));
  }
  const close = () => {
    show(false);
  };
  toggle.onclick = () => {
    show(index.hidden);
  };
  mobile.addEventListener('change', close);
  document.addEventListener('pointerdown', (event) => {
    if (
      event.target instanceof Node &&
      !toggle.contains(event.target) &&
      !index.contains(event.target)
    )
      close();
  });
  index.addEventListener('focusout', (event) => {
    if (
      event.relatedTarget instanceof Node &&
      !index.contains(event.relatedTarget) &&
      event.relatedTarget !== toggle
    )
      close();
  });
  index.addEventListener('click', (event) => {
    const link = event.target instanceof Element && event.target.closest('a');
    if (!link) return;
    close();
    const section = get(link.hash.slice(1));
    if (section) {
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !event.defaultPrevented && mobile.matches && !index.hidden) {
      close();
      toggle.focus();
    }
  });
  close();
  return { show };
}

function search(list: readonly Chapter[]) {
  const menu = contents();
  const bar = document.querySelector<HTMLElement>('.search');
  const box = bar?.querySelector('input');
  const empty = get('empty');
  if (!bar || !box || !empty) return;
  bar.hidden = false;
  const filter = () => {
    const terms = normalize(box.value).split(' ');
    for (const { link, words } of list) link.hidden = !terms.every((word) => words.includes(word));
    empty.hidden = list.some(({ link }) => !link.hidden);
  };
  const reset = () => {
    box.value = '';
    filter();
  };
  for (const { link } of list) link.addEventListener('click', reset);
  box.addEventListener('input', filter);
  box.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && box.value) {
      event.preventDefault();
      reset();
    }
    if (event.key === 'Enter') list.find(({ link }) => !link.hidden)?.link.click();
  });
  document.addEventListener('keydown', (event) => {
    if (
      event.key !== '/' ||
      event.ctrlKey ||
      event.altKey ||
      event.metaKey ||
      event.target === box ||
      document.querySelector('dialog[open]')
    )
      return;
    event.preventDefault();
    menu?.show(true);
    box.focus();
    box.select();
  });
}

function compare(plate: Element) {
  const controls = plate.querySelector<HTMLElement>('.switch');
  const figures = plate.querySelectorAll<HTMLElement>('figure');
  if (!controls) return;
  const buttons = controls.querySelectorAll('button');
  function choose(active: number) {
    buttons.forEach((b, i) => {
      b.setAttribute('aria-pressed', String(i === active));
    });
    figures.forEach((f, i) => {
      f.hidden = i !== active;
    });
  }
  controls.hidden = false;
  buttons.forEach((b, i) => {
    b.onclick = () => {
      choose(i);
    };
  });
  const selected = Array.from(buttons).findIndex((b) => b.getAttribute('aria-pressed') === 'true');
  choose(Math.max(0, selected));
}

function screenshots() {
  const dialog = document.querySelector('dialog');
  const image = dialog?.querySelector('img');
  const scroll = dialog?.querySelector('.scroll');
  const size = get('zoom'),
    close = get('close');
  if (!dialog || !image || !scroll || !size || !close) return;
  function zoom(full: boolean) {
    image?.classList.toggle('full', full);
    if (size) size.textContent = full ? 'Fit to screen' : 'Actual size';
    scroll?.scrollTo(0, 0);
  }
  for (const link of document.querySelectorAll<HTMLAnchorElement>('figure a')) {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const shot = link.querySelector('img');
      if (!shot) return;
      event.preventDefault();
      image.alt = shot.alt;
      image.src = shot.src;
      dialog.showModal();
      zoom(false);
      close.focus();
    });
  }
  size.onclick = () => {
    zoom(!image.classList.contains('full'));
  };
  image.onclick = size.onclick;
  close.onclick = () => {
    dialog.close();
  };
  dialog.onclick = (event) => {
    if (event.target === dialog) dialog.close();
  };
}

function copyCommands() {
  for (const block of document.querySelectorAll('pre')) {
    const code = block.querySelector('code');
    if (!code) continue;
    const copy = document.createElement('button');
    const commandBar = block.hasAttribute('data-run');
    copy.textContent = 'Copy';
    copy.title = commandBar ? 'Copy as one command' : 'Copy for the Text panel';
    copy.setAttribute('aria-live', 'polite');
    block.append(copy);
    copy.addEventListener('click', () => {
      void copyText(code, commandBar).then((label) => {
        copy.textContent = label;
        setTimeout(() => {
          copy.textContent = 'Copy';
        }, 2400);
      });
    });
  }
}
async function copyText(code: HTMLElement, commandBar: boolean) {
  const source = code.textContent;
  try {
    await navigator.clipboard.writeText(commandBar ? source.replaceAll('\n', '; ') : source);
    return 'Copied';
  } catch {
    if (commandBar) {
      // Copying the displayed line breaks into the one-line command bar would join definitions.
      const field = code.parentElement?.querySelector('input') ?? document.createElement('input');
      field.readOnly = true;
      field.setAttribute('aria-label', 'Command to copy');
      field.value = source.replaceAll('\n', '; ');
      code.after(field);
      field.focus();
      field.select();
      return 'Selected';
    }
    const range = document.createRange();
    range.selectNodeContents(code);
    const selection = getSelection();
    if (!selection) return 'Select text';
    selection.removeAllRanges();
    selection.addRange(range);
    return 'Selected';
  }
}

const list = chapters();
document.querySelectorAll('.compare').forEach(compare);
screenshots();
search(list);
followReading(list);
copyCommands();
