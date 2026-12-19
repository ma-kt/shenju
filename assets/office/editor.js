(function () {
  var paper, ribbon, toolbar, currentTab = "home";
  var onchange = null;
  var formatPainterOn = false;
  var savedRange = null;
  var marksVisible = false;

  var THEME_COLORS = ["#ffffff","#000000","#e7e6e6","#44546a","#4472c4","#ed7d31","#a5a5a5","#ffc000","#5b9bd5","#70ad47","#264478","#bf8f00","#954f72","#7f6000","#2e75b6","#1f4e78"];
  var STD_COLORS = ["#c00000","#f00","#ffc000","#ffff00","#92d050","#00b050","#00b0f0","#0070c0","#002060","#7030a0","#000","#fff","#808080","#bfbfbf","#f2f2f2"];
  var SIZE_OPTS = [["初号","42pt"],["小初","36pt"],["一号","26pt"],["小一","24pt"],["二号","22pt"],["小二","18pt"],["三号","16pt"],["小三","15pt"],["四号","14pt"],["小四","12pt"],["五号","10.5pt"],["小五","9pt"],["六号","7.5pt"],["小六","6.5pt"],["七号","5.5pt"],["八号","5pt"],["8","8pt"],["9","9pt"],["10","10pt"],["11","11pt"],["12","12pt"],["14","14pt"],["16","16pt"],["18","18pt"],["20","20pt"],["22","22pt"],["24","24pt"],["26","26pt"],["28","28pt"],["32","32pt"],["36","36pt"],["42","42pt"],["48","48pt"],["56","56pt"],["64","64pt"],["72","72pt"]];
  var FONT_OPTS = ["宋体","黑体","微软雅黑","楷体","仿宋","新宋体","隶书","幼圆","Arial","Times New Roman","Courier New","Verdana","Georgia","Calibri","Tahoma","Comic Sans MS"];
  var STYLES = [["正文","p"],["标题 1","h1"],["标题 2","h2"],["标题 3","h3"],["标题 4","h4"],["副标题","sh2"],["引用","bq"]];
  var LINE_OPTS = [["1.0",1],["1.15",1.15],["1.5",1.5],["2.0",2],["2.5",2.5],["3.0",3]];
  var PARAGRAPH_SHADING_COLORS = ["无","#fff2cc","#ffe699","#ffd966","#ffc000","#e2f0d9","#c6e0b4","#a9d18e","#deebf7","#bddeee","#9dc3e6","#fce4d6","#f8cbad","#d9d9d9","#f2f2f2"];

  function $(id){ return document.getElementById(id); }
  function ce(t){ return document.createElement(t); }
  function sel(){ return window.getSelection(); }

  function saveSel(){ if(!sel().rangeCount) return; savedRange = sel().getRangeAt(0).cloneRange(); }
  function restoreSel(){ if(savedRange){ var s=sel(); s.removeAllRanges(); s.addRange(savedRange); } paper.focus(); }

  function forEachTextNodeInRange(range, cb){
    var start = range.startContainer, end = range.endContainer;
    var nodes = [], walker = document.createTreeWalker(paper, NodeFilter.SHOW_TEXT, null);
    var n; while((n = walker.nextNode())){ nodes.push(n); }
    for(var i=0;i<nodes.length;i++){
      var tn = nodes[i];
      var r2 = document.createRange(); r2.selectNodeContents(tn);
      if(range.intersectsNode(tn)){
        var s=0, e=tn.length;
        if(tn===start) s=range.startOffset;
        if(tn===end) e=range.endOffset;
        cb(tn, s, e);
      }
    }
  }
  function wrapTextNode(tn, s, e, prop, val){
    if(e<=s) return;
    var range = document.createRange();
    range.setStart(tn, s); range.setEnd(tn, e);
    var span = ce("span");
    span.style[prop] = val;
    try { range.surroundContents(span); } catch(err){
      var frag = range.extractContents();
      span.appendChild(frag);
      range.insertNode(span);
    }
  }
  function applyInlineStyle(prop, val){
    var s = sel(); if(!s.rangeCount) return;
    var range = s.getRangeAt(0);
    if(range.collapsed){
      addPendingStyle(prop, val); return;
    }
    var ops = [];
    forEachTextNodeInRange(range, function(tn,a,b){ ops.push([tn,a,b]); });
    ops.forEach(function(o){ wrapTextNode(o[0],o[1],o[2],prop,val); });
  }
  var pendingStyles = {};
  function addPendingStyle(prop,val){ pendingStyles[prop]=val; }
  function flushPending(){
    var keys = Object.keys(pendingStyles);
    if(!keys.length) return;
    var s=sel(); if(!s.rangeCount) return;
    var range=s.getRangeAt(0);
    if(range.collapsed) return;
    keys.forEach(function(k){ applyInlineStyle(k, pendingStyles[k]); });
    pendingStyles = {};
  }

  function exec(cmd, val){ try{ document.execCommand(cmd, false, val || null); }catch(e){} refreshState(); dirty(); }
  function execToggle(cmd){ try{ document.execCommand(cmd, false, null); }catch(e){} refreshState(); dirty(); }
  function query(cmd){ try{ return document.queryCommandState(cmd); }catch(e){ return false; } }
  function dirty(){ if(onchange) onchange(); }

  function paperHtml(){ return paper.innerHTML; }
  function setPaperHtml(html){ paper.innerHTML = html || ""; }

  function curFontSize(){
    var n = selStartNode(); if(!n) return "";
    return resolveStyle(n, "fontSize");
  }
  function curFontFamily(){
    var n = selStartNode(); if(!n) return "";
    return resolveStyle(n, "fontFamily");
  }
  function resolveStyle(node, prop){
    while(node && node!==paper){
      if(node.nodeType===1){
        var v = node.style[prop];
        if(v) return v;
        var cs = window.getComputedStyle(node);
        if(cs[prop]) return cs[prop];
      }
      node = node.parentNode;
    }
    return "";
  }
  function selStartNode(){
    var s=sel(); if(!s.rangeCount) return null;
    var n=s.anchorNode; if(!n) return null;
    if(n.nodeType===3) n=n.parentNode;
    return n;
  }
  function selBlock(){
    var n=selStartNode(); while(n && n!==paper && n.parentNode!==paper){ n=n.parentNode; }
    return (n && n.parentNode===paper)?n:null;
  }
  function blockTag(n){ return n?n.tagName.toLowerCase():""; }
  function blockAlign(n){ if(!n) return ""; var a=n.style.textAlign || (n.getAttribute("align")||""); return a; }

  function refreshState(){
    var b=query("bold"), i=query("italic"), u=query("underline"), st=query("strikeThrough");
    setOn("oe-b",b); setOn("oe-i",i); setOn("oe-u",u); setOn("oe-strike",st);
    setOn("oe-ul", query("insertUnorderedList"));
    setOn("oe-ol", query("insertOrderedList"));
    var blk=selBlock(), tag=blockTag(blk), al=blockAlign(blk);
    setOn("oe-align-left", al==="left" || !al);
    setOn("oe-align-center", al==="center");
    setOn("oe-align-right", al==="right");
    setOn("oe-align-justify", al==="justify");
    var hsel=$("oe-headsize"); if(hsel){ var fs=curFontSize(); var matched=false; for(var k=0;k<SIZE_OPTS.length;k++){ if(SIZE_OPTS[k][1]===fs){ hsel.value=fs; matched=true; break; } } if(!matched) hsel.value=""; }
    var fsel=$("oe-font"); if(fsel){ var ff=curFontFamily(); fsel.value=ff; }
  }
  function setOn(id,v){ var el=$(id); if(el) el.classList.toggle("on", !!v); }

  function buildBtn(id, html, tip, cls){
    var b=ce("button"); b.type="button"; b.id=id; b.className="oe-btn"+(cls?" "+cls:""); b.title=tip; b.innerHTML=html; return b;
  }
  function group(label){
    var g=ce("div"); g.className="oe-group";
    var body=ce("div"); body.className="oe-group-body";
    var lab=ce("div"); lab.className="oe-group-label"; lab.textContent=label;
    g.appendChild(body); g.appendChild(lab); return {g:g,body:body};
  }

  function closePops(){ var ps=document.querySelectorAll(".oe-pop,.oe-float"); for(var i=0;i<ps.length;i++) ps[i].remove(); }
  document.addEventListener("mousedown", function(e){
    if(e.target.closest(".oe-pop")||e.target.closest(".oe-float")||e.target.closest("[data-pop]")) return;
    closePops();
  });

  function anchorPop(anchor, node){
    document.body.appendChild(node);
    var r=anchor.getBoundingClientRect();
    node.style.top=(r.bottom+window.scrollY+2)+"px";
    var left=r.left+window.scrollX;
    if(left+node.offsetWidth>window.innerWidth-8) left=window.innerWidth-node.offsetWidth-8;
    node.style.left=left+"px";
  }

  function colorPicker(anchor, apply, includeNone, noneLabel){
    var pop=ce("div"); pop.className="oe-pop colors";
    var row1=ce("div"); row1.className="oe-color-grid";
    THEME_COLORS.forEach(function(c){ var cell=ce("div"); cell.className="oe-color-cell"; cell.style.background=c; cell.title=c; cell.onclick=function(){ apply(c); closePops(); }; row1.appendChild(cell); });
    pop.appendChild(row1);
    var row2=ce("div"); row2.className="oe-color-grid"; row2.style.marginTop="4px";
    STD_COLORS.forEach(function(c){ var cell=ce("div"); cell.className="oe-color-cell"; cell.style.background=c; cell.title=c; cell.onclick=function(){ apply(c); closePops(); }; row2.appendChild(cell); });
    pop.appendChild(row2);
    var autoRow=ce("div"); autoRow.className="oe-color-row";
    autoRow.innerHTML='<span>自动</span><div class="oe-color-swatch" style="background:#000"></div>';
    autoRow.onclick=function(){ apply("#000000"); closePops(); };
    pop.appendChild(autoRow);
    if(includeNone){
      var noneRow=ce("div"); noneRow.className="oe-color-row";
      noneRow.innerHTML='<span>'+(noneLabel||"无颜色")+'</span><div class="oe-color-swatch" style="background:#fff;border:1px dashed #bbb"></div>';
      noneRow.onclick=function(){ apply("transparent"); closePops(); };
      pop.appendChild(noneRow);
    }
    anchorPop(anchor, pop);
  }

  function menuPop(anchor, items){
    var pop=ce("div"); pop.className="oe-pop oe-menu";
    items.forEach(function(it){
      var mi=ce("div"); mi.className="mi";
      mi.innerHTML='<span>'+it[0]+'</span>'+(it[2]?'<span class="k">'+it[2]+'</span>':'');
      mi.onclick=function(){ closePops(); if(it[1]) it[1](); };
      pop.appendChild(mi);
    });
    anchorPop(anchor, pop);
  }

  function buildTabs(){
    var tabs=ce("div"); tabs.id="oe-tabs";
    ["开始","插入","页面布局","引用","审阅","视图"].forEach(function(label,idx){
      var key=idx===0?"home":"other"+idx;
      var b=ce("button"); b.type="button"; b.className="oe-tab"+(idx===0?" active":""); b.textContent=label; b.dataset.tab=key;
      b.onclick=function(){ if(key!=="home"){ selectTab(key,label); } };
      tabs.appendChild(b);
    });
    return tabs;
  }
  function selectTab(key,label){
    currentTab=key;
    var btns=ribbon.querySelectorAll(".oe-tab");
    for(var i=0;i<btns.length;i++) btns[i].classList.toggle("active", btns[i].dataset.tab===key);
    toolbar.innerHTML="";
    if(key==="home") buildHomeToolbar();
    else {
      var ph=ce("div"); ph.className="oe-tab-placeholder"; ph.textContent="「"+label+"」选项卡开发中，敬请期待";
      toolbar.appendChild(ph);
    }
  }

  function buildHomeToolbar(){
    toolbar.innerHTML="";

    var cb=group("剪贴板");
    var paste=buildBtn("oe-paste",'<span class="ic">📋</span>粘贴',"粘贴 (Ctrl+V)","big");
    paste.onclick=function(){ doPaste(); };
    var split=ce("div"); split.className="oe-split"; split.title="粘贴选项";
    var painter=buildBtn("oe-painter",'<span class="ic">🎨</span>',"格式刷");
    painter.onclick=function(){ togglePainter(); };
    cb.body.appendChild(paste);
    var col=ce("div"); col.style.display="flex"; col.style.flexDirection="column"; col.style.gap="2px";
    col.appendChild(painter);
    var cut=buildBtn("oe-cut","✂","剪切 (Ctrl+X)"); cut.onclick=function(){ exec("cut"); };
    var copy=buildBtn("oe-copy","⎘","复制 (Ctrl+C)"); copy.onclick=function(){ exec("copy"); };
    col.appendChild(cut); col.appendChild(copy);
    cb.body.appendChild(col);
    toolbar.appendChild(cb.g);

    var ft=group("字体");
    var fsel=ce("select"); fsel.className="oe-select font"; fsel.id="oe-font"; fsel.title="字体";
    FONT_OPTS.forEach(function(f){ var o=ce("option"); o.value=f; o.textContent=f; fsel.appendChild(o); });
    fsel.onchange=function(){ applyFont(fsel.value); };
    var ssel=ce("select"); ssel.className="oe-select size"; ssel.id="oe-headsize"; ssel.title="字号";
    var so=ce("option"); so.value=""; so.textContent=""; ssel.appendChild(so);
    SIZE_OPTS.forEach(function(s){ var o=ce("option"); o.value=s[1]; o.textContent=s[0]; ssel.appendChild(o); });
    ssel.onchange=function(){ applyFontSize(ssel.value); };
    var gup=buildBtn("oe-grow","A+","增大字号"); gup.onclick=function(){ stepFont(1); };
    var gdn=buildBtn("oe-shrink","A−","减小字号"); gdn.onclick=function(){ stepFont(-1); };
    ft.body.appendChild(fsel); ft.body.appendChild(ssel); ft.body.appendChild(gup); ft.body.appendChild(gdn);
    var line2=ce("div"); line2.style.display="flex"; line2.style.alignItems="center"; line2.style.gap="2px";
    line2.appendChild(buildBtn("oe-b","<b>B</b>","加粗 (Ctrl+B)").addEventListener("click",function(){ execToggle("bold"); })||buildBtn("oe-b","<b>B</b>","加粗 (Ctrl+B)"));
    ft.body.parentNode;
    toolbar.appendChild(ft.g);
    setTimeout(1);
  }

  function btn(id, html, tip, fn){
    var b=buildBtn(id, html, tip); b.addEventListener("click", fn); return b;
  }

  function buildHomeToolbar2(){
    toolbar.innerHTML="";
    var cb=group("剪贴板");
    var paste=btn("oe-paste",'<span class="ic">📋</span><span>粘贴</span>',"粘贴 (Ctrl+V)",function(){ doPaste(); });
    paste.classList.add("big"); cb.body.appendChild(paste);
    var col=ce("div"); col.style.display="flex"; col.style.flexDirection="column"; col.style.gap="2px";
    col.appendChild(btn("oe-painter",'<span class="ic">🎨</span>',"格式刷 (Ctrl+Shift+C 复制 / Ctrl+Shift+V 应用)",function(){ togglePainter(); }));
    col.appendChild(btn("oe-cut","✂","剪切 (Ctrl+X)",function(){ exec("cut"); }));
    col.appendChild(btn("oe-copy","⎘","复制 (Ctrl+C)",function(){ exec("copy"); }));
    cb.body.appendChild(col);
    toolbar.appendChild(cb.g);

    var ft=group("字体");
    var fsel=ce("select"); fsel.className="oe-select font"; fsel.id="oe-font"; fsel.title="字体 (Ctrl+D)";
    FONT_OPTS.forEach(function(f){ var o=ce("option"); o.value=f; o.textContent=f; fsel.appendChild(o); });
    fsel.onchange=function(){ applyFont(fsel.value); };
    var ssel=ce("select"); ssel.className="oe-select size"; ssel.id="oe-headsize"; ssel.title="字号";
    var so=ce("option"); so.value=""; so.textContent=""; ssel.appendChild(so);
    SIZE_OPTS.forEach(function(s){ var o=ce("option"); o.value=s[1]; o.textContent=s[0]; ssel.appendChild(o); });
    ssel.onchange=function(){ applyFontSize(ssel.value); };
    var grow=btn("oe-grow","<b>A</b><span style=font-size:9px>+</span>","增大字号 (Ctrl+])",function(){ stepFont(1); });
    var shrink=btn("oe-shrink","<b>A</b><span style=font-size:9px>-</span>","减小字号 (Ctrl+[)",function(){ stepFont(-1); });
    var b=btn("oe-b","<b>B</b>","加粗 (Ctrl+B)",function(){ execToggle("bold"); });
    var i=btn("oe-i","<i>I</i>","倾斜 (Ctrl+I)",function(){ execToggle("italic"); });
    var u=btn("oe-u","<u>U</u>","下划线 (Ctrl+U)",function(){ execToggle("underline"); });
    var strike=btn("oe-strike","<s>abc</s>","删除线",function(){ execToggle("strikeThrough"); });
    var fcolor=ce("div"); fcolor.className="oe-btn"; fcolor.id="oe-fcolor"; fcolor.title="字体颜色"; fcolor.dataset.pop="1";
    fcolor.innerHTML='<span class="ic" style="position:relative">A<span style="position:absolute;left:1px;bottom:-1px;width:14px;height:3px;background:#c00;border-radius:1px"></span></span><span style="font-size:9px;color:#c00">▾</span>';
    fcolor.onclick=function(e){ e.stopPropagation(); colorPicker(fcolor, function(c){ applyFontColor(c); }); };
    var hcolor=ce("div"); hcolor.className="oe-btn"; hcolor.id="oe-hcolor"; hcolor.title="突出显示颜色"; hcolor.dataset.pop="1";
    hcolor.innerHTML='<span class="ic" style="position:relative;background:#ffe066;color:#000;padding:0 2px;border-radius:2px">笔</span><span style="font-size:9px">▾</span>';
    hcolor.onclick=function(e){ e.stopPropagation(); colorPicker(hcolor, function(c){ applyHighlight(c); }, true, "无颜色"); };
    var clear=btn("oe-clear",'<span class="ic" style="text-decoration:line-through">Aa</span>','清除格式 (Ctrl+空格)',function(){ exec("removeFormat"); refreshState(); dirty(); });
    var cbord=btn("oe-charborder",'A▭',"字符边框",function(){ toggleCharBorder(); });
    var cshade=btn("oe-charshade",'A▮',"字符底纹",function(){ toggleCharShade(); });
    ft.body.appendChild(fsel); ft.body.appendChild(ssel); ft.body.appendChild(grow); ft.body.appendChild(shrink);
    ft.body.appendChild(b); ft.body.appendChild(i); ft.body.appendChild(u); ft.body.appendChild(strike);
    ft.body.appendChild(fcolor); ft.body.appendChild(hcolor); ft.body.appendChild(clear); ft.body.appendChild(cbord); ft.body.appendChild(cshade);
    toolbar.appendChild(ft.g);

    var pg=group("段落");
    var ul=btn("oe-ul","☰","项目符号",function(){ execToggle("insertUnorderedList"); });
    var ol=btn("oe-ol","1.","编号",function(){ execToggle("insertOrderedList"); });
    var outdent=btn("oe-outdent","⇤","减少缩进量",function(){ exec("outdent"); });
    var indent=btn("oe-indent","⇥","增加缩进量",function(){ exec("indent"); });
    var marks=btn("oe-marks","¶","显示/隐藏编辑标记 (Ctrl+*)",function(){ toggleMarks(); });
    pg.body.appendChild(ul); pg.body.appendChild(ol); pg.body.appendChild(outdent); pg.body.appendChild(indent); pg.body.appendChild(marks);
    var row2=ce("div"); row2.style.display="flex"; row2.style.gap="2px"; row2.style.width="100%"; row2.style.justifyContent="flex-start";
    var al=btn("oe-align-left","⬅","左对齐 (Ctrl+L)",function(){ exec("justifyLeft"); refreshState(); });
    var ac=btn("oe-align-center","⬌","居中 (Ctrl+E)",function(){ exec("justifyCenter"); refreshState(); });
    var ar=btn("oe-align-right","➡","右对齐 (Ctrl+R)",function(){ exec("justifyRight"); refreshState(); });
    var aj=btn("oe-align-justify","☰","两端对齐 (Ctrl+J)",function(){ exec("justifyFull"); refreshState(); });
    var lineBtn=btn("oe-line","↕","行和段落间距",function(){ showLineMenu(oe_line_anchor()); });
    lineBtn.id="oe-line";
    var shadeBtn=btn("oe-shade","▓","底纹",function(){ showShadeMenu(oe_shade_anchor()); });
    shadeBtn.id="oe-shade";
    var borderBtn=btn("oe-border","▦","边框",function(){ showBorderMenu(oe_border_anchor()); });
    borderBtn.id="oe-border";
    row2.appendChild(al); row2.appendChild(ac); row2.appendChild(ar); row2.appendChild(aj);
    row2.appendChild(lineBtn); row2.appendChild(shadeBtn); row2.appendChild(borderBtn);
    pg.body.appendChild(row2);
    toolbar.appendChild(pg.g);

    var st=group("样式");
    STYLES.forEach(function(s){
      var sb=ce("button"); sb.type="button"; sb.className="oe-style"; sb.textContent=s[0]; sb.title=s[0];
      sb.onclick=function(){ applyStyleTag(s[1]); };
      st.body.appendChild(sb);
    });
    toolbar.appendChild(st.g);

    var ed=group("编辑");
    var find=btn("oe-find","🔍 查找","查找 (Ctrl+F)",function(){ showFind(false); });
    var repl=btn("oe-replace","🔁 替换","替换 (Ctrl+H)",function(){ showFind(true); });
    var selall=btn("oe-selall","▦ 选择","选择",function(){ showSelectMenu(oe_sel_anchor()); });
    selall.id="oe-selall";
    ed.body.appendChild(find); ed.body.appendChild(repl); ed.body.appendChild(selall);
    toolbar.appendChild(ed.g);
  }

  function oe_line_anchor(){ return $("oe-line"); }
  function oe_shade_anchor(){ return $("oe-shade"); }
  function oe_border_anchor(){ return $("oe-border"); }
  function oe_sel_anchor(){ return $("oe-selall"); }

  function showLineMenu(anchor){
    var items=LINE_OPTS.map(function(o){ return [o[0]+" 倍行距",function(){ applyLineHeight(o[1]); }]; });
    items.push(["行距选项…",function(){ alert("更多行距选项请在段落对话框中设置"); }]);
    menuPop(anchor, items);
  }
  function showShadeMenu(anchor){
    var pop=ce("div"); pop.className="oe-pop colors";
    var g=ce("div"); g.className="oe-color-grid";
    PARAGRAPH_SHADING_COLORS.forEach(function(c,idx){
      if(idx===0) return;
      var cell=ce("div"); cell.className="oe-color-cell"; cell.style.background=c; cell.title=c;
      cell.onclick=function(){ applyParaShading(c); closePops(); }; g.appendChild(cell);
    });
    pop.appendChild(g);
    var none=ce("div"); none.className="oe-color-row"; none.textContent="无填充色";
    none.onclick=function(){ applyParaShading("transparent"); closePops(); }; pop.appendChild(none);
    anchorPop(anchor, pop);
  }
  function showBorderMenu(anchor){
    var items=[
      ["上下左右框线",function(){ applyBorder("all"); }],
      ["无框线",function(){ applyBorder("none"); }],
      ["上框线",function(){ applyBorder("top"); }],
      ["下框线",function(){ applyBorder("bottom"); }],
      ["左框线",function(){ applyBorder("left"); }],
      ["右框线",function(){ applyBorder("right"); }],
      ["横线",function(){ insertHr(); }]
    ];
    menuPop(anchor, items);
  }
  function showSelectMenu(anchor){
    var items=[
      ["全选 (Ctrl+A)",function(){ exec("selectAll"); }],
      ["选择格式相似的文本",function(){ alert("请先选中文本，再执行该命令"); }]
    ];
    menuPop(anchor, items);
  }

  function applyFont(f){ if(f){ applyInlineStyle("fontFamily",f); dirty(); } refreshState(); }
  function applyFontSize(pt){ if(pt){ applyInlineStyle("fontSize",pt); dirty(); } }
  function stepFont(dir){
    var s=sel(); if(!s.rangeCount) return;
    var pt=parseFloat(curFontSize())||12;
    var steps=[8,9,10,11,12,14,16,18,20,22,24,26,28,32,36,42,48,56,64,72];
    var idx=0, min=Infinity;
    for(var i=0;i<steps.length;i++){ var d=Math.abs(steps[i]-pt); if(d<min){min=d;idx=i;} }
    if(dir>0) idx=Math.min(steps.length-1,idx+1); else idx=Math.max(0,idx-1);
    applyInlineStyle("fontSize",steps[idx]+"pt"); dirty();
  }
  function applyFontColor(c){ if(c==="transparent") c="#000000"; applyInlineStyle("color",c); dirty(); }
  function applyHighlight(c){ if(c==="transparent"){ clearHighlight(); } else { applyInlineStyle("backgroundColor",c); } dirty(); }
  function clearHighlight(){
    var s=sel(); if(!s.rangeCount) return;
    var range=s.getRangeAt(0);
    var spans=range.commonAncestorContainer;
    var arr=(spans.nodeType===1?spans.querySelectorAll("span"):[]);
    for(var i=0;i<arr.length;i++) arr[i].style.removeProperty("background-color");
    var n=selStartNode(); while(n && n!==paper){ if(n.tagName==="SPAN") n.style.removeProperty("background-color"); n=n.parentNode; }
  }
  function toggleCharBorder(){
    var s=sel(); if(!s.rangeCount||s.getRangeAt(0).collapsed){ addPendingStyle("border","1px solid #000"); return; }
    applyInlineStyle("border","1px solid #000"); dirty();
  }
  function toggleCharShade(){ applyHighlight("#bfbfbf"); }
  function applyLineHeight(v){ var blk=selBlock(); if(blk){ blk.style.lineHeight=v; dirty(); } }
  function applyParaShading(c){ var blk=selBlock(); if(blk){ if(c==="transparent") blk.style.removeProperty("background-color"); else blk.style.backgroundColor=c; dirty(); } }
  function applyBorder(kind){ var blk=selBlock(); if(!blk) return; if(kind==="none"){ blk.style.border=""; } else if(kind==="all"){ blk.style.border="1px solid #000"; } else { blk.style["border"+cap(kind)]="1px solid #000"; } dirty(); }
  function cap(s){ return s.charAt(0).toUpperCase()+s.slice(1); }
  function insertHr(){ exec("insertHorizontalRule"); dirty(); }
  function applyStyleTag(tag){
    var blk=selBlock(); if(!blk) return;
    var map={p:"p",h1:"h1",h2:"h2",h3:"h3",h4:"h4",sh2:"h2",bq:"blockquote"};
    var nt=map[tag]||"p";
    var neu=ce(nt); neu.innerHTML=blk.innerHTML;
    copyInlineStyle(blk, neu);
    blk.parentNode.replaceChild(neu, blk);
    dirty(); refreshState();
  }
  function copyInlineStyle(a,b){ ["textAlign","lineHeight"].forEach(function(p){ if(a.style[p]) b.style[p]=a.style[p]; }); }

  function toggleMarks(){
    marksVisible=!marksVisible;
    paper.classList.toggle("show-marks", marksVisible);
    setOn("oe-marks", marksVisible);
  }

  function togglePainter(){
    formatPainterOn=!formatPainterOn;
    setOn("oe-painter", formatPainterOn);
    if(formatPainterOn){ copyFormat(); paper.style.cursor="cell"; }
    else { paper.style.cursor=""; }
  }
  var painterStyle={};
  function copyFormat(){
    var s=sel(); if(!s.rangeCount) return;
    var n=selStartNode(); painterStyle={};
    ["fontFamily","fontSize","color","backgroundColor","fontWeight","fontStyle","textDecoration"].forEach(function(p){
      var v=resolveStyle(n,p); if(v) painterStyle[p]=v;
    });
  }
  function applyPainterAt(clientX,clientY){
    if(!formatPainterOn) return;
    saveSel();
    var range=document.caretRangeFromPoint?document.caretRangeFromPoint(clientX,clientY):null;
    if(!range){ try{ range=document.caretPositionFromPoint(clientX,clientY); if(range){var r=document.createRange(); r.setStart(range.offsetNode,range.offset); r.setEnd(range.offsetNode,range.offset); range=r;} }catch(e){} }
    if(range){ var s=sel(); s.removeAllRanges(); s.addRange(range); exec("selectAll"); Object.keys(painterStyle).forEach(function(k){ applyInlineStyle(k,painterStyle[k]); }); dirty(); }
    formatPainterOn=false; paper.style.cursor=""; setOn("oe-painter",false);
  }

  function doPaste(){
    paper.focus();
    if(navigator.clipboard && navigator.clipboard.readText){
      navigator.clipboard.readText().then(function(t){ exec("insertText",t); }).catch(function(){ try{ exec("paste"); }catch(e){ alert("请使用 Ctrl+V 粘贴"); } });
    } else { try{ exec("paste"); }catch(e){ alert("请使用 Ctrl+V 粘贴"); } }
  }

  function showFind(replace){
    saveSel();
    var f=ce("div"); f.className="oe-float";
    f.innerHTML='<div class="title">'+(replace?"替换":"查找")+'</div>'+
      '<div class="row"><span style="width:60px">查找内容</span><input type="text" id="oe-find-q" placeholder="输入要查找的文字" /></div>'+
      (replace?'<div class="row"><span style="width:60px">替换为</span><input type="text" id="oe-find-r" /></div>':'')+
      '<div class="count" id="oe-find-count"></div>'+
      '<div class="btns">'+(replace?'<button type="button" id="oe-repl-all">全部替换</button>':'')+
      '<button type="button" class="primary" id="oe-find-next">查找下一个</button>'+
      '<button type="button" id="oe-find-close">关闭</button></div>';
    document.body.appendChild(f);
    var r=$("office-ribbon")?{top:120,left:40}:{top:120,left:40};
    f.style.top=(window.scrollY+120)+"px"; f.style.left=(window.scrollX+Math.max(40,(window.innerWidth-420)/2))+"px";
    var q=$("oe-find-q"), cnt=$("oe-find-count");
    function countMatches(){
      if(!window.find) return 0;
      var n=0; restoreSel();
      try{ while(window.find(q.value, false, false, true)) n++; }catch(e){}
      return n;
    }
    $("oe-find-next").onclick=function(){
      if(!window.find){ alert("当前浏览器不支持查找，请用 Ctrl+F"); return; }
      if(!q.value) return;
      var found=window.find(q.value, false, false, true);
      if(!found){ sel().removeAllRanges(); restoreSel(); if(!window.find(q.value, false, false, true)){ alert("已搜索到文档末尾，未找到内容"); } }
    };
    if(replace){
      $("oe-repl-all").onclick=function(){
        if(!q.value) return;
        var rpl=$("oe-find-r").value;
        var html=paper.innerHTML;
        var re=new RegExp(q.value.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"g");
        paper.innerHTML=html.replace(re, rpl);
        dirty();
      };
    }
    $("oe-find-close").onclick=function(){ f.remove(); restoreSel(); };
    setTimeout(function(){ q.focus(); },50);
  }

  function init(opts){
    var host=opts.host;
    paper=ce("div"); paper.id="oe-paper"; paper.contentEditable="true";
    paper.spellcheck=true;
    var page=ce("div"); page.id="oe-page"; page.appendChild(paper);

    ribbon=ce("div"); ribbon.id="oe-ribbon";
    ribbon.appendChild(buildTabs());
    toolbar=ce("div"); toolbar.id="oe-toolbar";
    ribbon.appendChild(toolbar);
    buildHomeToolbar2();

    host.innerHTML="";
    host.appendChild(ribbon);
    host.appendChild(page);
    var style=ce("style"); style.textContent='#oe-paper.show-marks p::after{content:"¶";color:#aaa;margin-left:2px;opacity:.7}#oe-paper.show-marks li::after{content:"¶";color:#aaa;margin-left:2px;opacity:.7}#oe-paper.show-marks br{display:inline}';
    document.head.appendChild(style);

    document.execCommand("styleWithCSS", false, true);

    paper.addEventListener("input", function(){ flushPending(); dirty(); refreshState(); });
    paper.addEventListener("keyup", refreshState);
    paper.addEventListener("mouseup", function(){ refreshState(); if(formatPainterOn) applyPainterAt(0,0); });
    paper.addEventListener("click", function(e){ if(formatPainterOn){ e.preventDefault(); applyPainterAt(e.clientX,e.clientY); } });
    paper.addEventListener("blur", saveSel);

    paper.addEventListener("keydown", function(e){
      if((e.ctrlKey||e.metaKey)){
        var k=e.key.toLowerCase();
        if(k==="b"){ e.preventDefault(); execToggle("bold"); }
        else if(k==="i"){ e.preventDefault(); execToggle("italic"); }
        else if(k==="u"){ e.preventDefault(); execToggle("underline"); }
        else if(k==="e"){ e.preventDefault(); exec("justifyCenter"); refreshState(); }
        else if(k==="l"){ e.preventDefault(); exec("justifyLeft"); refreshState(); }
        else if(k==="r"){ e.preventDefault(); exec("justifyRight"); refreshState(); }
        else if(k==="j"){ e.preventDefault(); exec("justifyFull"); refreshState(); }
        else if(k==="f"){ e.preventDefault(); showFind(false); }
        else if(k==="h"){ e.preventDefault(); showFind(true); }
        else if(k==="]"){ e.preventDefault(); stepFont(1); }
        else if(k==="["){ e.preventDefault(); stepFont(-1); }
        else if(k===" "){ e.preventDefault(); exec("removeFormat"); refreshState(); }
        else if(e.shiftKey && k==="c"){ e.preventDefault(); copyFormat(); formatPainterOn=true; setOn("oe-painter",true); paper.style.cursor="cell"; }
        else if(e.shiftKey && k==="v"){ e.preventDefault(); if(formatPainterOn||Object.keys(painterStyle).length){ Object.keys(painterStyle).forEach(function(k2){ applyInlineStyle(k2,painterStyle[k2]); }); dirty(); } }
      }
    });

    onchange=opts.onchange;
    refreshState();
  }

  window.OE={ init:init, getHtml:paperHtml, setHtml:setPaperHtml, focus:function(){ paper&&paper.focus(); }, refresh:refreshState };
})();
