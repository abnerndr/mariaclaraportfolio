export type Contact = { whatsapp: string; instagram: string; email: string };

export type ContactLink = {
  kind: 'whatsapp' | 'instagram' | 'email';
  label: string;
  href: string;
};

/** Monta só os links de contato que têm dado preenchido. */
export function contactLinks({ whatsapp, instagram, email }: Contact): ContactLink[] {
  const links: ContactLink[] = [];

  const digits = whatsapp.replace(/\D/g, '').replace(/^0+/, '');
  // DDD + número tem 10 ou 11 dígitos; acima disso o código do país já veio junto.
  // Com menos de 10 falta o DDD e o link não funcionaria.
  if (digits.length >= 10) {
    const number = digits.length <= 11 ? `55${digits}` : digits;
    links.push({ kind: 'whatsapp', label: 'WhatsApp', href: `https://wa.me/${number}` });
  }

  // Aceita @perfil, perfil ou o endereço completo copiado do navegador.
  const handle = instagram
    .trim()
    .replace(/^(https?:\/\/)?(www\.)?instagram\.com\//i, '')
    .replace(/^@/, '')
    .replace(/[/?#].*$/, '');
  if (handle) {
    links.push({ kind: 'instagram', label: 'Instagram', href: `https://instagram.com/${handle}` });
  }

  const address = email.trim();
  if (address) links.push({ kind: 'email', label: 'E-mail', href: `mailto:${address}` });

  return links;
}
