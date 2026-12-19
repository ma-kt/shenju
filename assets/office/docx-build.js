'use strict';
var zlib = require('zlib');

var CRC = (function () {
  var t = new Uint32Array(256);
  for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1); t[n] = c >>> 0; }
  return t;
})();
function crc32(buf) { var c = 0xFFFFFFFF; for (var i = 0; i < buf.length; i++) c = CRC[(c ^ buf[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }

function readZip(buf) {
  var eocd = -1;
  for (var i = buf.length - 22; i >= 0; i--) { if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break; } }
  if (eocd < 0) return null;
  var cdOff = buf.readUInt32LE(eocd + 16), cdSize = buf.readUInt32LE(eocd + 12);
  var entries = [], p = cdOff;
  while (p < cdOff + cdSize) {
    if (buf.readUInt32LE(p) !== 0x02014b50) break;
    var nameLen = buf.readUInt16LE(p + 28), extraLen = buf.readUInt16LE(p + 30), commentLen = buf.readUInt16LE(p + 32);
    entries.push({ name: buf.toString('utf8', p + 46, p + 46 + nameLen), compMethod: buf.readUInt16LE(p + 10), crc: buf.readUInt32LE(p + 16), compSize: buf.readUInt32LE(p + 20), uncompSize: buf.readUInt32LE(p + 24), localOff: buf.readUInt32LE(p + 42), cdRecordStart: p, cdRecordEnd: p + 46 + nameLen + extraLen + commentLen });
    p = p + 46 + nameLen + extraLen + commentLen;
  }
  return { entries: entries, cdOff: cdOff };
}
function sortedEntries(zip) { return zip.entries.slice().sort(function (a, b) { return a.localOff - b.localOff; }); }
function localEnd(buf, entry, sorted, cdOff) { var next = cdOff; for (var i = 0; i < sorted.length; i++) { if (sorted[i].localOff > entry.localOff && sorted[i].localOff < next) next = sorted[i].localOff; } return next; }
function entryData(buf, entry, sorted, cdOff) {
  var lh = entry.localOff, nameLen = buf.readUInt16LE(lh + 26), extraLen = buf.readUInt16LE(lh + 28);
  var dataStart = lh + 30 + nameLen + extraLen, end = localEnd(buf, entry, sorted, cdOff);
  var comp = buf.slice(dataStart, end).slice(0, entry.compSize);
  if (entry.compMethod === 0) return comp;
  if (entry.compMethod === 8) return zlib.inflateRawSync(comp);
  throw new Error('unsupported compression ' + entry.compMethod);
}
function xmlGet(buf, name) {
  var zip = readZip(buf); if (!zip) return null;
  var e = null; for (var i = 0; i < zip.entries.length; i++) { if (zip.entries[i].name === name) { e = zip.entries[i]; break; } }
  if (!e) return null;
  return entryData(buf, e, sortedEntries(zip), zip.cdOff).toString('utf8');
}
function rebuildZip(buf, replacements) {
  var zip = readZip(buf); if (!zip) return buf;
  var sorted = sortedEntries(zip), cdOff = zip.cdOff, entries = zip.entries;
  var chunks = [], pos = 0;
  var ne = entries.map(function (e) {
    var rep = replacements[e.name], block, crc, compSize, uncompSize, method;
    if (rep) {
      method = 0; uncompSize = rep.length; crc = crc32(rep); compSize = rep.length;
      var lh = Buffer.alloc(30); lh.writeUInt32LE(0x04034b50, 0); lh.writeUInt16LE(20, 4); lh.writeUInt16LE(0, 6); lh.writeUInt16LE(method, 8); lh.writeUInt32LE(crc, 14); lh.writeUInt32LE(compSize, 18); lh.writeUInt32LE(uncompSize, 22); lh.writeUInt16LE(Buffer.byteLength(e.name), 26); lh.writeUInt16LE(0, 28);
      block = Buffer.concat([lh, Buffer.from(e.name, 'utf8'), rep]);
    } else { var end = localEnd(buf, e, sorted, cdOff); block = buf.slice(e.localOff, end); crc = e.crc; compSize = e.compSize; uncompSize = e.uncompSize; method = e.compMethod; }
    var localOff = pos; chunks.push(block); pos += block.length;
    var o = Object.assign({}, e); o.localOff = localOff; o.crc = crc; o.compSize = compSize; o.uncompSize = uncompSize; o.compMethod = method; return o;
  });
  var cdStart = pos, cdChunks = [];
  for (var j = 0; j < ne.length; j++) { var e2 = ne[j]; var rec = Buffer.from(buf.slice(e2.cdRecordStart, e2.cdRecordEnd)); rec.writeUInt16LE(e2.compMethod, 10); rec.writeUInt32LE(e2.crc, 16); rec.writeUInt32LE(e2.compSize, 20); rec.writeUInt32LE(e2.uncompSize, 24); rec.writeUInt32LE(e2.localOff, 42); cdChunks.push(rec); }
  var cdBuf = Buffer.concat(cdChunks);
  var eocd = Buffer.alloc(22); eocd.writeUInt32LE(0x06054b50, 0); eocd.writeUInt16LE(entries.length, 8); eocd.writeUInt16LE(entries.length, 10); eocd.writeUInt32LE(cdBuf.length, 12); eocd.writeUInt32LE(cdStart, 16);
  return Buffer.concat(chunks.concat([cdBuf, eocd]));
}

function xmlEsc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]; }); }
function decEntities(s) { return String(s).replace(/&nbsp;/g, '\u00a0').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'"); }

var VOID = { br: 1, hr: 1, img: 1, input: 1, meta: 1, link: 1, area: 1, base: 1, col: 1, embed: 1, source: 1, track: 1, wbr: 1 };
function parseHtml(html) {
  var root = { tag: 'root', attrs: {}, children: [] };
  var stack = [root];
  var re = /<!--[\s\S]*?-->|(<\/?[a-zA-Z][a-zA-Z0-9]*\b[^>]*>)|([^<]+)/g, m;
  while ((m = re.exec(html)) !== null) {
    if (m[2]) {
      var text = decEntities(m[2]);
      if (text.length) top().children.push({ text: text });
    } else if (m[1]) {
      var tag = m[1];
      var closing = tag.charAt(1) === '/';
      var tm = tag.match(/^<\/?([a-zA-Z][a-zA-Z0-9]*)/);
      var name = tm ? tm[1].toLowerCase() : '';
      if (!name) continue;
      if (closing) {
        for (var si = stack.length - 1; si > 0; si--) { if (stack[si].tag === name) { stack.length = si; break; } }
      } else {
        var attrs = {};
        var am = tag.match(/\s([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*("([^"]*)"|'([^']*)')/g);
        if (am) am.forEach(function (a) { var p = a.match(/^\s*([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*("([^"]*)"|'([^']*)')/); if (p) attrs[p[1].toLowerCase()] = p[3] != null ? p[3] : p[4]; });
        var node = { tag: name, attrs: attrs, children: [] };
        top().children.push(node);
        if (!VOID[name]) stack.push(node);
      }
    }
  }
  function top() { return stack[stack.length - 1]; }
  return root;
}

function getStyle(node, prop) {
  if (!node || !node.attrs || !node.attrs.style) return '';
  var m = node.attrs.style.match(new RegExp('(?:^|;)\\s*' + prop + '\\s*:\\s*([^;]+)', 'i'));
  return m ? m[1].trim() : '';
}
function colorHex(s) {
  if (!s) return '';
  s = s.trim().toLowerCase();
  var h = s.match(/^#([0-9a-f]{6})$/); if (h) return h[1].toUpperCase();
  var h3 = s.match(/^#([0-9a-f])([0-9a-f])([0-9a-f])$/); if (h3) return (h3[1] + h3[1] + h3[2] + h3[2] + h3[3] + h3[3]).toUpperCase();
  var rgb = s.match(/^rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/);
  if (rgb) return [rgb[1], rgb[2], rgb[3]].map(function (n) { var x = parseInt(n, 10).toString(16); return x.length < 2 ? '0' + x : x; }).join('').toUpperCase();
  return '';
}
function ptToHalfPt(s) {
  if (!s) return 0;
  var m = s.match(/([\d.]+)\s*pt/i); if (m) return Math.round(parseFloat(m[1]) * 2);
  var px = s.match(/([\d.]+)\s*px/i); if (px) return Math.round(parseFloat(px[1]) * 0.75 * 2);
  var named = { 'xx-small': 15, 'x-small': 18, 'small': 21, 'medium': 24, 'large': 27, 'x-large': 32, 'xx-large': 36 };
  return named[s.toLowerCase()] || 0;
}

function collectRuns(node, ctx, out) {
  if (!node) return;
  if (node.text != null) {
    if (node.text.length) {
      out.push({ text: node.text, ctx: Object.assign({}, ctx) });
    }
    return;
  }
  var tag = node.tag;
  var sub = Object.assign({}, ctx);
  var st = node.attrs.style || '';
  var fw = getStyle(node, 'font-weight'); if (fw && (parseInt(fw, 10) >= 700 || fw === 'bold')) sub.bold = true;
  if (tag === 'b' || tag === 'strong') sub.bold = true;
  var fi = getStyle(node, 'font-style'); if (fi === 'italic') sub.italic = true;
  if (tag === 'i' || tag === 'em') sub.italic = true;
  var td = getStyle(node, 'text-decoration') || '';
  if (/underline/.test(td) || tag === 'u') sub.underline = true;
  if (/line-through/.test(td) || tag === 's' || tag === 'strike' || tag === 'del') sub.strike = true;
  var col = colorHex(getStyle(node, 'color')); if (col) sub.color = col;
  var sz = ptToHalfPt(getStyle(node, 'font-size')); if (sz) sub.size = sz;
  var fam = getStyle(node, 'font-family'); if (fam) sub.font = fam.replace(/["']/g, '').split(',')[0].trim();
  var bg = colorHex(getStyle(node, 'background-color')); if (bg) sub.bg = bg;
  if (tag === 'br') { out.push({ br: true }); return; }
  for (var i = 0; i < node.children.length; i++) collectRuns(node.children[i], sub, out);
}

function rPrXml(ctx) {
  var p = '';
  if (ctx.font) p += '<w:rFonts w:ascii="' + xmlEsc(ctx.font) + '" w:hAnsi="' + xmlEsc(ctx.font) + '" w:eastAsia="' + xmlEsc(ctx.font) + '" w:cs="' + xmlEsc(ctx.font) + '"/>';
  if (ctx.bold) p += '<w:b/><w:bCs/>';
  if (ctx.italic) p += '<w:i/><w:iCs/>';
  if (ctx.underline) p += '<w:u w:val="single"/>';
  if (ctx.strike) p += '<w:strike/>';
  if (ctx.color) p += '<w:color w:val="' + ctx.color + '"/>';
  if (ctx.size) p += '<w:sz w:val="' + ctx.size + '"/><w:szCs w:val="' + ctx.size + '"/>';
  if (ctx.bg) p += '<w:shd w:val="clear" w:color="auto" w:fill="' + ctx.bg + '"/>';
  return p ? '<w:rPr>' + p + '</w:rPr>' : '';
}

function runsToXml(runs) {
  var out = '';
  for (var i = 0; i < runs.length; i++) {
    var r = runs[i];
    if (r.br) { out += '<w:r><w:br/></w:r>'; continue; }
    out += '<w:r>' + r.rPr + '<w:t xml:space="preserve">' + xmlEsc(r.text) + '</w:t></w:r>';
  }
  return out;
}

function alignOf(node) {
  var a = getStyle(node, 'text-align'); if (a) return a;
  var al = node.attrs.align; if (al) return al.toLowerCase();
  return '';
}
function lineSpacingOf(node) {
  var lh = getStyle(node, 'line-height'); if (!lh) return '';
  var n = parseFloat(lh); if (isNaN(n) || n <= 0) return '';
  return Math.round(n * 240);
}
function paraBgOf(node) { return colorHex(getStyle(node, 'background-color')); }
function paraBorderBottom(node) { var bd = getStyle(node, 'border-bottom') || getStyle(node, 'border'); return /\d/.test(bd); }

function paraPpr(node, extra) {
  var parts = [];
  if (extra && extra.pStyle) parts.push('<w:pStyle w:val="' + extra.pStyle + '"/>');
  var al = alignOf(node); if (al) parts.push('<w:jc w:val="' + al + '"/>');
  var ls = lineSpacingOf(node); if (ls) parts.push('<w:spacing w:line="' + ls + '" w:lineRule="auto"/>');
  if (extra && extra.before) parts.push('<w:spacing w:before="' + extra.before + '" w:after="' + (extra.after || 0) + '"/>');
  var bg = paraBgOf(node); if (bg) parts.push('<w:shd w:val="clear" w:color="auto" w:fill="' + bg + '"/>');
  if (extra && extra.borderBottom) parts.push('<w:pBdr><w:bottom w:val="single" w:sz="6" w:space="1" w:color="auto"/></w:pBdr>');
  if (extra && extra.ind) parts.push(extra.ind);
  return parts.length ? '<w:pPr>' + parts.join('') + '</w:pPr>' : '';
}

function paraXml(node, extra) {
  var runs = [];
  collectRuns(node, {}, runs);
  runs = runs.map(function (r) { return r.br ? r : { text: r.text, rPr: rPrXml(r.ctx) }; });
  return '<w:p>' + paraPpr(node, extra) + runsToXml(runs) + '</w:p>';
}

function headingSize(tag) {
  return { h1: 44, h2: 36, h3: 32, h4: 28, h5: 26, h6: 24 }[tag] || 0;
}
function headingPara(node) {
  var sz = headingSize(node.tag);
  var runs = [];
  collectRuns(node, { bold: true, size: sz }, runs);
  runs = runs.map(function (r) { return r.br ? r : { text: r.text, rPr: rPrXml(r.ctx) }; });
  var before = { h1: 240, h2: 200, h3: 160, h4: 120 }[node.tag] || 120;
  return '<w:p>' + paraPpr(node, { before: before, after: 100 }) + runsToXml(runs) + '</w:p>';
}

function listPara(node, marker, ord) {
  var runs = [];
  collectRuns(node, {}, runs);
  runs = runs.map(function (r) { return r.br ? r : { text: r.text, rPr: rPrXml(r.ctx) }; });
  var prefix = marker ? '<w:r><w:t xml:space="preserve">' + xmlEsc(marker) + ' </w:t></w:r>' : '';
  var ind = '<w:ind w:left="720" w:hanging="360"/>';
  return '<w:p>' + paraPpr(node, { ind: ind }) + prefix + runsToXml(runs) + '</w:p>';
}

function tableXml(node) {
  var rows = node.children.filter(function (c) { return c.tag === 'tr'; });
  if (!rows.length) return '';
  var ncol = 0; rows.forEach(function (tr) { var cs = tr.children.filter(function (c) { return c.tag === 'td' || c.tag === 'th'; }); if (cs.length > ncol) ncol = cs.length; });
  if (!ncol) ncol = 1;
  var grid = '<w:tblGrid>' + new Array(ncol + 1).join('<w:gridCol w:w="1800"/>') + '</w:tblGrid>';
  var body = '';
  rows.forEach(function (tr) {
    var cells = tr.children.filter(function (c) { return c.tag === 'td' || c.tag === 'th'; });
    var row = '';
    cells.forEach(function (c) {
      var runs = [];
      collectRuns(c, {}, runs);
      runs = runs.map(function (r) { return r.br ? r : { text: r.text, rPr: rPrXml(r.ctx) }; });
      row += '<w:tc><w:tcPr><w:tcW w:w="1800" w:type="dxa"/></w:tcPr>' + (runs.length ? '<w:p>' + runsToXml(runs) + '</w:p>' : '<w:p/>') + '</w:tc>';
    });
    body += '<w:tr>' + row + '</w:tr>';
  });
  return '<w:tbl><w:tblPr><w:tblBorders><w:top w:val="single" w:sz="4" w:space="0" w:color="auto"/><w:left w:val="single" w:sz="4" w:space="0" w:color="auto"/><w:bottom w:val="single" w:sz="4" w:space="0" w:color="auto"/><w:right w:val="single" w:sz="4" w:space="0" w:color="auto"/><w:insideH w:val="single" w:sz="4" w:space="0" w:color="auto"/><w:insideV w:val="single" w:sz="4" w:space="0" w:color="auto"/></w:tblBorders></w:tblPr>' + grid + body + '</w:tbl>';
}

function render(node) {
  var out = '';
  for (var i = 0; i < node.children.length; i++) {
    var c = node.children[i];
    if (c.text != null) { if (c.text.trim().length) out += '<w:p><w:r><w:t xml:space="preserve">' + xmlEsc(c.text) + '</w:t></w:r></w:p>'; continue; }
    var t = c.tag;
    if (t === 'p' || t === 'div') out += paraXml(c, paraBorderBottom(c) ? { borderBottom: true } : null);
    else if (/^h[1-6]$/.test(t)) out += headingPara(c);
    else if (t === 'blockquote') out += paraXml(c, { ind: '<w:ind w:left="720"/>' });
    else if (t === 'ul') { c.children.filter(function (x) { return x.tag === 'li'; }).forEach(function (li) { out += listPara(li, '•', null); }); }
    else if (t === 'ol') { var idx = 1; c.children.filter(function (x) { return x.tag === 'li'; }).forEach(function (li) { out += listPara(li, (idx++) + '.', null); }); }
    else if (t === 'table') out += tableXml(c);
    else if (t === 'hr') out += '<w:p><w:pPr><w:pBdr><w:bottom w:val="single" w:sz="6" w:space="1" w:color="auto"/></w:pBdr></w:pPr></w:p>';
    else if (t === 'br') out += '<w:p/>';
    else if (t === 'span' || t === 'b' || t === 'strong' || t === 'i' || t === 'em' || t === 'u' || t === 's' || t === 'a') {
      var runs = []; collectRuns(c, {}, runs);
      if (runs.length) out += '<w:p>' + runsToXml(runs.map(function (r) { return r.br ? r : { text: r.text, rPr: rPrXml(r.ctx) }; })) + '</w:p>';
    }
    else { out += render(c); }
  }
  return out;
}

function htmlToDocx(html, baseDocx) {
  var tree = parseHtml(html || '');
  var bodyXml = render(tree);
  if (!bodyXml.trim()) bodyXml = '<w:p/>';
  var sectPr = '';
  var oldDoc = xmlGet(baseDocx, 'word/document.xml');
  if (oldDoc) { var sm = oldDoc.match(/<w:sectPr[\s\S]*?<\/w:sectPr>/); if (sm) sectPr = sm[0]; }
  if (!sectPr) sectPr = '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:left="1134" w:right="1134" w:top="1134" w:bottom="1134" w:header="0" w:footer="0" w:gutter="0"/></w:sectPr>';
  var doc = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><w:body>' + bodyXml + sectPr + '</w:body></w:document>';
  return rebuildZip(baseDocx, { 'word/document.xml': Buffer.from(doc, 'utf8') });
}

function escXml2(s) {
  return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
var lastTbl = null;
function docxToHtml(buf) {
  lastTbl = null;
  var xml = xmlGet(buf, 'word/document.xml');
  if (xml == null) return '<p></p>';
  var bm = xml.match(/<w:body[\s\S]*?<\/w:body>/);
  if (bm) xml = bm[0];
  var out = [];
  var trCells = null;
  var currentCell = null;
  var paraBuf = null;
  var paraRunStyle = {};
  var paraAlign = "";
  var paraStyle = "";
  var textBuf = "";
  var inText = false;
  function attrsVal(attrs, key) {
    var re = new RegExp(key + '="([^"]*)"');
    var m2 = re.exec(attrs);
    return m2 ? m2[1] : "";
  }
  function paraOut(s) { if (currentCell) currentCell.push(s); else out.push(s); }
  function pushText() {
    if (!textBuf) { textBuf = ""; return; }
    var t = textBuf;
    textBuf = "";
    if (paraBuf == null) return;
    var sty = [];
    if (paraRunStyle.bold) sty.push("font-weight:bold");
    if (paraRunStyle.italic) sty.push("font-style:italic");
    var deco = [];
    if (paraRunStyle.underline) deco.push("underline");
    if (paraRunStyle.strike) deco.push("line-through");
    if (deco.length) sty.push("text-decoration:" + deco.join(" "));
    if (paraRunStyle.color) sty.push("color:#" + paraRunStyle.color);
    if (paraRunStyle.size) sty.push("font-size:" + (paraRunStyle.size / 2) + "pt");
    paraBuf.push(sty.length ? '<span style="' + sty.join(";") + '">' + escXml2(t) + '</span>' : escXml2(t));
  }
  function flushPara() {
    if (paraBuf == null) return;
    var content = paraBuf.join("");
    paraBuf = null;
    if (!content) content = "<br>";
    var mh = /Heading([1-6])/.exec(paraStyle);
    if (mh) { paraOut("<h" + mh[1] + ">" + content + "</h" + mh[1] + ">"); paraStyle = ""; paraAlign = ""; return; }
    if (paraAlign && paraAlign !== "left") { paraOut('<p style="text-align:' + paraAlign + '">' + content + "</p>"); paraAlign = ""; return; }
    paraOut(content);
  }
  var re = /<(\/?)(w:)?([a-zA-Z]+)([^>]*?)(\/?)>/g;
  var lastIdx = 0;
  var m;
  while ((m = re.exec(xml)) !== null) {
    var between = xml.slice(lastIdx, m.index);
    lastIdx = m.index + m[0].length;
    if (between.length) {
      var bt = between.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'");
      if (inText) textBuf += bt;
      else if (paraBuf != null && bt.trim()) paraBuf.push(escXml2(bt));
    }
    var open = m[1] !== "/";
    var nm = m[3];
    var attrs = m[4] || "";
    var selfClose = m[5] === "/";
    if (!open) {
      if (nm === "t") { inText = false; pushText(); }
      else if (nm === "p") { flushPara(); }
      else if (nm === "tc") { flushPara(); currentCell = null; }
      else if (nm === "tr") { if (trCells) { tablePushRow(trCells); trCells = null; } }
      else if (nm === "tbl") { if (lastTbl) { lastTbl.unshift("<table>"); lastTbl.push("</table>"); out.push(lastTbl.join("")); lastTbl = null; } if (trCells) { tablePushRow(trCells); trCells = null; } }
      continue;
    }
    if (selfClose) {
      if (nm === "br") { if (paraBuf != null) paraBuf.push("<br>"); }
      else if (nm === "b") { paraRunStyle.bold = true; }
      else if (nm === "i") { paraRunStyle.italic = true; }
      else if (nm === "strike") { paraRunStyle.strike = true; }
      else if (nm === "u") { paraRunStyle.underline = true; }
      else if (nm === "color") { var cv = attrsVal(attrs, "w:val"); if (/^[0-9A-Fa-f]{6}$/.test(cv)) paraRunStyle.color = cv; }
      else if (nm === "sz" || nm === "szCs") { var sv = attrsVal(attrs, "w:val"); if (/^\d+$/.test(sv)) { var n = Number(sv); if (nm === "sz" || !paraRunStyle.size) paraRunStyle.size = n; } }
      else if (nm === "jc") { var jv = attrsVal(attrs, "w:val"); paraAlign = jv === "both" ? "justify" : jv; }
      else if (nm === "pStyle") { var pv = attrsVal(attrs, "w:val"); if (/^Heading[1-6]$/.test(pv)) paraStyle = pv; }
      continue;
    }
    if (nm === "p") { paraBuf = []; paraRunStyle = {}; paraAlign = ""; paraStyle = ""; }
    else if (nm === "pPr") { paraRunStyle = {}; paraAlign = ""; paraStyle = ""; }
    else if (nm === "rPr") { paraRunStyle = {}; }
    else if (nm === "t") { inText = true; textBuf = ""; }
    else if (nm === "tbl") { if (lastTbl) { out.push(lastTbl); lastTbl = null; } lastTbl = []; trCells = null; }
    else if (nm === "tr") { trCells = []; }
    else if (nm === "tc") { trCells.push([]); currentCell = trCells[trCells.length - 1]; }
  }
  if (trCells) tablePushRow(trCells);
  if (lastTbl) { lastTbl.unshift("<table>"); lastTbl.push("</table>"); out.push(lastTbl.join("")); lastTbl = null; }
  return out.join("\n") || "<p></p>";
}
function tablePushRow(cells) {
  if (!lastTbl || !cells) return;
  var tds = [];
  for (var i = 0; i < cells.length; i++) {
    var c = cells[i].join("");
    tds.push('<td style="border:1px solid #888;padding:4px">' + (c || "<br>") + "</td>");
  }
  lastTbl.push("<tr>" + tds.join("") + "</tr>");
}
function setXmlTag(xml, tag, val, rootEnd) {
  var v = val == null ? "" : String(val);
  var repl = new RegExp("<(" + tag + ")(\\s[^>]*?)?>[\\s\\S]*?</\\1>");
  if (repl.test(xml)) return xml.replace(repl, "<$1>" + escXml2(v) + "</$1>");
  var i = xml.indexOf(rootEnd);
  if (i >= 0) return xml.slice(0, i) + "<" + tag + ">" + escXml2(v) + "</" + tag + ">" + xml.slice(i);
  return xml;
}
function stampMeta(buf, meta) {
  var title = meta && meta.title != null ? String(meta.title) : "";
  var creator = meta && meta.creator != null ? String(meta.creator) : "访客";
  var repl = {};
  var core = xmlGet(buf, "docProps/core.xml");
  if (core != null) {
    core = setXmlTag(core, "dc:title", title, "</cp:coreProperties>");
    core = setXmlTag(core, "dc:creator", creator, "</cp:coreProperties>");
    core = setXmlTag(core, "cp:lastModifiedBy", creator, "</cp:coreProperties>");
    repl["docProps/core.xml"] = Buffer.from(core, "utf8");
  }
  var app = xmlGet(buf, "docProps/app.xml");
  if (app != null) {
    app = setXmlTag(app, "Application", "深聚办公", "</Properties>");
    app = setXmlTag(app, "AppVersion", "1.3.0", "</Properties>");
    repl["docProps/app.xml"] = Buffer.from(app, "utf8");
  }
  return rebuildZip(buf, repl);
}
module.exports = { htmlToDocx: htmlToDocx, parseHtml: parseHtml, xmlGet: xmlGet, rebuildZip: rebuildZip, docxToHtml: docxToHtml, stampMeta: stampMeta };
