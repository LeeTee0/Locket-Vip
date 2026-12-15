// Thawngs Locket Gold - remote config unlock
var o = {};
try { o = JSON.parse($response.body) || {}; } catch (e) { o = {}; }

o.state = "UPDATE";
o.templateVersion = String(Date.now());
o.entries = o.entries || {};

var g = [
 "camera_roll","camera_roll_video","camera_roll_video_upload","camera_roll_longer_video",
 "photo_library_video","gallery_video","longer_video","extended_video_30s",
 "video","video_15s","video_30s","video_60s","video_upload",
 "custom_widget_frames","widget_frames","app_icon_picker","camera_theme",
 "locket_views","long_captions","unlimited_friends","priority_support",
 "profile_badge","gold_since_badge","remove_ads","streak_recovery","streaks",
 "groups","private_mode","viewer_mode","close_friends","profile_cover",
 "camera_filters","ai_filters","holiday_filters","filters","filter"
];
for (var i = 0; i < g.length; i++) o.entries[g[i] + "_enabled"] = "true";

var flags = {
 is_gold:"true", has_gold:"true", is_gold_user:"true", user_is_gold:"true",
 gold_user:"true", gold_active:"true", all_filters_free:"true",
 unlocked_filters:"true", free_filters_enabled:"true",
 filter_selection_enabled:"true", camera_filter_sheet_selection_enabled:"true",
 camera_filters_enabled:"true", ai_filters_enabled:"true", holiday_filters_enabled:"true",
 filter_paywall_enabled:"false", camera_filter_paywall_enabled:"false",
 filter_upsell_enabled:"false", require_gold_for_filters:"false",
 requires_gold_for_filters:"false", requires_gold_for_camera_filters:"false",
 camera_filter_gold_only:"false", camera_filters_gold_only:"false",
 filter_gold_only:"false", filters_gold_only:"false",
 ai_filter_gold_only:"false", ai_filters_gold_only:"false",
 cache_ttl_seconds:"0", client_cache_ttl_sec:"0",
 max_friends_count:"999999", friend_limit_mode:"disabled",
 country_code:"US", region_code:"US", is_us_user:"true",
 history_ads_mode:"off", sentry_sample_rate:"0",
 upload_main_image_quality:"1.0", upload_main_image_size:"1440"
};
for (var f in flags) o.entries[f] = flags[f];

var DUR = "60.0";
var dk = [
 "max_video_duration","video_max_duration","video_trim_max_duration","trim_max_duration",
 "camera_roll_max_duration","camera_roll_video_max_duration","camera_roll_duration",
 "gold_max_duration","goldMaxDuration","longer_video_duration"
];
for (var d = 0; d < dk.length; d++) o.entries[dk[d]] = DUR;

o.entries.max_file_size = "104857600";
o.entries.max_upload_bytes = "104857600";
o.entries.video_quality_mbps = "0.6";

try {
    var fg = JSON.parse(o.entries.feature_gates || "{}");
    for (var k in fg) fg[k] = "enabled";
    for (var i2 = 0; i2 < g.length; i2++) fg[g[i2]] = "enabled";
    fg.longer_video_30s = "enabled";
    fg.can_record_60s_video = "enabled";
    o.entries.feature_gates = JSON.stringify(fg);
} catch (e) {}

$done({ body: JSON.stringify(o) });
