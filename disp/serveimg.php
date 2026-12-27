<?php
// serveimg for Kale
// 11-08-2019 ejf
// The answer is shown inside index.php; do not let a browser guess its type.
header('Content-Type: text/html; charset=UTF-8');
header('X-Content-Type-Options: nosniff');
$filename = isset($_GET['file']) ? $_GET['file'] : '';
if (!is_string($filename) || !preg_match('|^[.][.]/png/kale_Page_[0-9]{3}[.]png$|D',$filename)) {
 http_response_code(400);
 exit("serveimg: unknown page");
}
//$target = $_GET['target'];
/*
     $pagein=$_GET['page'];
     if (!$pagein) {$pagein = $argv[1];}
     if (!$pagein) {$pagein='7';} // title page
     $page=7;
     if (preg_match('/^([0-9]+)$/',$pagein,$matches)) {
         $page=$matches[1];
     }
*/
if (preg_match('/Page_([0-9][0-9][0-9])/',$filename,$matches)) {
 $pagenum = intval($matches[1]);
}else {
 $pagenum = 0;
}
$pagemin = 1;
$pagemax = 736; //709;
if ($pagenum > $pagemin) {
 $page = $pagenum - 1;
 $page = sprintf("%03d",$page);
 $fileprev = $filename;
 $fileprev = preg_replace('/Page_[0-9][0-9][0-9]/',"Page_$page",$fileprev);
 #genDisplayFile("&lt;",$fileprev);
}else{
 $fileprev = '';
}
if ($pagenum < $pagemax) {
 $page = $pagenum + 1;
 $page = sprintf("%03d",$page);
 $filenext = $filename;
 $filenext = preg_replace('/Page_[0-9][0-9][0-9]/',"Page_$page",$filenext);
 #genDisplayFile("&gt;",$filenext);
}else{
 $filenext = '';
}

print "<div class=\"prevpage\">\n";
#print "<div id='pagenav'>\n";
genDisplayFile("&lt;",$fileprev);
genDisplayFile("&gt;",$filenext);
print "</div>\n";
print "<img src=\"" . htmlspecialchars($filename, ENT_QUOTES) . "\" />";
#echo "</body></html>";
exit;

function genDisplayFile($text,$file) {
 if ($file == '') {
  return;
 }
 $href ="serveimg.php?file=" . urlencode($file);
 $a = "<a class=\"nppage\" onclick=\"displaylink('" . $href . "');\"><span class='nppage1'>$text</span></a>";
 print "$a\n";
}

?>
