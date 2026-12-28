import videoSizes from './video-sizes.json';

/**
 * Entrega vídeos em partes (HTTP Range / 206). O Safari, no iPhone e no Mac, exige isso para
 * tocar vídeo, e a hospedagem de arquivos estáticos da Cloudflare responde sempre o arquivo inteiro,
 * sem informar o tamanho. Por isso os tamanhos vêm de video-sizes.json.
 */
type Env = { ASSETS: { fetch(request: Request): Promise<Response> } };

// Existe no ambiente da Cloudflare: um TransformStream que informa o Content-Length.
declare const FixedLengthStream: new (length: number) => TransformStream<Uint8Array, Uint8Array>;

/** Início e fim pedidos, 'invalid' se fora do arquivo, ou null se não for um intervalo simples. */
function parseRange(header: string, size: number): { start: number; end: number } | 'invalid' | null {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!match || (!match[1] && !match[2])) return null;
  const [, from, to] = match;
  const start = from ? Number(from) : Math.max(0, size - Number(to));
  const end = from && to ? Math.min(Number(to), size - 1) : size - 1;
  if (start >= size) return 'invalid';
  return start > end ? null : { start, end };
}

async function copySlice(
  source: ReadableStream<Uint8Array>,
  target: WritableStream<Uint8Array>,
  start: number,
  length: number,
) {
  const reader = source.getReader();
  const writer = target.getWriter();
  let offset = 0;
  let left = length;
  try {
    while (left > 0) {
      const { done, value } = await reader.read();
      if (done) break;
      const from = Math.max(0, start - offset);
      offset += value.length;
      if (from >= value.length) continue;
      const part = value.subarray(from, from + left);
      left -= part.length;
      await writer.write(part);
    }
    await writer.close();
  } catch {
    // O navegador cancelou o pedido, o que é normal ao pular ou fechar o vídeo.
  } finally {
    await reader.cancel().catch(() => {});
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const range = request.headers.get('Range');
    if (!range || request.method !== 'GET') return env.ASSETS.fetch(request);

    const full = new Request(request);
    full.headers.delete('Range');
    const asset = await env.ASSETS.fetch(full);
    const size = (videoSizes as Record<string, number>)[new URL(request.url).pathname];
    const ifRange = request.headers.get('If-Range');
    if (asset.status !== 200 || !asset.body || !size) return asset;
    if (ifRange && ifRange !== asset.headers.get('ETag')) return asset;

    const slice = parseRange(range, size);
    if (!slice) return asset;
    if (slice === 'invalid') {
      await asset.body.cancel();
      return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
    }

    const length = slice.end - slice.start + 1;
    const headers = new Headers(asset.headers);
    headers.set('Accept-Ranges', 'bytes');
    headers.set('Content-Length', String(length));
    headers.set('Content-Range', `bytes ${slice.start}-${slice.end}/${size}`);
    // O arquivo todo segue direto; só um trecho precisa ser recortado aqui.
    if (length === size) return new Response(asset.body, { status: 206, headers });

    const { readable, writable } = new FixedLengthStream(length);
    void copySlice(asset.body, writable, slice.start, length);
    return new Response(readable, { status: 206, headers });
  },
};
