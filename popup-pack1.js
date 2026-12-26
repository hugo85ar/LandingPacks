/* Pop up promo Pack 1 - VERSION CORREGIDA v3
   Subilo como popup-pack1-v3.js y cambia el src en tus paginas.
   Cambio de esta version: sin repetir "Seguimiento cercano" 2 veces.
   Y la frase "Quedan X lugares" ya maneja singular / plural. */
(function () {

  var CONFIG = {
    mes: "diciembre",
    hasta: "2026-12-31",
    lugaresTotales: 5,
    lugaresTomados: 0,  // <-- ESTE es el unico numero que tocas: 0, 1, 2, 3, 4 o 5
    urlLanding: "https://hugo85ar.github.io/LandingPacks/promoPack1.html",
    diasSinVolver: 7,
    scrollParaMostrar: 0.6,
    demoraMaximaSegundos: 45
  };

  try {
    var d = new Date();
    var hoy = d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
    if (hoy > CONFIG.hasta) return;
    if (location.pathname.indexOf("promoPack1") !== -1) return;
    var KEY = "pack1PopupCerrado";
    var ultimo = Number(localStorage.getItem(KEY) || 0);
    if (ultimo && Date.now() - ultimo < CONFIG.diasSinVolver * 86400000) return;
  } catch (e) {}

  var yaMostrado = false;

  function recordarCierre() {
    try { localStorage.setItem("pack1PopupCerrado", String(Date.now())); } catch (e) {}
  }

  // ===== TEXTO DEL CUPO - CORREGIDO =====
  function textoCupo() {
    var total = CONFIG.lugaresTotales;
    var tomados = Math.min(total, Math.max(0, CONFIG.lugaresTomados));
    var quedan = total - tomados;

    // Linea 1: sin repetir "Seguimiento cercano"
    var titulo = '<span style="display:block;font-size:13px;font-weight:700;">Para los primeros ' + total + ' que entren en esta promo de diciembre</span>';
    // Linea 2: aca si va "Seguimiento cercano", una sola vez
    var detalle = '<span style="display:block;margin:4px 0 8px;font-size:12px;font-weight:400;color:#444;">Seguimiento cercano cada 15 días durante ' + CONFIG.mes + '.</span>';

    // Linea 3: esta es la que cambia con lugaresTomados
    var lineaQuedan = "";
    if (quedan > 1) {
      lineaQuedan = '<span style="display:block;font-size:15px;font-weight:800;">Quedan ' + quedan + ' lugares con seguimiento</span>';
    } else if (quedan === 1) {
      lineaQuedan = '<span style="display:block;font-size:15px;font-weight:800;">Queda 1 lugar con seguimiento</span>';
    } else {
      lineaQuedan = '<span style="display:block;font-size:15px;font-weight:800;">Lugares completos en esta promo.</span>';
    }

    // Puntos solo si ya entro alguien, para no mostrar 0/5
    if (tomados === 0) {
      return titulo + detalle + lineaQuedan;
    }

    var puntos = "";
    for (var i = 0; i < total; i++) {
      puntos += '<span style="display:inline-block;width:12px;height:12px;border-radius:50%;margin:0 3px;background:' + (i < tomados ? '#C93A2E' : '#D9D9D9') + ';"></span>';
    }
    return titulo + detalle + '<span style="display:block;margin-bottom:6px;">' + puntos + '</span>' + lineaQuedan;
  }

  function mostrar() {
    if (yaMostrado) return;
    yaMostrado = true;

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
        '<p style="margin:0 0 6px;font-size:12px;font-weight:800;letter-spacing:.08em;color:#C93A2E;">PROMO ' + CONFIG.mes.toUpperCase() + ' · HASTA EL 31 DE DICIEMBRE</p>' +
        '<p style="margin:0 0 10px;font-size:20px;font-weight:800;">Pack 1: investigación de mercado + tu página web</p>' +
        '<p style="margin:0 0 4px;font-size:15px;">2 cursos en 6 cuotas de 50 USD</p>' +
        '<p style="margin:0 0 4px;font-size:13px;color:#666;">Total 300 USD en cuotas (precio normal 550 USD). Al contado, 275 USD.</p>' +
        '<p style="margin:0 0 14px;font-size:12px;font-weight:700;color:#C93A2E;">Promo válida hasta el 31 de diciembre.</p>' +
        '<p style="margin:0 0 16px;font-size:14px;background:#FFF3D9;border-radius:12px;padding:10px;"><strong>' + textoCupo() + '</strong></p>' +
        '<a href="' + landing + '" data-cta style="display:block;background:#18A85A;color:#fff;padding:14px;border-radius:999px;font-weight:800;text-decoration:none;">VER LA PROMO</a>' +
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

  function alSalir(e) {
    if (e.clientY <= 10 && !e.relatedTarget) mostrar();
  }
  function alScrollear() {
    var alturaTotal = document.documentElement.scrollHeight - window.innerHeight;
    if (alturaTotal <= 0) return;
    var avance = window.scrollY / alturaTotal;
    if (avance >= CONFIG.scrollParaMostrar) mostrar();
  }
  function iniciar() {
    document.addEventListener("mouseout", alSalir);
    window.addEventListener("scroll", alScrollear, { passive: true });
    setTimeout(mostrar, CONFIG.demoraMaximaSegundos * 1000);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
