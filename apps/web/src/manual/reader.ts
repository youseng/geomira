import { search } from './search';

const mobile = matchMedia('(max-width: 840px)');
function tree() {
  const nav = document.querySelector<HTMLElement>('#directory');
  const controls = document.querySelector<HTMLElement>('.compact');
  const button = controls?.querySelector('button');
  if (!nav || !controls || !button) return;
  const update = (open = false) => {
    controls.hidden = !mobile.matches;
    nav.hidden = mobile.matches && !open;
    button.setAttribute('aria-expanded', String(!nav.hidden));
    if (!nav.hidden) {
      const selected = nav.querySelector<HTMLElement>('[aria-current]');
      if (selected) nav.scrollTop = selected.offsetTop - nav.clientHeight / 2;
    }
  };
  button.onclick = () => {
    update(nav.hidden);
  };
  document.addEventListener('keydown', (e) => {
    if (mobile.matches && !nav.hidden && e.key === 'Escape') {
      update();
      button.focus();
    }
  });
  const dismiss = (e: Event) => {
    if (
      mobile.matches &&
      !nav.hidden &&
      e.target instanceof Node &&
      !nav.contains(e.target) &&
      !controls.contains(e.target)
    )
      update();
  };
  document.addEventListener('pointerdown', dismiss);
  document.addEventListener('focusin', dismiss);
  mobile.addEventListener('change', () => {
    update();
  });
  update();
}

function positions() {
  const links = [...document.querySelectorAll<HTMLAnchorElement>('.on-page a')];
  if (!links.length) return;
  let active: HTMLAnchorElement | undefined;
  const update = () => {
    const link = links
      .filter((a) => {
        const target = document.getElementById(a.hash.slice(1));
        return target && target.getBoundingClientRect().top <= Math.min(192, innerHeight / 2);
      })
      .at(-1);
    if (link === active) return;
    active?.removeAttribute('aria-current');
    active = link;
    active?.setAttribute('aria-current', 'location');
  };
  document.addEventListener('scroll', update, { passive: true });
  addEventListener('load', update);
  update();
}

function zoom() {
  const dialog = document.querySelector<HTMLDialogElement>('#zoom');
  const content = dialog?.querySelector('div');
  if (!dialog || !content) return;
  for (const link of document.querySelectorAll<HTMLAnchorElement>('a[data-zoom]')) {
    link.onclick = (e) => {
      const source = link.querySelector('img');
      if (e.altKey || e.metaKey || e.ctrlKey || e.shiftKey || !source) return;
      e.preventDefault();
      const image = new Image();
      image.alt = source.alt;
      image.src = source.src;
      image.onclick = () => {
        image.classList.toggle('natural');
      };
      content.replaceChildren(image);
      dialog.showModal();
    };
  }
}

function codeBlocks() {
  for (const code of document.querySelectorAll<HTMLElement>('main pre > code')) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'copy';
    button.textContent = 'Copy';
    button.setAttribute('aria-live', 'polite');
    const reset = () => {
      button.textContent = 'Copy';
    };
    button.addEventListener('click', () => {
      const copy = async () => {
        try {
          await navigator.clipboard.writeText(code.textContent.trimEnd());
          button.textContent = 'Copied';
        } catch {
          const range = document.createRange();
          range.selectNodeContents(code);
          const selection = getSelection();
          selection?.removeAllRanges();
          selection?.addRange(range);
          button.textContent = 'Select and copy';
        }
        setTimeout(reset, 3000);
      };
      void copy();
    });
    code.before(button);
  }
}

for (const modal of document.querySelectorAll('dialog')) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.close();
  });
}

function openResult() {
  const target = document.getElementById(location.hash.slice(1));
  const group = target?.closest('details.contest-list');
  if (target && group instanceof HTMLDetailsElement) {
    group.open = true;
    target.scrollIntoView({ block: 'center' });
  }
}

addEventListener('hashchange', openResult);
addEventListener('load', openResult);
openResult();
tree();
positions();
search();
zoom();
codeBlocks();
