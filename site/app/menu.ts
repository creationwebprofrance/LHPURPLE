export function bindMenu(root: HTMLElement, lock: (open: boolean) => void,
  animate?: (open: boolean, menu: HTMLElement, links: HTMLAnchorElement[]) => void) {
  const controller = new AbortController();
  const { signal } = controller;
  const nav = root.querySelector<HTMLElement>("#nav")!;
  const menu = root.querySelector<HTMLElement>("#menu")!;
  const burger = root.querySelector<HTMLButtonElement>("#burger")!;
  const links = [...menu.querySelectorAll("a")];
  const inactive = root.querySelectorAll<HTMLElement>("main, #footer, .nav a");
  let menuOpen = false;
  function toggle(open: boolean) {
    menuOpen = open;
    lock(open);
    inactive.forEach(el => { el.inert = open; });
    nav.classList.toggle("is-open", open);
    nav.classList.remove("away");
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    if (!open) burger.focus({ preventScroll: true });
    menu.inert = !open;
    menu.setAttribute("aria-hidden", String(!open));
    if (animate) animate(open, menu, links);
    else {
      menu.style.visibility = open ? "visible" : "hidden";
      menu.style.clipPath = open ? "inset(0)" : "";
    }
    if (open) {
      menu.scrollTop = 0;
      links[0].focus({ preventScroll: true });
    }
  }
  burger.addEventListener("click", () => toggle(!menuOpen), { signal });
  window.addEventListener("resize", () => { if (menuOpen && innerWidth > 1000) toggle(false); }, { signal });
  document.addEventListener("keydown", event => {
    if (!menuOpen) return;
    if (event.key === "Escape") toggle(false);
    if (event.key !== "Tab") return;
    const items = [burger, ...links];
    const index = items.findIndex(el => el === document.activeElement);
    event.preventDefault();
    items[(index + (event.shiftKey ? -1 : 1) + items.length) % items.length].focus();
  }, { signal });

  links.forEach(link => link.addEventListener("click", () => toggle(false), { signal }));
  return () => {
    controller.abort();
    if (menuOpen) toggle(false);
    menu.style.removeProperty("clip-path");
    menu.style.removeProperty("visibility");
  };
}
