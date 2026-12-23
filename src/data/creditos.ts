const redes = {
  facebook: { icono: "fa-facebook-f", titulo: "Facebook", color: "bg-[#3b5998]" },
  patreon: { icono: "fa-patreon", titulo: "Patreon", color: "bg-[#ff4500]" },
  twitter: { icono: "fa-x-twitter", titulo: "X (Twitter)", color: "bg-black border border-[#1da1f2]" },
  blogger: { icono: "fa-blogger-b", titulo: "Blog/Sitio Web", color: "bg-[#ff8c00]" },
  youtube: { icono: "fa-youtube", titulo: "YouTube", color: "bg-[#ff0000]" },
};
const red = (tipo: keyof typeof redes, url: string) => ({ ...redes[tipo], url });

export const creditos = [
  { nombre: "Re:chidna 2.0", rol: "Carpetas Drive/PDF", foto: "https://cdn.imgchest.com/files/9d01f1037d3f.jpg", borde: "border-[#3b5998]",
    redes: [red("facebook", "https://www.facebook.com/profile.php?id=100063801846154")] },
  { nombre: "Einherjar Project", rol: "Traduccion/Scan", foto: "https://cdn.imgchest.com/files/053a5774ba5d.jpg", borde: "border-[#ff4500]",
    redes: [red("facebook", "https://www.facebook.com/EinherjarProject/?locale=es_LA"), red("patreon", "https://www.patreon.com/einherjarproject/about?l=it"), red("twitter", "https://x.com/ehjrproject")] },
  { nombre: "Mundos Isekai", rol: "Traduccion/Scan", foto: "https://cdn.imgchest.com/files/20fadf97f483.jpg", borde: "border-[#ff0000]",
    redes: [red("blogger", "https://animecreators07.wixsite.com/mundosisekai/blog"), red("youtube", "https://www.youtube.com/channel/UCN9orPfQdEzMSs0pYRzP2-A")] },
  { nombre: "Traducciones Isekai", rol: "Traduccion/Scan", foto: "https://cdn.imgchest.com/files/13081aa1fa64.jpg", borde: "border-[#1da1f2]",
    redes: [red("blogger", "https://traduccionesisekai.blogspot.com/p/rezero-kara-hajimeru-isekai-seikatsu.html"), red("twitter", "https://x.com/traduisekai?lang=es")] },
];
