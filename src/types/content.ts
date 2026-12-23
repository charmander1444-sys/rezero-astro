export type Tipo = "novela_ligera" | "web_novel" | "tanpenshuu";

export interface Imagen { src: string | string[]; tags?: string[] }
export interface Volumen { volumen: string; driveId?: string; imagenes?: Imagen[]; capitulos?: string[] }
export interface Arco {
  id: number;
  tipo: Tipo;
  nombre: string;
  titulo: string;
  volumenes?: string;
  imagenes?: Imagen[];
  scans?: { nombre: string; link: string }[];
  volumenes_detalle?: Volumen[];
}
