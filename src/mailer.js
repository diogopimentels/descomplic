// Email de acesso via Resend (plano grátis). Textos do documento de 22/12/2026.
// A chave do Resend vem de variável de ambiente, nunca do código.

function firstName(name) {
  return name ? String(name).trim().split(/\s+/)[0] : null;
}

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

export function accessEmail({ name, link, supportUrl }) {
  const nome = firstName(name);
  const suporteTexto = supportUrl
    ? `Se tiver alguma dúvida, me chama no WhatsApp: ${supportUrl}`
    : "Se tiver alguma dúvida, me chama no WhatsApp.";
  const suporteHtml = supportUrl
    ? `<p>Se tiver alguma dúvida, <a href="${esc(supportUrl)}">me chama no WhatsApp</a>.</p>`
    : "<p>Se tiver alguma dúvida, me chama no WhatsApp.</p>";
  return {
    subject: "Seu acesso ao Descomplic chegou",
    text: [
      nome ? `Oi, ${nome}.` : "Oi.",
      "",
      "Seu acesso ao Descomplic está pronto.",
      "",
      "É só tocar no botão abaixo, criar sua senha e entrar. Esse link é só seu.",
      "",
      link,
      "",
      suporteTexto,
      "",
      "Nelly",
    ].join("\n"),
    html: `<p>${nome ? `Oi, ${nome}.` : "Oi."}</p>
<p>Seu acesso ao Descomplic está pronto.</p>
<p>É só tocar no botão abaixo, criar sua senha e entrar. Esse link é só seu.</p>
<p><a href="${link}" style="display:inline-block;background:#6c151e;color:#ffffff;padding:14px 22px;border-radius:10px;text-decoration:none;font-family:sans-serif">Criar minha senha e entrar</a></p>
<p>Se o botão não abrir, copia e cola este endereço no navegador:<br>${link}</p>
${suporteHtml}
<p>Nelly</p>`,
  };
}

export function resetEmail({ name, link }) {
  const nome = firstName(name);
  return {
    subject: "Criar outra senha no Descomplic",
    text: [
      nome ? `Oi, ${nome}.` : "Oi.",
      "",
      "Você pediu um link para criar outra senha no Descomplic. Ele vale por 1 hora.",
      "",
      link,
      "",
      "Se não foi você que pediu, ignora este email que sua senha continua a mesma.",
      "",
      "Nelly",
    ].join("\n"),
    html: `<p>${nome ? `Oi, ${nome}.` : "Oi."}</p>
<p>Você pediu um link para criar outra senha no Descomplic. Ele vale por 1 hora.</p>
<p><a href="${link}" style="display:inline-block;background:#6c151e;color:#ffffff;padding:14px 22px;border-radius:10px;text-decoration:none;font-family:sans-serif">Criar outra senha</a></p>
<p>Se o botão não abrir, copia e cola este endereço no navegador:<br>${link}</p>
<p>Se não foi você que pediu, ignora este email que sua senha continua a mesma.</p>
<p>Nelly</p>`,
  };
}

export class ResendMailer {
  constructor({ apiKey, from, supportUrl }) {
    this.apiKey = apiKey;
    this.from = from;
    this.supportUrl = supportUrl || null;
  }

  async send(to, { subject, text, html }) {
    if (!this.apiKey) throw new Error("RESEND_API_KEY não configurada");
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ from: this.from, to: [to], subject, text, html }),
    });
    if (!res.ok) throw new Error(`Resend respondeu ${res.status}`);
    return res.json();
  }

  sendAccessEmail({ to, name, link }) {
    return this.send(to, accessEmail({ name, link, supportUrl: this.supportUrl }));
  }

  sendResetEmail({ to, name, link }) {
    return this.send(to, resetEmail({ name, link }));
  }
}
