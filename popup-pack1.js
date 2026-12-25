/* Pop up promo Pack 1 - archivo unico para todas las paginas.
   Subilo a la raiz del repo LandingPacks como popup-pack1.js */
(function () {
  // ===== CONFIG: lo unico que tocas cada mes =====
  var CONFIG = {
    mes: "diciembre",               // texto que ve la persona
    hasta: "2026-12-31",            // ultimo dia de la promo (despues se oculta solo)
    lugaresTotales: 5,              // lugares con seguimiento cada 15 dias
    lugaresTomados: 0,              // actualizalo a mano cuando alguien compre
    urlLanding: "https://hugo85ar.github.io/LandingPacks/promoPack1",
    urlCuotas: "https://checkout.dodopayments.com/buy/pdt_0NlldeoXG6v18dWVqQqe9?quantity=1",
    diasSinVolver: 7,               // si lo cierra, no vuelve a aparecer por X dias
    demoraSegundos: 8               // tarda X segundos en aparecer
  };

  try {
    // 1) Vencida la promo, no se muestra
    var d = new Date();
    var hoy = d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
    if (hoy > CONFIG.hasta) return;

    // 2) No mostrarlo en la propia pagina de la promo
    if (location.pathname.indexOf("promoPack1") !== -1) return;

    // 3) Si ya lo cerro hace poco, no insistir
    var KEY = "pack1PopupCerrado";
    var ultimo = Number(localStorage.getItem(KEY) || 0);
    if (ultimo && Date.now() - ultimo < CONFIG.diasSinVolver * 86400000) return;
  } catch (e) { /* localStorage bloqueado: seguimos igual */ }

  function recordarCierre() {
    try { localStorage.setItem("pack1PopupCerrado", String(Date.now())); } catch (e) {}
  }

  function mostrar() {
    var total = CONFIG.lugaresTotales;
    var tomados = Math.min(total, Math.max(0, CONFIG.lugaresTomados));
    var quedan = total - tomados;
    var puntos = "";
    for (var i = 0; i < total; i++) {
      puntos += '<span style="display:inline-block;width:12px;height:12px;border-radius:50%;margin:0 3px;background:' + (i < tomados ? '#C93A2E' : '#D9D9D9') + ';"></span>';
    }
    var textoCupo =
      '<span style="display:block;font-size:13px;font-weight:700;">Premio para los primeros ' + total + ' alumnos que ingresan cada mes</span>' +
      '<span style="display:block;margin:4px 0 8px;font-size:12px;font-weight:400;color:#444;">Seguimiento cercano cada 15 días durante ' + CONFIG.mes + '.</span>' +
      '<span style="display:block;margin-bottom:6px;">' + puntos + '</span>' +
      (quedan > 0
        ? '<span style="display:block;font-size:15px;font-weight:800;">Lugares ocupados: ' + tomados + '/' + total + '</span>'
        : '<span style="display:block;font-size:15px;font-weight:800;">Lugares completos: ' + total + '/' + total + '. Se abren de nuevo el mes que viene.</span>');

    var landing = CONFIG.urlLanding + "?utm_source=popup&utm_medium=web&utm_campaign=promoPack1";

    var fondo = document.createElement("div");
    fondo.id = "pack1-popup";
    fondo.setAttribute("role", "dialog");
    fondo.setAttribute("aria-modal", "true");
    fondo.setAttribute("aria-label", "Promo Pack 1");
    fondo.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;";

    fondo.innerHTML =
      '<div style="position:relative;background:#fff;color:#111;max-width:420px;width:100%;padding:28px 24px 20px;border-radius:20px;text-align:center;font-family:Arial,sans-serif;line-height:1.4;box-sizing:border-box;">' +
        '<button type="button" data-cerrar aria-label="Cerrar" style="position:absolute;top:8px;right:12px;background:none;border:none;font-size:26px;line-height:1;color:#666;cursor:pointer;">&times;</button>' +
        '<p style="margin:0 0 6px;font-size:12px;font-weight:800;letter-spacing:.08em;color:#C93A2E;">PROMO ' + CONFIG.mes.toUpperCase() + '</p>' +
        '<p style="margin:0 0 10px;font-size:20px;font-weight:800;">Pack 1: investigación de mercado + tu página web</p>' +
        '<p style="margin:0 0 4px;font-size:15px;">2 cursos en 6 cuotas de 50 USD</p>' +
        '<p style="margin:0 0 14px;font-size:13px;color:#666;">Total 300 USD en cuotas (precio normal 550 USD). Al contado, 275 USD.</p>' +
        '<p style="margin:0 0 16px;font-size:14px;background:#FFF3D9;border-radius:12px;padding:10px;"><strong>' + textoCupo + '</strong></p>' +
        '<a href="' + landing + '" data-cta style="display:block;background:#18A85A;color:#fff;padding:14px;border-radius:999px;font-weight:800;text-decoration:none;">VER LA PROMO</a>' +
        '<a href="' + CONFIG.urlCuotas + '" target="_blank" rel="noopener" data-cta style="display:block;margin-top:12px;font-size:13px;color:#111;text-decoration:underline;">Prefiero pagar directo: 6 cuotas de 50 USD</a>' +
        '<button type="button" data-cerrar style="margin-top:12px;background:none;border:none;color:#666;cursor:pointer;font-size:13px;">Ahora no</button>' +
      '</div>';

    function cerrar() {
      recordarCierre();
      document.removeEventListener("keydown", alTeclear);
      if (fondo.parentNode) fondo.parentNode.removeChild(fondo);
    }
    function alTeclear(e) { if (e.key === "Escape") cerrar(); }

    fondo.addEventListener("click", function (e) {
      if (e.target === fondo || (e.target.hasAttribute && e.target.hasAttribute("data-cerrar"))) cerrar();
      else if (e.target.hasAttribute && e.target.hasAttribute("data-cta")) recordarCierre();
    });
    document.addEventListener("keydown", alTeclear);
    document.body.appendChild(fondo);
  }

  function iniciar() { setTimeout(mostrar, CONFIG.demoraSegundos * 1000); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
