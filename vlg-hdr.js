// Thawngs Locket Gold - header stripper
var H = $request.headers || {};
var kill = ["if-none-match","if-modified-since","x-revenuecat-etag","cache-control","pragma"];
for (var k in H) {
    if (kill.indexOf(k.toLowerCase()) > -1) delete H[k];
}
H["Cache-Control"] = "no-cache, no-store, max-age=0";
H["Pragma"] = "no-cache";
$done({ headers: H });
