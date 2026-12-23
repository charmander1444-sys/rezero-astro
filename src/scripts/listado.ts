/** Buscador + paginación reutilizable (capítulos y galería). */
interface Opciones<T extends { busqueda: string }> {
  items: T[];
  porPagina: number;
  buscador: HTMLInputElement;
  destino: HTMLElement;
  nav: HTMLElement;
  render: (item: T) => Node;
  coincide: (busqueda: string, texto: string) => boolean;
}

export const leerDatos = <T>(id: string): T => JSON.parse(document.getElementById(id)!.textContent!);

const BOTON = "min-w-10 cursor-pointer border border-cyan-500 px-3 py-2 text-cyan-400 enabled:hover:bg-cyan-500/20 disabled:cursor-default disabled:opacity-40 aria-[current=page]:bg-cyan-500 aria-[current=page]:text-black";

export function listado<T extends { busqueda: string }>({ items, porPagina, buscador, destino, nav, render, coincide }: Opciones<T>) {
  let filtrados = items;

  const boton = (texto: string, pagina: number, desactivado = false, actual = false) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = texto;
    b.className = BOTON;
    b.disabled = desactivado;
    if (actual) b.setAttribute("aria-current", "page");
    b.onclick = () => { pintar(pagina); buscador.scrollIntoView({ behavior: "smooth" }); };
    return b;
  };

  const pintar = (pagina: number) => {
    const total = Math.ceil(filtrados.length / porPagina);
    destino.replaceChildren(...filtrados.slice((pagina - 1) * porPagina, pagina * porPagina).map(render));
    if (total <= 1) return nav.replaceChildren();
    const visibles = [...new Set([1, pagina - 1, pagina, pagina + 1, total])].filter((n) => n >= 1 && n <= total);
    const numeros = visibles.flatMap((n, i) => [
      ...(i && n - visibles[i - 1] > 1 ? [boton("...", pagina, true)] : []),
      boton(String(n), n, false, n === pagina),
    ]);
    nav.replaceChildren(boton("<", pagina - 1, pagina === 1), ...numeros, boton(">", pagina + 1, pagina === total));
  };

  buscador.addEventListener("input", () => {
    const texto = buscador.value.toLowerCase().trim();
    filtrados = texto ? items.filter((i) => coincide(i.busqueda, texto)) : items;
    pintar(1);
  });
  pintar(1);
}
