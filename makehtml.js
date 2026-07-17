const fs = require("fs");
let js = fs.readFileSync("bundle.js", "utf8").replace(/<\/script/gi, "<\\/script");
const html = `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, user-scalable=no">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="theme-color" content="#EFF4F2">
<title>Linger Longer</title>
<style>html,body,#root{height:100%;margin:0;padding:0}body{background:#EFF4F2;overscroll-behavior:none}</style>
</head>
<body>
<div id="root"></div>
<script>${js}</script>
</body>
</html>`;
fs.writeFileSync("linger-longer.html", html);
console.log("HTML geschrieben:", (html.length / 1024).toFixed(0) + " KB");
