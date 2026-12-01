import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

// Toda la ayuda en un solo texto plano, para el chatbot de la landing (passix-ar/landing#41).
// Son ~110 KB: entra entera en un prompt, así que el bot no necesita buscador. Los links van
// absolutos porque el bot los cita desde otro dominio; con una ruta relativa darían 404 ahí.
// El orden y los bytes son siempre los mismos para el mismo contenido: si no, la caché de
// prompt del bot se invalidaría sin que la ayuda haya cambiado.
const SITE = 'https://docs.getpassix.com';

// La landing valida la primera línea para no tomar por ayuda una página de error.
const ENCABEZADO = 'Documentación de ayuda de Passix (docs.getpassix.com).';

const AVISOS: Record<string, string> = { note: 'Nota', tip: 'Consejo', caution: 'Cuidado' };

function limpiar(cuerpo: string): string {
  return cuerpo
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\]\(\/(?!\/)/g, `](${SITE}/`)
    .replace(/^:::(\w+)(?:\[(.*)\])?[ \t]*$/gm, (_, tipo: string, titulo?: string) => {
      const nombre = AVISOS[tipo] ?? tipo;
      return titulo ? `**${nombre} — ${titulo}:**` : `**${nombre}:**`;
    })
    .replace(/^:::[ \t]*$/gm, '')
    .replace(/[ \t]+$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export const GET: APIRoute = async () => {
  // index.mdx es la portada, con componentes de Starlight: no es ayuda.
  const entradas = (await getCollection('docs', (e) => e.id !== 'index' && !e.data.draft))
    .sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));

  // Un archivo vacío publicado dejaría al bot sin ayuda: mejor que el build falle.
  if (entradas.length === 0) throw new Error('llms-full.txt: no hay páginas de ayuda');

  const paginas = entradas.map((e) =>
    [`# ${e.data.title}`, `URL: ${SITE}/${e.id}/`, `Resumen: ${e.data.description ?? ''}`, '', limpiar(e.body ?? '')].join('\n'),
  );

  return new Response([ENCABEZADO, ...paginas].join('\n\n---\n\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
