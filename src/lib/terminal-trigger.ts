let mounted = false;
let root: any = null; // React Root — typed loosely to avoid importing React here

export function initTerminalTrigger(): void {
  document.addEventListener('keydown', onKeydown);
}

async function onKeydown(e: KeyboardEvent) {
  // Ignore when focused in an input, textarea, or contentEditable element
  const t = e.target as HTMLElement | null;
  if (
    t &&
    (t.tagName === 'INPUT' ||
      t.tagName === 'TEXTAREA' ||
      t.isContentEditable)
  ) {
    return;
  }
  if (e.key !== '~' && e.key !== '`') return;

  e.preventDefault();
  await mountTerminal();
}

async function mountTerminal() {
  const [{ createRoot }, { Terminal }, React] = await Promise.all([
    import('react-dom/client'),
    import('~/components/terminal'),
    import('react'),
  ]);

  if (mounted) return;
  mounted = true;

  const container = document.createElement('div');
  container.id = 'terminal-mount';
  document.body.appendChild(container);

  root = createRoot(container);
  const close = () => {
    mounted = false;
    root.unmount();
    container.remove();
  };

  root.render(React.createElement(Terminal, { open: true, onClose: close }));
}
