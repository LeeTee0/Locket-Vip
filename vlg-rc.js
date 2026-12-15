// Thawngs Locket Gold - RevenueCat receipt forger
// Merge, khong ghi de subscriber that
var obj = {};
try { obj = JSON.parse($response.body) || {}; } catch (e) { obj = {}; }

var FAR = "9999-12-31T23:59:59Z";
var PAST = "2026-12-15T00:00:00Z";
var TXID = "2000001108724193";

obj.subscriber = obj.subscriber || {};
obj.subscriber.subscriptions = obj.subscriber.subscriptions || {};
obj.subscriber.entitlements = obj.subscriber.entitlements || {};
obj.subscriber.original_app_user_id = obj.subscriber.original_app_user_id || "$RCAnonymousID:venice";
obj.subscriber.first_seen = obj.subscriber.first_seen || PAST;
obj.subscriber.management_url = "https://apps.apple.com/account/subscriptions";
obj.subscriber.original_application_version = obj.subscriber.original_application_version || "1";
obj.subscriber.original_purchase_date = obj.subscriber.original_purchase_date || PAST;

function sub(id, price) {
    return {
        auto_resume_date: null,
        billing_issues_detected_at: null,
        display_name: id,
        expires_date: FAR,
        grace_period_expires_date: null,
        is_sandbox: false,
        management_url: "https://apps.apple.com/account/subscriptions",
        original_purchase_date: PAST,
        ownership_type: "PURCHASED",
        period_type: "normal",
        price: { amount: price, currency: "USD" },
        purchase_date: PAST,
        refunded_at: null,
        store: "app_store",
        store_transaction_id: TXID,
        unsubscribe_detected_at: null
    };
}

function ent(pid) {
    return {
        expires_date: FAR,
        grace_period_expires_date: null,
        product_identifier: pid,
        purchase_date: PAST
    };
}

var GOLD = "locket_1600_1y";
var PACK = "com.locket.Locket.FilterPack_20Photos_500";

obj.subscriber.subscriptions[GOLD] = obj.subscriber.subscriptions[GOLD] || sub(GOLD, 14.99);
obj.subscriber.subscriptions[PACK] = obj.subscriber.subscriptions[PACK] || sub(PACK, 1.99);

obj.subscriber.subscriptions[GOLD].expires_date = FAR;
obj.subscriber.subscriptions[PACK].expires_date = FAR;

obj.subscriber.entitlements["Gold"] = obj.subscriber.entitlements["Gold"] || ent(GOLD);
obj.subscriber.entitlements["effect_pack_20"] = obj.subscriber.entitlements["effect_pack_20"] || ent(PACK);

obj.subscriber.entitlements["Gold"].expires_date = FAR;
obj.subscriber.entitlements["effect_pack_20"].expires_date = FAR;

$done({ body: JSON.stringify(obj) });
