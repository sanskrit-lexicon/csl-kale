// scans/KALEScan/main.js
// The panes show HTML that comes from the PHP pages of this repository. Before
// it goes into the page, everything that can run code is removed (pattern:
// sanitizeEntryHtml in csl-apidev/app/app.js). The only handlers that are kept
// are the calls which those PHP pages write themselves; see SAFE_ONCLICK.
var BAD_ELEMENTS = 'script,style,iframe,frame,frameset,object,embed,applet,base,' +
  'link,meta,noscript,svg,math,template,form';
var URL_ATTRS = ['href','src','xlink:href','action','formaction','poster',
  'background','srcset'];
var SAFE_ONCLICK = /^displaylink1?\('(serveimg|index1)\.php\?file=[A-Za-z0-9_.\/%-]*'\);?$/;
function safeHtml(html) {
  var tpl = document.createElement('template');
  tpl.innerHTML = html;  // inert: no script runs and no image loads here
  var i, j, els, el, attrs, name, value;
  els = tpl.content.querySelectorAll(BAD_ELEMENTS);
  for (i = 0; i < els.length; i++) {
    if (els[i].parentNode) { els[i].parentNode.removeChild(els[i]); }
  }
  els = tpl.content.querySelectorAll('*');
  for (i = 0; i < els.length; i++) {
    el = els[i];
    attrs = Array.prototype.slice.call(el.attributes);
    for (j = 0; j < attrs.length; j++) {
      name = attrs[j].name.toLowerCase();
      value = attrs[j].value;
      if (name === 'onclick' && SAFE_ONCLICK.test(value)) { continue; }
      if (name.indexOf('on') === 0 || (URL_ATTRS.indexOf(name) !== -1 &&
          /^(javascript|vbscript|data):/i.test(value.replace(/[\s\x00-\x1f]+/g, '')))) {
        el.removeAttribute(attrs[j].name);
      }
    }
  }
  return tpl.innerHTML;
}
var requestActive=false;
var win_ls=null;
function loadFcn() {
 document.getElementById("rightpane").innerHTML = "";
 win_ls=null;
}
function displaylink (url) {
  request.open("GET", url, true);
  request.onreadystatechange = updatePage;
  request.send(null);
  requestActive=true;
  document.getElementById("rightpane").innerHTML = 
   '<p>working...</p>' ;

}

function updatePage() {
  if (request.readyState == 4) {
   requestActive=false;
   if (request.status == 200) {
    var response = request.responseText;
    var ansEl = document.getElementById("rightpane");
    ansEl.innerHTML = safeHtml(response);
    return;
  } else {
    alert("Error! Request status is " + request.status);
  }
 }
}
function displaylink1 (url) {
  request.open("GET", url, true);
  request.onreadystatechange = updatePage1;
  request.send(null);
  requestActive=true;
  document.getElementById("words1").innerHTML = 
   '<p>...</p>' ;

}
function updatePage1() {
  if (request.readyState == 4) {
   requestActive=false;
   if (request.status == 200) {
    var response = request.responseText;
    var ansEl = document.getElementById("words1");
    ansEl.innerHTML = safeHtml(response);
    return;
  } else {
    alert("Error! Request status is " + request.status);
  }
 }
}

function queryInputChar(e){
var keynum;
var keychar;
var numcheck;

if(window.event) // IE
{
keynum = e.keyCode;
}
else if(e.which) // Netscape/Firefox/Opera
{
keynum = e.which;
}
/*
if (keynum) {} else{
alert ("keynum = " + keynum);
}
*/
keychar = String.fromCharCode(keynum);
if ((keynum == 10) || (keynum == 13)) { // newline or return
 getWord();
 return (1 == 1);
}
return keychar;
}
