// Crea el libro EPUB con las lecciones. Se usa igual en la web y al generar el primer libro.
(function (root) {
const x = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const page = (t, body) => `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="es" xml:lang="es"><head><title>${x(t)}</title><link rel="stylesheet" type="text/css" href="s.css"/></head><body>${body}</body></html>`;
async function make(JSZip, careers, fecha, type) {
  // careers: [{n, lessons:[{id,t,n,ex,pro,pra,alt,q,say,src:{id:{t,w,k,u}}}]}]
  const z = new JSZip();
  z.file("mimetype", "application/epub+zip", { compression: "STORE" });
  z.file("META-INF/container.xml", `<?xml version="1.0"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="O/b.opf" media-type="application/oebps-package+xml"/></rootfiles></container>`);
  z.file("O/s.css", "body{line-height:1.5;margin:0 4%}h1{font-size:1.6em;line-height:1.15;margin:1.5em 0 .6em}h2{font-size:1.05em;margin:1.6em 0 .4em}p{margin:0 0 .8em}ol,ul{margin:0 0 1em;padding-left:1.3em}li{margin:0 0 .5em}.s{font-size:.82em}.cov{text-align:center;margin-top:30%}a{color:inherit}");
  const files = [], nav = [];
  const add = (id, t, body) => { files.push(id); z.file("O/" + id + ".xhtml", page(t, body)); };
  add("portada", "Universidad Permanente", `<div class="cov"><h1>Universidad Permanente</h1><p>Cuaderno de lecciones</p><p class="s">Fuentes consultadas el ${x(fecha)}</p></div>`);
  add("uso", "Cómo usar este libro", `<h1>Cómo usar este libro</h1><p>Lee aquí y haz las prácticas y los exámenes en la web, que es donde se guarda tu avance.</p><p>Cada número entre corchetes lleva a la fuente de esa frase. Los ejemplos son inventados para practicar y no llevan fuente.</p>`);
  nav.push({ id: "uso", t: "Cómo usar este libro", sub: [] });
  careers.forEach((c, ci) => {
    if (!c.lessons.length) return;
    const cid = "c" + ci, sub = [];
    add(cid, c.n, `<h1>${x(c.n)}</h1><ul>${c.lessons.map(l => `<li><a href="l-${x(l.id)}.xhtml">${x(l.t)}</a></li>`).join("")}</ul>`);
    c.lessons.forEach(l => {
      const ids = []; const num = k => { let i = ids.indexOf(k); if (i < 0) { ids.push(k); i = ids.length - 1; } return i + 1; };
      const ref = ks => ks.map(k => { const n = num(k); return `<a href="#f${n}"><sup>[${n}]</sup></a>`; }).join("");
      const notes = l.n.map(a => `<p>${x(a[0])} ${ref(a[1])}</p>`).join("");
      const pro = l.pro ? `<h2>Cómo lo piensa un experto</h2><p>${x(l.pro[0])} ${ref(l.pro[1] || [])}</p>` : "";
      const say = l.say ? `<h2>Dilo en voz alta</h2><ul>${l.say.map(s => `<li lang="en">${x(s)}</li>`).join("")}</ul>` : "";
      const body = `<h1>${x(l.t)}</h1>${notes}<h2>Ejemplo inventado</h2><p>${x(l.ex)}</p>${pro}<h2>Dicho de otra forma</h2><p>${x(l.alt)}</p>${say}<h2>Hazlo</h2><p>${x(l.pra.x)}</p><h2>Ponte a prueba</h2><ol>${l.q.map(q => `<li>${x(q.q)}</li>`).join("")}</ol><h2>Soluciones</h2><ol>${l.q.map(q => `<li>${x(q.o[q.a])}. ${x(q.e)}</li>`).join("")}</ol><h2>Fuentes</h2><ol class="s">${ids.map((k, i) => { const s = l.src[k]; return `<li id="f${i + 1}">${x(s.t)}. ${x(s.w)}. ${x(s.k)}. Consulta del ${x(l.fecha || fecha)}. <a href="${x(s.u)}">${x(s.u)}</a></li>`; }).join("")}</ol>`;
      add("l-" + l.id, l.t, body); sub.push({ id: "l-" + l.id, t: l.t });
    });
    nav.push({ id: cid, t: c.n, sub });
  });
  z.file("O/nav.xhtml", page("Índice", `<nav epub:type="toc" id="toc"><h1>Índice</h1><ol>${nav.map(n => `<li><a href="${n.id}.xhtml">${x(n.t)}</a>${n.sub.length ? `<ol>${n.sub.map(s => `<li><a href="${s.id}.xhtml">${x(s.t)}</a></li>`).join("")}</ol>` : ""}</li>`).join("")}</ol></nav>`));
  let o = 0; const np = (n, inner) => `<navPoint id="n${++o}" playOrder="${o}"><navLabel><text>${x(n.t)}</text></navLabel><content src="${n.id}.xhtml"/>${inner ? inner() : ""}</navPoint>`;
  const uid = "urn:universidad-permanente:" + Date.now();
  z.file("O/toc.ncx", `<?xml version="1.0" encoding="UTF-8"?><ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1"><head><meta name="dtb:uid" content="${uid}"/></head><docTitle><text>Universidad Permanente</text></docTitle><navMap>${nav.map(n => np(n, () => n.sub.map(s => np(s)).join(""))).join("")}</navMap></ncx>`);
  z.file("O/b.opf", `<?xml version="1.0" encoding="UTF-8"?><package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="id"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="id">${uid}</dc:identifier><dc:title>Universidad Permanente</dc:title><dc:language>es</dc:language><meta property="dcterms:modified">${new Date().toISOString().slice(0, 19)}Z</meta></metadata><manifest><item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/><item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/><item id="css" href="s.css" media-type="text/css"/>${files.map(f => `<item id="${f}" href="${f}.xhtml" media-type="application/xhtml+xml"/>`).join("")}</manifest><spine toc="ncx">${files.map(f => `<itemref idref="${f}"/>`).join("")}</spine></package>`);
  return z.generateAsync({ type: type || "blob", compression: "DEFLATE", mimeType: "application/epub+zip" });
}
if (typeof module !== "undefined" && module.exports) module.exports = { make }; else root.EPUB = { make };
})(typeof window !== "undefined" ? window : globalThis);
