// Thawngs Locket Gold - header stripper
// Script http-request: Xóa header cache/ETag để ép server trả dữ liệu mới (tránh 304)
var src = ($request && $request.headers) ? $request.headers : {};
var H = {};

var kill = [
  "if-none-match",
  "if-modified-since",
  "x-revenuecat-etag",
  "etag",
  "cache-control",
  "pragma"
];

var keys = Object.keys(src);
for (var i = 0; i < keys.length; i++) {
  var k = keys[i];
  if (kill.indexOf(k.toLowerCase()) === -1) {
    H[k] = src[k];
  }
}

H["Cache-Control"] = "no-cache, no-store, max-age=0";
H["Pragma"] = "no-cache";

$done({ headers: H });
