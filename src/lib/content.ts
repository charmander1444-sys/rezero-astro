import novelaLigera from "../data/arcosNL.json";
import webNovel from "../data/arcosWN.json";
import tanpenshuu from "../data/Tanpenshuu.json";
import type { Arco, Imagen, Tipo } from "../types/content";

export const colecciones: Record<Tipo, Arco[]> = {
  novela_ligera: novelaLigera as Arco[],
  web_novel: webNovel as Arco[],
  tanpenshuu: tanpenshuu as Arco[],
};

/** Aplana `src` (texto o lista) en una lista de URLs. */
export const urls = (imagenes: Imagen[] = []): string[] => imagenes.flatMap((i) => i.src);

export const rutaDetalle = (arco: Pick<Arco, "tipo" | "id">) => `/detalle/${arco.tipo}/${arco.id}`;

/** Solo novela ligera y web novel alimentan la tabla de capítulos y la galería. */
const principales = [
  { origen: "LN", arcos: colecciones.novela_ligera },
  { origen: "WN", arcos: colecciones.web_novel },
];

export const listarCapitulos = () =>
  principales.flatMap(({ origen, arcos }) =>
    arcos.flatMap((arco) => {
      const tipo = arco.tipo.charAt(0).toUpperCase() + arco.tipo.slice(1).replace("_", " ");
      return (arco.volumenes_detalle ?? []).flatMap((v) =>
        (v.capitulos ?? []).map((nombre) => ({
          nombre,
          volumen: v.volumen,
          arco: arco.nombre,
          tipo: `${origen} - ${tipo}`,
          url: rutaDetalle(arco),
          busqueda: [nombre, arco.nombre, arco.tipo, v.volumen, origen].join("|").toLowerCase(),
        })),
      );
    }),
  );

export const listarGaleria = () =>
  principales.flatMap(({ origen, arcos }) =>
    arcos.flatMap((arco) => {
      const base = [arco.nombre, arco.titulo, origen];
      const grupos = [
        ...(arco.imagenes ?? []).map((img) => ({ img, extra: [] as string[] })),
        ...(arco.volumenes_detalle ?? []).flatMap((v) => (v.imagenes ?? []).map((img) => ({ img, extra: [v.volumen] }))),
      ];
      return grupos.flatMap(({ img, extra }) => {
        const busqueda = [...base, ...extra, ...(img.tags ?? [])].join(" ").toLowerCase();
        return urls([img]).map((src) => ({ src, alt: (img.tags ?? []).join(", "), busqueda }));
      });
    }),
  );
