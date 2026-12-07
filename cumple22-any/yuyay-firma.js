/* =====================================================================
   Firma clicable de Yuyay K'uychi — se incluye en TODAS las plantillas.
   Uso en cualquier página:
     1) En el pie, pon un enlace con el atributo data-yuyay-firma y el texto
        "Yuyay K'uychi" (por ejemplo dentro de "Con cariño, ...").
     2) Antes de cerrar el body, carga este archivo con una etiqueta script (src="yuyay-firma.js").
   Al tocar la firma se abre una tarjetita con tus enlaces de contacto.
   Solo editas ESTE archivo, en el bloque YUYAY, y cambia en todas las plantillas.
   ===================================================================== */
(function () {
  const YUYAY = {
    pagina:    '',   // ej. 'https://tu-usuario.github.io/yuyay-kuychi/'
    whatsapp:  '',   // solo números con código de país, ej. '51999999999'
    instagram: '',   // ej. 'https://instagram.com/yuyaykuychi'
    correo:    '',   // ej. 'hola@tucorreo.com'
    mensaje:   "Hola Yuyay K'uychi 💜 vi una tarjeta y quiero una igual para…"
  };

  const css = `
  .yk-bg{position:fixed;inset:0;z-index:90;display:none;align-items:center;justify-content:center;padding:18px;background:rgba(40,25,70,.62);backdrop-filter:blur(3px)}
  .yk-bg.on{display:flex}
  .yk-box{position:relative;width:min(100%,380px);padding:30px 24px 22px;border-radius:22px;text-align:center;color:#3d2a63;
    background:linear-gradient(#fffaf2,#f4ecff);border:2px solid #d9c6f5;box-shadow:0 18px 50px rgba(30,10,60,.45);font-family:Nunito,system-ui,sans-serif}
  .yk-box h3{margin:0 0 4px;font-family:Fraunces,Georgia,serif;font-size:26px;color:#5b2a6e}
  .yk-box p{margin:0 0 16px;font-size:15px;line-height:1.45}
  .yk-box a.yk-b,.yk-box button.yk-b{display:block;width:100%;margin:8px 0 0;padding:12px 14px;border:0;border-radius:999px;font:inherit;font-weight:800;font-size:15px;
    text-decoration:none;cursor:pointer;color:#fff;background:linear-gradient(135deg,#6b4bb5,#8e5bb8)}
  .yk-box a.yk-b.sec,.yk-box button.yk-b.sec{color:#5b2a6e;background:#ebdffb;border:1.5px solid #cdb6ef}
  .yk-box .yk-x{position:absolute;top:8px;right:10px;width:34px;height:34px;border:0;border-radius:50%;background:transparent;font-size:20px;color:#7d5fa6;cursor:pointer}
  .yk-box small{display:block;margin-top:14px;color:#8a76a8;font-size:12px}
  .yk-box :focus-visible{outline:3px solid #6b4bb5;outline-offset:2px}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const tel = YUYAY.whatsapp.replace(/\D/g, '');
  const btns = [];
  if (YUYAY.pagina)    btns.push(`<a class="yk-b" href="${YUYAY.pagina}" target="_blank" rel="noopener">Conocer Yuyay K'uychi</a>`);
  if (tel)             btns.push(`<a class="yk-b" href="https://wa.me/${tel}?text=${encodeURIComponent(YUYAY.mensaje)}" target="_blank" rel="noopener">Quiero una tarjeta así · WhatsApp</a>`);
  if (YUYAY.instagram) btns.push(`<a class="yk-b sec" href="${YUYAY.instagram}" target="_blank" rel="noopener">Instagram</a>`);
  if (YUYAY.correo)    btns.push(`<a class="yk-b sec" href="mailto:${YUYAY.correo}">${YUYAY.correo}</a>`);
  if (YUYAY.pagina)    btns.push(`<button class="yk-b sec" type="button" data-yk-copiar>Recomendar: copiar enlace</button>`);
  const sinDatos = !btns.length;

  const bg = document.createElement('div');
  bg.className = 'yk-bg'; bg.setAttribute('role', 'dialog'); bg.setAttribute('aria-modal', 'true'); bg.setAttribute('aria-label', "Yuyay K'uychi");
  bg.innerHTML = `<div class="yk-box"><button class="yk-x" type="button" aria-label="Cerrar">✕</button>
    <h3>Yuyay K'uychi</h3>
    <p>¿Te gustó esta tarjeta? Hacemos tarjetas virtuales y regalos con QR a tu medida, para guardar y revivir tus recuerdos.</p>
    ${btns.join('')}
    ${sinDatos ? '<small>Aquí irán tus enlaces de contacto. Agrégalos en yuyay-firma.js</small>' : '<small>Si te gustó, ¡recomiéndanos con quien quieras sorprender! 💜</small>'}</div>`;
  document.body.appendChild(bg);

  const abrir = (e) => { if (e) e.preventDefault(); bg.classList.add('on'); const f = bg.querySelector('a,button'); f && f.focus(); };
  const cerrar = () => bg.classList.remove('on');
  document.querySelectorAll('[data-yuyay-firma]').forEach(a => a.addEventListener('click', abrir));
  bg.addEventListener('click', e => { if (e.target === bg) cerrar(); });
  bg.querySelector('.yk-x').addEventListener('click', cerrar);
  addEventListener('keydown', e => { if (e.key === 'Escape') cerrar(); });
  const cp = bg.querySelector('[data-yk-copiar]');
  if (cp) cp.addEventListener('click', () => {
    const ok = () => { cp.textContent = '¡Enlace copiado! 💜'; };
    try { navigator.clipboard.writeText(YUYAY.pagina).then(ok, () => { cp.textContent = YUYAY.pagina; }); } catch (_) { cp.textContent = YUYAY.pagina; }
  });
})();
