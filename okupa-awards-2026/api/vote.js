/**
 * OKUPA AWARDS 2026 - Función serverless de Vercel: POST /api/vote
 * Recibe la boleta de un votante y la manda por mail usando Resend (https://resend.com).
 *
 * Variables de entorno (configurarlas en Vercel > Project > Settings > Environment Variables):
 *   RESEND_API_KEY     (obligatoria) API key de Resend, empieza con "re_".
 *   VOTES_EMAIL_TO     (obligatoria) Mail(s) que reciben las boletas, separados por coma.
 *                      Sin dominio propio verificado en Resend, solo puede ser el mail
 *                      con el que creaste la cuenta de Resend.
 *   VOTES_EMAIL_FROM   (opcional) Remitente. Por defecto "Okupa Awards <onboarding@resend.dev>".
 */

const MAX_TEXT = 200;
const MAX_VOTES = 50;

function escapeHtml(value) {
  return String(value == null ? "" : value)
    .slice(0, MAX_TEXT)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmailHtml(voterName, editionYear, timestamp, votes) {
  const rows = votes
    .map(
      v => `
      <tr>
        <td style="padding:10px 12px;border-bottom:1px solid #2a2a35;color:#d4af37;font-weight:bold;">${escapeHtml(v.categoryTitle)}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #2a2a35;color:#f1f1f1;">
          ${escapeHtml(v.nomineeName)}
          ${v.nomineeSubtitle ? `<span style="color:#9a9aa8;"> (${escapeHtml(v.nomineeSubtitle)})</span>` : ""}
        </td>
      </tr>`
    )
    .join("");

  return `
  <div style="font-family:Arial,Helvetica,sans-serif;background:#0d0d12;padding:24px;">
    <div style="max-width:600px;margin:0 auto;background:#15151d;border:1px solid #3a3220;border-radius:16px;overflow:hidden;">
      <div style="padding:20px 24px;border-bottom:1px solid #3a3220;">
        <h1 style="margin:0;color:#d4af37;font-size:22px;">🏆 Okupa Awards ${escapeHtml(editionYear)}</h1>
        <p style="margin:6px 0 0;color:#cfcfd8;font-size:15px;">Nueva boleta de <strong style="color:#fff;">${escapeHtml(voterName)}</strong></p>
        <p style="margin:4px 0 0;color:#8a8a98;font-size:12px;">${escapeHtml(timestamp)}</p>
      </div>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">${rows}</table>
    </div>
  </div>`;
}

function buildEmailText(voterName, editionYear, timestamp, votes) {
  const lines = votes.map(
    v => `- ${v.categoryTitle}: ${v.nomineeName}${v.nomineeSubtitle ? ` (${v.nomineeSubtitle})` : ""}`
  );
  return `Okupa Awards ${editionYear}\nBoleta de: ${voterName}\n${timestamp}\n\n${lines.join("\n")}`;
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Método no permitido" });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = (process.env.VOTES_EMAIL_TO || "")
    .split(",")
    .map(s => s.trim())
    .filter(Boolean);
  const from = process.env.VOTES_EMAIL_FROM || "Okupa Awards <onboarding@resend.dev>";

  if (!apiKey || to.length === 0) {
    console.error("Faltan RESEND_API_KEY o VOTES_EMAIL_TO en las variables de entorno.");
    return res.status(500).json({ error: "El envío por mail no está configurado" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: "JSON inválido" });
    }
  }

  const voterName = String((body && body.voterName) || "").trim().slice(0, MAX_TEXT);
  const votes = Array.isArray(body && body.votes) ? body.votes.slice(0, MAX_VOTES) : [];
  const editionYear = (body && body.editionYear) || new Date().getFullYear();
  const timestamp = new Date().toLocaleString("es-AR", { timeZone: "America/Argentina/Buenos_Aires" });

  if (!voterName || votes.length === 0) {
    return res.status(400).json({ error: "Falta el nombre del votante o los votos" });
  }

  const cleanVotes = votes.map(v => ({
    categoryTitle: String((v && v.categoryTitle) || "").slice(0, MAX_TEXT),
    nomineeName: String((v && v.nomineeName) || "").slice(0, MAX_TEXT),
    nomineeSubtitle: String((v && v.nomineeSubtitle) || "").slice(0, MAX_TEXT)
  }));

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from,
        to,
        subject: `🏆 Okupa Awards ${editionYear} - Voto de ${voterName}`,
        html: buildEmailHtml(voterName, editionYear, timestamp, cleanVotes),
        text: buildEmailText(voterName, editionYear, timestamp, cleanVotes)
      })
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error("Resend respondió con error:", response.status, detail);
      return res.status(502).json({ error: "No se pudo enviar el mail" });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Error enviando el mail:", err);
    return res.status(502).json({ error: "No se pudo enviar el mail" });
  }
};
