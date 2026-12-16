// Thawngs Locket Gold - RevenueCat Receipt Patcher (Fixed)
(function () {
  var status = ($response && $response.status === 304) ? 200 : ($response ? $response.status : 200);
  var srcHeaders = ($response && $response.headers) ? $response.headers : {};
  var headers = {};

  // Xóa các header cache/ETag để tránh SDK lưu trạng thái cũ
  var dropHeaders = ["etag", "x-revenuecat-etag", "cache-control", "alt-svc"];
  var hKeys = Object.keys(srcHeaders);
  for (var i = 0; i < hKeys.length; i++) {
    var hk = hKeys[i];
    if (dropHeaders.indexOf(hk.toLowerCase()) === -1) {
      headers[hk] = srcHeaders[hk];
    }
  }
  headers["Cache-Control"] = "no-cache, no-store, max-age=0";

  var obj = {};
  try {
    obj = JSON.parse(($response && $response.body) ? $response.body : "{}") || {};
  } catch (e) {
    obj = {};
  }

  var nowMs = Date.now();
  var nowIso = new Date(nowMs).toISOString().replace(/\.\d{3}Z$/, "Z");
  var FAR = "2099-12-31T23:59:59Z";
  var PAST = "2026-12-16T00:00:00Z";
  var TXID = "2000001108724193";

  // Đảm bảo luôn có mốc thời gian chuẩn của RevenueCat
  obj.request_date = obj.request_date || nowIso;
  obj.request_date_ms = obj.request_date_ms || nowMs;

  var s = obj.subscriber = (obj.subscriber && typeof obj.subscriber === "object") ? obj.subscriber : {};
  s.subscriptions = (s.subscriptions && typeof s.subscriptions === "object") ? s.subscriptions : {};
  s.non_subscriptions = (s.non_subscriptions && typeof s.non_subscriptions === "object") ? s.non_subscriptions : {};
  s.entitlements = (s.entitlements && typeof s.entitlements === "object") ? s.entitlements : {};
  s.other_purchases = (s.other_purchases && typeof s.other_purchases === "object") ? s.other_purchases : {};

  s.original_app_user_id = s.original_app_user_id || "$RCAnonymousID:thawngs";
  s.first_seen = s.first_seen || PAST;
  s.last_seen = s.last_seen || nowIso;
  s.management_url = "https://apps.apple.com/account/subscriptions";
  s.original_application_version = s.original_application_version || "1";
  s.original_purchase_date = s.original_purchase_date || PAST;

  // Merge sạch: giữ nguyên thông tin gốc nếu có, nhưng xóa sạch cờ lỗi/hoàn tiền/hết hạn
  function patchSub(target, id, price) {
    var item = (target && typeof target === "object") ? target : {};
    item.auto_resume_date = null;
    item.billing_issues_detected_at = null;
    item.display_name = item.display_name || id;
    item.expires_date = FAR;
    item.grace_period_expires_date = null;
    item.is_sandbox = false;
    item.management_url = "https://apps.apple.com/account/subscriptions";
    item.original_purchase_date = item.original_purchase_date || PAST;
    item.ownership_type = "PURCHASED";
    item.period_type = "normal";
    item.price = item.price || { amount: price, currency: "USD" };
    item.purchase_date = item.purchase_date || PAST;
    item.refunded_at = null;
    item.store = "app_store";
    item.store_transaction_id = item.store_transaction_id || TXID;
    item.unsubscribe_detected_at = null;
    return item;
  }

  function patchEnt(target, pid) {
    var item = (target && typeof target === "object") ? target : {};
    item.expires_date = FAR;
    item.grace_period_expires_date = null;
    item.product_identifier = pid;
    item.purchase_date = item.purchase_date || PAST;
    return item;
  }

  var GOLD = "locket_1600_1y";
  var PACK = "com.locket.Locket.FilterPack_20Photos_500";

  s.subscriptions[GOLD] = patchSub(s.subscriptions[GOLD], GOLD, 14.99);
  s.subscriptions[PACK] = patchSub(s.subscriptions[PACK], PACK, 1.99);

  s.entitlements["Gold"] = patchEnt(s.entitlements["Gold"], GOLD);
  s.entitlements["effect_pack_20"] = patchEnt(s.entitlements["effect_pack_20"], PACK);

  $done({ status: status, headers: headers, body: JSON.stringify(obj) });
})();
