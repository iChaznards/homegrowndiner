// Makes images/home/share-card-2.jpg, the picture shown when someone shares the site's link. Run: node tools/share-card.js
const {chromium} = require("playwright"), path = require("path"), root = path.join(__dirname, "..");
const html = `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fredoka:wght@700&display=swap"><style>
body{margin:0;width:1200px;height:630px;overflow:hidden;background:url("file://${root}/images/home/straw-king-wide.jpg") 60% 88%/cover}
h1{position:absolute;left:44px;top:44px;margin:0;width:min-content;font:700 80px/.95 Fredoka,sans-serif;color:#fff3d0;-webkit-text-stroke:11px #3d2113;paint-order:stroke fill;text-shadow:0 5px 0 #3d2113}
</style><h1>Haybale Adventures</h1>`;
(async () => {
  const fs = require("fs"), tmp = path.join(require("os").tmpdir(), "share-card.html"); fs.writeFileSync(tmp, html);
  const b = await chromium.launch(), p = await b.newPage({viewport: {width: 1200, height: 630}});
  await p.goto("file://" + tmp); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  await p.screenshot({path: root + "/images/home/share-card-2.jpg", type: "jpeg", quality: 88}); await b.close();
})();
