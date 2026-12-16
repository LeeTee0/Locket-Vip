/***********************************************
> Locket Custom v3.5 - by Lê Quang Thắng (Thawngs)
> Full Gold 60s + Full Mic + 49 AI Filters + 21 Photobooth Frames
> Custom Captions (Text/Color/Emoji) + Captions 2027 + In-App Intro Popup
***********************************************/

(function () {
  // ============================================================
  // CHẾ ĐỘ 1: HTTP-REQUEST (Xóa cache/ETag chống 304 từ Firebase)
  // ============================================================
  if (typeof $response === "undefined" || $response === null) {
    var reqH = (typeof $request !== "undefined" && $request && $request.headers)
      ? Object.assign({}, $request.headers)
      : {};
    var stripReq = [
      "if-none-match", "if-modified-since",
      "x-goog-if-none-match", "x-revenuecat-etag"
    ];
    var rKeys = Object.keys(reqH);
    for (var ri = 0; ri < rKeys.length; ri++) {
      if (stripReq.indexOf(rKeys[ri].toLowerCase()) !== -1) {
        delete reqH[rKeys[ri]];
      }
    }
    var reqOut = { headers: reqH };
    if (typeof $request !== "undefined" && $request && $request.body) {
      reqOut.body = $request.body;
    }
    $done(reqOut);
    return;
  }

  // ============================================================
  // CHẾ ĐỘ 2: HTTP-RESPONSE (Cấu hình Firebase Remote Config)
  // ============================================================
  var rawBody = ($response && $response.body) || "";
  var reqUrl = (typeof $request !== "undefined" && $request && $request.url) ? $request.url : "";

  if (!reqUrl.includes("firebaseremoteconfig") && !reqUrl.includes("locket-4252a") && !rawBody) {
    $done({});
    return;
  }

  var obj = null;
  try {
    obj = JSON.parse(rawBody);
  } catch (e) {
    obj = null;
  }

  if (!obj || typeof obj !== "object" || Array.isArray(obj)) {
    obj = {
      state: "UPDATE",
      entries: {},
      appName: "Locket",
      templateVersion: String(Date.now())
    };
  }

  // Ép Firebase SDK cập nhật ngay, bỏ qua cache cũ
  obj.state = "UPDATE";
  obj.etag = "thawngs-" + Date.now();
  obj.templateVersion = String(Date.now());
  obj.minFetchInterval = "0s";
  obj.entries = (obj.entries && typeof obj.entries === "object") ? obj.entries : {};
  obj.entries.cache_ttl_seconds = "0";
  obj.entries.client_cache_ttl_sec = "0";

  // ============================================================
  // 1. CẤU HÌNH GOLD, FEATURE GATES & POPUP GIỚI THIỆU TRONG APP
  // ============================================================
  var gatesObj = {
    app_icon_picker: "enabled", appIconPicker: "enabled",
    camera_roll: "enabled", cameraRoll: "enabled",
    camera_theme: "enabled", cameraTheme: "enabled",
    camera_filter_sheet: "enabled", cameraFilterSheet: "enabled",
    camera_filters: "enabled", cameraFilters: "enabled",
    custom_filters: "enabled", customFilters: "enabled",
    allows_custom_filters: "enabled", allowsCustomFilters: "enabled",
    custom_filter_generation: "enabled", customFilterGeneration: "enabled",
    ai_looks: "enabled", aiLooks: "enabled",
    ai_filters: "enabled", aiFilters: "enabled",
    ai_generation: "enabled", aiGeneration: "enabled",
    create_look: "enabled", createLook: "enabled",
    create_looks: "enabled", createLooks: "enabled",
    generative_filters: "enabled", generativeFilters: "enabled",
    generative_ai: "enabled", generativeAi: "enabled",
    prompt_filters: "enabled", promptFilters: "enabled",
    custom_appearance: "enabled", customAppearance: "enabled",
    makeover: "enabled", makeoverEnabled: "enabled",
    locket_views: "enabled", locketViews: "enabled",
    long_captions: "enabled", longCaptions: "enabled",
    custom_captions: "enabled", customCaptions: "enabled",
    longer_video: "enabled", longerVideo: "enabled",
    longer_videos: "enabled", longerVideos: "enabled",
    longer_video_30s: "enabled", can_record_60s_video: "enabled",
    can_upload_30s_video: "enabled",
    video_recording: "enabled", videoRecording: "enabled",
    video_upload: "enabled", videoUpload: "enabled",
    camera_roll_video: "enabled", cameraRollVideo: "enabled",
    unlimited_friends: "enabled", unlimitedFriends: "enabled",
    priority_support: "enabled", prioritySupport: "enabled",
    profile_badge: "enabled", profileBadge: "enabled",
    gold_since_badge: "enabled",
    remove_ads: "enabled", removeAds: "enabled",
    video: "enabled",
    microphone: "enabled", video_sound: "enabled",
    record_audio: "enabled", camera_audio: "enabled",
    custom_widget_frames: "enabled", customWidgetFrames: "enabled",
    streak_recovery: "enabled", streakRecovery: "enabled",
    holiday_effects: "enabled", holidayEffects: "enabled",
    holiday_filters: "enabled", holidayFilters: "enabled",
    holiday_moments: "enabled", holidayMoments: "enabled",
    view_holiday_moments: "enabled", viewHolidayMoments: "enabled",
    can_view_holiday_effects: "enabled", canViewHolidayEffects: "enabled",
    seasonal_effects: "enabled", seasonalEffects: "enabled",
    seasonal_frames: "enabled", seasonalFrames: "enabled",
    view_all_history: "enabled", viewAllHistory: "enabled",
    past_moments: "enabled", pastMoments: "enabled",
    all_access: "enabled", allAccess: "enabled",
    gold_entitlement: "enabled", goldEntitlement: "enabled",
    camera_filter_holidays: "enabled", cameraFilterHolidays: "enabled",
    effects: "enabled", filter_packs: "enabled", filterPacks: "enabled",
    moment_effects: "enabled", momentEffects: "enabled",
    moment_reactions_effects: "enabled", momentReactionsEffects: "enabled",
    calendar_rewind: "enabled", calendarRewind: "enabled",
    locket_yearbook: "enabled", locketYearbook: "enabled",
    yearbook: "enabled", year_in_review: "enabled", yearInReview: "enabled",
    streak_freeze: "enabled", streakFreeze: "enabled",
    streak_shields: "enabled", streakShields: "enabled",
    unlimited_streak_restores: "enabled", unlimitedStreakRestores: "enabled",
    ghost_mode: "enabled", ghostMode: "enabled",
    stealth_views: "enabled", stealthViews: "enabled",
    incognito_views: "enabled", incognitoViews: "enabled",
    music_caption_full_preview: "enabled", musicCaptionFullPreview: "enabled",
    music_caption_lyrics: "enabled", musicCaptionLyrics: "enabled",
    camera_hdr: "enabled", cameraHdr: "enabled",
    camera_stabilization: "enabled", cameraStabilization: "enabled",
    fps_60: "enabled", fps60: "enabled",
    celebrity_inbox: "enabled", celebrityInbox: "enabled",
    conversation_drafts: "enabled", conversationDrafts: "enabled",
    user_data_export: "enabled", userDataExport: "enabled",
    username_suggestions: "enabled", usernameSuggestions: "enabled"
  };

  Object.assign(obj.entries, {
    feature_gates: JSON.stringify(gatesObj),
    feature_gates_override: JSON.stringify(gatesObj),

    upsell_features: JSON.stringify({
      app_icon_picker: true,
      camera_roll: true,
      camera_theme: true,
      locket_views: true,
      remove_ads: true,
      custom_widget_frames: true,
      holiday_effects: false,
      holiday_filters: false,
      filters: false,
      camera_filters: false
    }),

    paywall_presentation_config: JSON.stringify({
      uid: "paywall_testflight",
      onboarding: false,
      after_sent_moment: false,
      on_foreground: false,
      interval: 259200000,
      profile_banner: false
    }),

    history_gold_upsell_slot_config: JSON.stringify({
      appearance_probability: 0,
      uid: "disabled",
      show_first_probability: 0,
      first_slot_position: 999999,
      interval: 999999
    }),

    // Popup giới thiệu hiển thị trực tiếp BÊN TRONG ứng dụng Locket
    feature_discovery_popup_config: JSON.stringify({
      tag: "THAWNGS 2027",
      tag_gradient: true,
      tag_style: "gold_gradient",
      title: "LEE QUANG THANG ✨",
      feature_set: [
        {
          title: "👑 Locket Thawngs 2027 • Gold 60s",
          body: "Đã kích hoạt 49 AI Filter, 21 Khung Photobooth, Full Mic & Caption tự chỉnh màu/icon | by Thawngs",
          imageURL: "https://cdn.phototourl.com/anon/2026-12-16-9e6c1b1b-bfbc-4355-9291-fc3bd40ffbb2.jpg"
        }
      ],
      primary_button_title: "Bắt đầu",
      // Đổi Date.now() thành "thawngs_intro_v35" nếu bạn chỉ muốn hiện 1 lần duy nhất
      campaign: "thawngs_intro_v35_" + String(Date.now()),
      start_at: "2020-01-01T00:00:00",
      end_at: "2099-12-31T23:59:59",
      use_local_time_zone: true
    }),

    // Cờ Gold & Filter
    is_gold: "true", has_gold: "true", is_gold_user: "true",
    user_is_gold: "true", gold_user: "true", gold_active: "true",
    all_filters_free: "true", unlocked_filters: "true", free_filters_enabled: "true",
    filter_selection_enabled: "true", camera_filter_sheet_selection_enabled: "true",
    holiday_effects_enabled: "true", holiday_filters_enabled: "true",
    holiday_moments_enabled: "true", camera_filter_holidays_enabled: "true",
    can_view_holiday_effects: "true", view_holiday_moments: "true",
    camera_filters_enabled: "true", camera_filter_sheet_enabled: "true",
    camera_filter_button_enabled: "true", show_camera_filter_button: "true",
    allows_custom_filters: "true", show_filter_button: "true",
    custom_filters_enabled: "true", custom_filters_unlocked: "true",
    custom_filter_quota: "9999", custom_filters_max_per_day: "9999",
    unlimited_custom_filters: "true",
    ai_filters_enabled: "true", ai_looks_enabled: "true",
    create_look_enabled: "true", create_looks_enabled: "true",
    generative_filters_enabled: "true", makeover_enabled: "true",
    custom_appearance_enabled: "true",
    filter_paywall_enabled: "false", camera_filter_paywall_enabled: "false",
    filter_upsell_enabled: "false", require_gold_for_filters: "false",
    requires_gold_for_filters: "false", requires_gold_for_camera_filters: "false",
    camera_filter_requires_gold: "false", ai_filters_require_gold: "false",
    camera_filter_gold_only: "false", filter_gold_only: "false",
    share_history_prompt_enabled: "false",
    android_subscribe_gold_button_enabled: "false",

    // Huy hiệu Gold (tắt tích xanh để ưu tiên Gold)
    profile_badge_visible: "true", profile_badge_enabled: "true",
    profile_badge: "true", profile_badge_v2: "true",
    gold_badge: "true", gold_badge_enabled: "true", show_gold_badge: "true",
    gold_since_badge_enabled: "true", gold_since_badge_visible: "true",
    badge_enabled: "true",

    lunar_new_year_app_icon_enabled: "true",
    year_of_the_horse_icon_enabled: "true",
    settings_instagram_url: "https://github.com/leetee0",
    settings_tiktok_url: "https://github.com/leetee0",
    celebrity_inbox_enabled: "true",
    celebrity_vip_qr_redemption_enabled: "true",
    chat_hyperlink_enabled_mode: "always_enabled",
    conversation_drafts_enabled: "true",
    group_contact_invites_enabled: "true",
    groups_onboarding_accept_invite_preview_enabled: "true",
    signup_custom_profile_picture: "true",
    user_data_export_enabled: "true",
    username_suggestions_enabled: "true",
    material_blur: "regular",
    mh_mic_enabled_v16: "true",
    cameraRollSecondaryFlashButtonEnabled: "true",
    qrCodeScanningEnabled: "true",
    longerVideosEnabled: "true",
    livePhotoCaptureEnabled: "true",
    LocketConfigBeta: "true"
  });

  // ============================================================
  // 2. CHẶN QUẢNG CÁO & TẮT TRACKING (SENTRY)
  // ============================================================
  Object.assign(obj.entries, {
    android_photo_quality_balance: "balanced",
    photo_quality_balance: "balanced",
    history_ads_mode: "off",
    history_ads_prefetch_count: "0",
    history_ads_prefetch_immediate: "false",
    history_ads_prefetch_reroute: "false",
    history_ads_dynamic_insertion: "false",
    history_ads_refresh_prefetch_on_foreground: "false",
    history_ads_floor_price: "0",
    history_ads_floor_price_att: "0",
    history_ad_log_displayed_on_background: "false",
    history_ads_debug_menu: "false",
    sentry_sample_rate: "0",
    sentry_network_tracing: "false",
    sentry_performance_tracking: "false",
    sentry_trace_sample_rate: "0",
    sentry_profiles_sample_rate: "0"
  });

  // ============================================================
  // 3. CAMERA, VIDEO 60S, FULL MIC & 49 AI FILTERS + 21 PHOTOBOOTH
  // ============================================================
  var MY_VIDEO_DURATION = 60.0;
  var durationStr = "60.0";

  var cameraConfig = {
    gold_max_duration: MY_VIDEO_DURATION, goldMaxDuration: MY_VIDEO_DURATION,
    max_duration: MY_VIDEO_DURATION, maxDuration: MY_VIDEO_DURATION,
    video_max_duration: MY_VIDEO_DURATION, videoMaxDuration: MY_VIDEO_DURATION,
    video_duration: MY_VIDEO_DURATION, videoDuration: MY_VIDEO_DURATION,
    ultra_wide: true, ultraWide: true,
    volume_button: true, volumeButton: true,
    flash_button: true, flashButton: true,
    telephoto: true, srgb: true, lanczos: true,
    hdr: true, hdr_video: true, stabilization: true, fps_60: true,
    filters: true, effects: true,
    microphone: true, mic: true, mic_button: true, micButton: true,
    show_mic_button: true, showMicButton: true, enable_mic: true, enableMic: true,
    microphone_enabled: true, audio: true, record_audio: true, recordAudio: true,
    video_sound: true, videoSound: true, sound_enabled: true,
    mute_button: true, muteButton: true,
    showFilterButton: true, show_filter_button: true, filter_button: true,
    allowsCustomFilters: true, sheetEnabled: true, openSheetImmediately: false,
    quality_mbps: 0.9, qualityMbps: 0.9
  };

  var cameraRollConfig = {
    gold_max_duration: MY_VIDEO_DURATION, goldMaxDuration: MY_VIDEO_DURATION,
    video_max_duration: MY_VIDEO_DURATION, videoMaxDuration: MY_VIDEO_DURATION,
    max_duration: MY_VIDEO_DURATION, maxDuration: MY_VIDEO_DURATION,
    trim_max_duration: MY_VIDEO_DURATION, trimMaxDuration: MY_VIDEO_DURATION,
    camera_roll_max_duration: MY_VIDEO_DURATION,
    camera_roll_video_max_duration: MY_VIDEO_DURATION,
    maximum_duration: MY_VIDEO_DURATION, maximumDuration: MY_VIDEO_DURATION,
    max_file_size: 104857600, max_upload_bytes: 104857600, max_size_bytes: 104857600,
    quality_mbps: 0.9, qualityMbps: 0.9, flash_button: true
  };

  obj.entries.camera = JSON.stringify(cameraConfig);
  obj.entries.camera_roll = JSON.stringify(cameraRollConfig);
  obj.entries.video_config = JSON.stringify({
    enabled: true,
    max_duration: 60.0,
    recording_duration: 60.0,
    longer_videos_duration: 60.0,
    camera_roll_enabled: true,
    max_length: 60.0
  });
  obj.entries.android_camera_video_recording = JSON.stringify({
    free: { maximum_duration: 60000, size: 720, file_type: "mp4", video_codec: "h265" },
    gold: { maximum_duration: 60000, size: 1080, file_type: "mp4", video_codec: "h265" }
  });

  // ---- 49 Bộ lọc AI (Upgraded Prompts) + 21 Khung Photobooth ----
  var S  = "https://locket-vip.mhiep20077.workers.dev/assets/stickers/";
  var FR = "https://locket-vip.mhiep20077.workers.dev/assets/frames/";
  var U  = "https://uplocket.io.vn/uploads/stickers/";

  function mkF(id, name, prompt, c1, c2, url, cat) {
    var ic = { url: url, iconUrl: url, remoteImage: url, sfSymbol: "sparkles", symbol: "sparkles", emoji: "" };
    return {
      uid: id, id: id, name: name, category: cat || "AI",
      prompt: prompt, productUrl: null,
      colors: [c1, c2], captureButtonColors: [c1, c2],
      icon: ic, textColor: "#FFFFFF", style: "normal", overlay: true,
      overlayImageUrl: url, overlayImageURL: url, imageUrl: url, iconUrl: url,
      referenceImages: [], requires_gold: false, requiresGold: false,
      is_gold: false, isGold: false, unlocked: true, is_unlocked: true,
      isUnlocked: true, free: true, allowsTryFilter: true, allows_try_filter: true,
      tryButtonEnabled: true, try_button_enabled: true,
      type: "normal", filterType: "normal"
    };
  }

  function mkFrame(id, name, file) {
    var url = FR + file + ".png";
    var r = mkF(id, name, file, "#FFB6C1", "#FF69B4", url, "Photobooth");
    r.style = "cutout"; r.filterType = "cutout"; r.type = "frame";
    return r;
  }

  var aiF = [
    mkF("stk_rose_flower","Ngậm Hoa Hồng","Photorealistic edit: preserve the person's exact facial features, identity, pose, and background, holding a fresh deep-red rose stem gently in their mouth with realistic petals, natural shadows on the lips, and matching ambient lighting.","#E11D48","#FB7185",S+"stk_rose_flower.png"),
    mkF("stk_shrek_ogre","Tai Ogre Shrek","Photorealistic fantasy portrait: transform the person into a realistic Shrek-style ogre with textured olive-green skin and iconic trumpet-shaped ears, strictly preserving their exact facial structure, eyes, expression, hairstyle, and natural lighting.","#84CC16","#65A30D",S+"stk_shrek_ogre.png"),
    mkF("stk_superhero_cape","Siêu Anh Hùng","Cinematic photorealistic portrait: dress the person in a detailed blue-and-red modern superhero suit with subtle fabric texture and a flowing red cape, strictly preserving their exact face, identity, pose, and background with dramatic natural rim lighting.","#DC2626","#FBBF24",S+"stk_superhero_cape.png"),
    mkF("stk_spooky_ghost","Bóng Ma Nhỏ","Photorealistic edit: keep the person's exact face, pose, and lighting unchanged, subtly adding a translucent, eerie Victorian-style ghost figure partially blurred in the distant background with realistic atmospheric haze.","#38BDF8","#818CF8",S+"stk_spooky_ghost.png"),
    mkF("stk_pirate_hat","Mũ Cướp Biển","Cinematic photorealistic portrait: dress the person in a weathered Caribbean pirate captain outfit with a leather tricorn hat, textured coat, and subtle gold accessories, preserving their exact face, expression, and pose under warm moody lighting.","#0F172A","#E2E8F0",S+"stk_pirate_hat.png"),
    mkF("stk_volcano_lava","Núi Lửa Dung Nham","Cinematic photorealistic scene: keep the person's exact face, identity, and pose rooted in place while replacing the surrounding ground and background with glowing molten lava rivers, floating embers, and warm orange under-lighting reflecting naturally on their clothes and face.","#EA580C","#EF4444",S+"stk_volcano_lava.png"),
    mkF("stk_rain_storm","Mưa Bão Sấm Sét","Dramatic cinematic portrait: preserve the person's exact face and pose, dressed in a windswept dark vintage trench coat in a moody rainstorm with fine raindrops, wet hair strands, overcast teal-blue lighting, and distant soft lightning.","#3B82F6","#6366F1",S+"stk_rain_storm.png"),
    mkF("stk_fortnite_llama","Llama Fortnite","High-detail 3D stylized game render in modern Fortnite art style: vibrant cel-shaded lighting, crisp textures, and dynamic colors while keeping the person's recognizable facial likeness, hairstyle, and exact pose.","#A855F7","#EC4899",S+"stk_fortnite_llama.png"),
    mkF("stk_watercolor_art","Tranh Màu Nước","Fine-art watercolor painting on textured cold-press paper: soft wet-on-wet pigment bleeds, delicate ink contours, and luminous pastel washes while faithfully preserving the person's recognizable facial features and pose.","#06B6D4","#F43F5E",S+"stk_watercolor_art.png"),
    mkF("stk_golden_hour","Nắng Hoàng Hôn","Natural editorial photography: preserve the person's exact face, skin texture, and pose, bathed in authentic late-afternoon golden hour sunlight with warm amber flares, soft long shadows, and cinematic film grain.","#F59E0B","#F97316",S+"stk_golden_hour.png"),
    mkF("stk_jungle_leaf","Rừng Nhiệt Đới","Photorealistic nature portrait: preserve the person's exact face and pose while seamlessly overgrowing the background with lush tropical monstera leaves, hanging vines, and dappled sunlight filtering through the canopy.","#16A34A","#15803D",S+"stk_jungle_leaf.png"),
    mkF("stk_cute_zombie","Zombie Chibi","Cinematic special-effects makeup portrait: transform the person into a stylized realistic zombie with pale desaturated skin, dark under-eye shadows, and subtle SFX texture while strictly preserving their exact facial identity, pose, and expression.","#10B981","#8B5CF6",S+"stk_cute_zombie.png"),
    mkF("stk_fireworks","Pháo Hoa Rực Rỡ","Photorealistic night photography: keep the person's exact face and pose, filling the dark night sky behind them with vibrant bursting fireworks casting soft, realistic multicolored light reflections onto their face, hair, and clothing.","#EC4899","#8B5CF6",S+"stk_fireworks.png"),
    mkF("stk_new_year_2027","Năm Mới 2027","Photorealistic festive portrait: preserve the person's exact face, identity, and pose, wearing sleek metallic gold-and-red novelty glasses shaped like '2027' with realistic lens reflections, warm party bokeh lights, and natural skin texture.","#F59E0B","#EF4444",S+"stk_new_year_2026.png"),
    mkF("stk_harry_potter","Phù Thủy Hogwarts","Cinematic film still: dress the person in an authentic dark wool Hogwarts wizard robe with a striped house scarf and subtle wand, keeping their exact face, identity, and framing under warm candlelit castle ambiance.","#740001","#D3A625",S+"stk_harry_potter.png"),
    mkF("stk_minecraft","Minecraft 3D","High-quality 3D voxel render with ray-traced lighting: transform the entire scene and character into detailed Minecraft blocks while keeping the person's clothing colors, hairstyle silhouette, and exact pose recognizable.","#22C55E","#0EA5E9",S+"stk_minecraft.png"),
    mkF("stk_fire_flame","Ngọn Lửa Rực Cháy","Cinematic studio photography: preserve the person's exact face, identity, and pose, adding a realistic dynamic arc of glowing fire in the foreground with natural warm orange illumination reflecting across their face and eyes.","#F97316","#EAB308",S+"stk_fire_flame.png"),
    mkF("stk_giant_spider","Nhện Khổng Lồ","Photorealistic edit: preserve the person's exact face, pose, and background, placing a hyper-realistic detailed tarantula perched naturally on their shoulder with accurate contact shadows and matching lighting.","#334155","#EF4444",S+"stk_giant_spider.png"),
    mkF("stk_ocean_underwater","Thủy Cung Đại Dương","Photorealistic underwater photography: keep the person's exact face and pose submerged in crystal-clear turquoise ocean water with floating air bubbles, gentle caustic light ripples across their skin, and soft sunbeams from above.","#06B6D4","#3B82F6",S+"stk_ocean_underwater.png"),
    mkF("stk_ufo_alien","UFO & Alien","Photorealistic candid photo: keep the person's exact face, pose, and foreground unchanged, adding a subtle glowing metallic UFO hovering high in the distant sky with realistic atmospheric perspective and soft lens glow.","#10B981","#8B5CF6",S+"stk_ufo_alien.png"),
    mkF("stk_dio_looksmaxing","Looks-Maxxing","High-end Korean studio portrait: subtly enhance lighting, jawline definition, and crisp editorial contrast while strictly keeping the person's real facial identity, natural skin pores, and exact pose.","#F59E0B","#FDE68A",U+"stk_dio_looksmaxing.png"),
    mkF("stk_dio_influencer","Influencer","Polished lifestyle photography: give the photo clean editorial color grading, soft diffused ring-light glow, and crisp shallow depth of field while preserving the person's exact face, identity, and pose.","#EC4899","#F9A8D4",U+"stk_dio_influencer.png"),
    mkF("stk_dio_toothless","Toothless","Photorealistic fantasy composite: keep the person's exact face, pose, and framing, seamlessly placing a cute, detailed black Night Fury dragon with glossy scales and bright green eyes peeking beside them with matching lighting.","#0F172A","#64748B",U+"stk_dio_toothless.png"),
    mkF("stk_dio_braces","Braces","Photorealistic close-up edit: add realistic metallic orthodontic braces with subtle silver brackets onto the person's visible teeth, strictly preserving their exact face, lips, skin texture, and pose.","#38BDF8","#E0F2FE",U+"stk_dio_braces.png"),
    mkF("stk_dio_tatted","Tatted","Photorealistic edit: add fine-line black-and-grey ink tattoos naturally following the contours and lighting of the person's visible arms and neck, strictly preserving their exact face, identity, and pose.","#111827","#6B7280",U+"stk_dio_tatted.png"),
    mkF("stk_dio_bearded","Beard","Photorealistic grooming edit: add a natural, well-groomed realistic beard with fine individual hair strands matching the person's hair color and ambient lighting, preserving their exact facial identity and pose.","#78350F","#D6A36A",U+"stk_dio_bearded.png"),
    mkF("stk_dio_mohawk","Mohawk","Photorealistic hair edit: restyle the person's hair into a textured modern mohawk with realistic hair strands and natural lighting, strictly keeping their exact face, identity, and expression unchanged.","#EF4444","#FCA5A5",U+"stk_dio_mohawk.png"),
    mkF("stk_dio_bob","Bob Cut","Photorealistic hair edit: restyle the person's hair into a sleek, natural-looking chin-length bob cut with realistic movement and shine, strictly keeping their exact face, identity, and pose unchanged.","#1F2937","#9CA3AF",U+"stk_dio_bob.png"),
    mkF("stk_dio_bleached_hair","Blond & Bleached","Photorealistic hair color edit: naturally bleach and tone the person's hair to a stylish ash-blonde with realistic roots, highlights, and strand texture, keeping their exact face, eyebrows, and pose unchanged.","#FACC15","#FEF3C7",U+"stk_dio_bleached_hair.png"),
    mkF("stk_dio_princess","Princess","Cinematic fairytale portrait: dress the person in an elegant pastel satin royal gown with a delicate sparkling crystal tiara resting naturally on their hair, preserving their exact face, identity, and pose.","#F472B6","#FDE68A",U+"stk_dio_princess.png"),
    mkF("stk_dio_cash","Ca$h Money","Photorealistic editorial shot: keep the person's exact face and pose while surrounding them with crisp US dollar bills fluttering mid-air with natural motion blur, realistic shadows, and matching room lighting.","#22C55E","#BBF7D0",U+"stk_dio_cash.png"),
    mkF("stk_dio_slimed","Slimed","Photorealistic studio effect: splash glossy, translucent neon-green slime across the person's shoulders and hair with realistic specular highlights and drips, preserving their exact facial features and expression.","#84CC16","#D9F99D",U+"stk_dio_slimed.png"),
    mkF("stk_dio_happy_birthday","Happy Birthday","Warm candid party photography: preserve the person's exact face and pose, adding festive floating balloons, subtle falling confetti, and warm golden fairy lights in the background with natural bokeh.","#F97316","#FDE68A",U+"stk_dio_happy_birthday.png"),
    mkF("stk_dio_flower_crown","Flower Crown","Natural daylight portrait: place a delicate woven crown of fresh pastel roses, baby's breath, and small green leaves resting naturally on the person's head with soft shadows, keeping their exact face and pose.","#FB7185","#BBF7D0",U+"stk_dio_flower_crown.png"),
    mkF("stk_dio_cutesy","Cutesy","Soft Korean film photography: apply dreamy pastel color grading, gentle warm highlights, subtle soft-focus glow, and clean skin tones while strictly preserving the person's exact facial identity and pose.","#F9A8D4","#FCE7F3",U+"stk_dio_cutesy.png"),
    mkF("stk_dio_sticker_face","Sticker Face","Clean die-cut vinyl sticker aesthetic: outline the person with a crisp white sticker border and subtle drop shadow over a vibrant minimal pastel backdrop while keeping their exact face and expression sharp.","#FBBF24","#FDE68A",U+"stk_dio_sticker_face.png"),
    mkF("stk_dio_love_bug","Love Bug","Dreamy romantic portrait: preserve the person's exact face and pose, adding soft glowing translucent pink hearts and delicate light sparkles floating naturally in the foreground and background bokeh.","#F43F5E","#FECDD3",U+"stk_dio_love_bug.png"),
    mkF("stk_dio_cowboy","Cowboy & Cowgirl","Cinematic Western portrait: dress the person in a textured suede cowboy hat, denim jacket, and bandana with natural warm sunlight, strictly preserving their exact face, identity, and pose.","#B45309","#FDE68A",U+"stk_dio_cowboy.png"),
    mkF("stk_dio_giraffe","Giraffe","Photorealistic outdoor composite: preserve the person's exact face, pose, and framing, seamlessly placing a friendly realistic giraffe leaning its head curiously beside them with matching daylight and depth of field.","#D97706","#FDE68A",U+"stk_dio_giraffe.png"),
    mkF("stk_dio_wedding","Wedding","Editorial wedding photography: dress the person in an elegant tailored white wedding attire with soft floral bokeh and warm romantic natural light, strictly preserving their exact face, identity, and pose.","#F8FAFC","#E2E8F0",U+"stk_dio_wedding.png"),
    mkF("stk_dio_clown","Clown","Photorealistic theatrical makeup portrait: apply artistic, detailed clown face paint with natural skin texture showing through and a colorful ruffle collar, strictly preserving the person's exact facial structure and pose.","#EF4444","#FDE68A",U+"stk_dio_clown.png"),
    mkF("stk_dio_sweat_hearts","Sweet Hearts","Soft aesthetic portrait: preserve the person's exact face and pose, adding delicate shimmering heart-shaped bokeh and subtle pastel sparkles floating naturally around them in soft dreamy lighting.","#FB7185","#FCE7F3",U+"stk_dio_sweat_hearts.png"),
    mkF("stk_dio_frosty","Frosty","Photorealistic winter portrait: preserve the person's exact face and pose in a crisp snowy winter atmosphere with delicate falling snowflakes, subtle frost on their hair, and cool natural daylight.","#38BDF8","#E0F2FE",U+"stk_dio_frosty.png"),
    mkF("stk_dio_elf","Elf","Photorealistic holiday portrait: dress the person in a cozy emerald-green and red velvet Christmas elf outfit with a pointed hat and warm festive bokeh lights, keeping their exact face, identity, and pose.","#16A34A","#FACC15",U+"stk_dio_elf.png"),
    mkF("stk_dio_santa","Santa","Photorealistic holiday portrait: dress the person in a plush red velvet Santa suit with fluffy white fur trim and a classic Santa hat under warm cozy Christmas lights, keeping their exact face and pose.","#DC2626","#F8FAFC",U+"stk_dio_santa.png"),
    mkF("stk_dio_easter_bunny","Easter Bunny","Soft spring portrait: add a realistic fluffy pastel bunny-ear headband resting naturally on the person's head with soft spring daylight and gentle bokeh, keeping their exact face, identity, and pose.","#F9A8D4","#E9D5FF",U+"stk_dio_easter_bunny.png"),
    mkF("stk_dio_easter_chick","Easter Chick","Photorealistic spring edit: keep the person's exact face and pose, placing a tiny fluffy yellow baby chick perched naturally on their shoulder or hand with realistic soft shadows and matching lighting.","#FACC15","#FDE68A",U+"stk_dio_easter_chick.png"),
    mkF("stk_dio_lucky_face","Lucky Face","Fresh daylight portrait: preserve the person's exact face and pose, adding floating fresh green four-leaf clovers with soft depth of field and subtle emerald-gold light flares.","#22C55E","#BBF7D0",U+"stk_dio_lucky_face.png"),
    mkF("disco_lights","Disco","Photorealistic night-club photography: preserve the person's exact face, pose, and clothes while casting authentic multicolored disco-ball light spots and soft lens flares across their face and background.","#8B5CF6","#C4B5FD",U+"stk_dio_disco.png")
  ];

  var frames = [
    mkFrame("pb_strawberry","Photobooth Berry Days","pb_strawberry"),
    mkFrame("pb_vintage","Photobooth Happy Snap","pb_vintage"),
    mkFrame("pb_galaxy","Photobooth Sky Diary","pb_galaxy"),
    mkFrame("photobooth_4cut","Photobooth 4 ô","photobooth_4cut"),
    mkFrame("photobooth_cute","Photobooth Cute","photobooth_cute"),
    mkFrame("pb_holo_4cut","Photobooth Y2K Holo","pb_holo_4cut"),
    mkFrame("pb_scrapbook_ripped_4cut","Photobooth Scrapbook","pb_scrapbook_ripped_4cut"),
    mkFrame("pb_ripped_paper_4cut","Photobooth Ripped Paper","pb_ripped_paper_4cut"),
    mkFrame("pb_denim_ripped_2x2","Photobooth Denim","pb_denim_ripped_2x2"),
    mkFrame("photoboot","Photobooth Cổ Điển","photoboot"),
    mkFrame("cmt_locket","Locket Việt Nam","cmt_locket"),
    mkFrame("khung_hello_kitty_h_ng_pastel","Khung Hello Kitty Hồng","khung_hello_kitty_h_ng_pastel"),
    mkFrame("khung_nh_n_pastel_vi_n_ren","Nơ Pastel Viền Ren","khung_nh_n_pastel_vi_n_ren"),
    mkFrame("khung_nh_hoa_pastel_vi_n_xanh_m_nh","Hoa Xinh Pastel","khung_nh_hoa_pastel_vi_n_xanh_m_nh"),
    mkFrame("khung_vu_ng_ng_i_sao_h_ng_pastel","Ngôi Sao Hồng","khung_vu_ng_ng_i_sao_h_ng_pastel"),
    mkFrame("khung_nh_pastel_vi_n_s_h_i_c_u","Sò Hải Cẩu Pastel","khung_nh_pastel_vi_n_s_h_i_c_u"),
    mkFrame("khung_nh_shin_chan_vi_n_m_nh","Shin-Chan Viền Mảnh","khung_nh_shin_chan_vi_n_m_nh"),
    mkFrame("sinh_nh_t_hello_kitty_ho_i_c","Sinh Nhật Hello Kitty","sinh_nh_t_hello_kitty_ho_i_c"),
    mkFrame("pb_single_y2k_silver_holo","Khung Y2K Silver Holo","pb_single_y2k_silver_holo"),
    mkFrame("pb_single_denim_ripped","Khung Denim Cá Tính","pb_single_denim_ripped"),
    mkFrame("pb_single_film_nostalgia","Khung Film Hoài Cổ","pb_single_film_nostalgia")
  ];

  var allF = aiF.concat(frames);
  var allIds = [];
  for (var ai = 0; ai < allF.length; ai++) allIds.push(allF[ai].uid);

  // Giữ thêm các filter mặc định của Locket phòng trường hợp máy cần ID gốc
  var nativeIds = [
    "okay_wig", "influencer", "looks_maxxing", "toothless", "bye_brows",
    "bowling_ball", "blonde_bleached", "beard", "bob_cut", "buns",
    "tatted", "mohawk", "braces", "slimed", "princess",
    "cash_money", "happy_birthday", "cutesy", "sticker_face",
    "flower_crown", "love_bug", "wedding", "cowboy_cowgirl", "giraffe",
    "clown", "easter_bunney_cutout", "easter_chick_cutout", "bearded", "leprechaun",
    "lucky_face", "sweet_hearts", "elf_cutout", "santa_cutout", "frosty"
  ];
  var combinedPickerIds = allIds.concat(nativeIds);

  function grp(id, title, ids) {
    return {
      id: id, title: { en: title, vi: title }, filterIds: ids, filter_ids: ids,
      requires_gold: false, requiresGold: false, is_gold: false, isGold: false,
      unlocked: true, is_unlocked: true, isUnlocked: true, free: true
    };
  }

  var groups = [
    grp("grp_ai", "AI Họa Hình & Art Toy", ["stk_rose_flower","stk_watercolor_art","stk_fortnite_llama","stk_minecraft","stk_harry_potter","stk_new_year_2027","disco_lights","stk_dio_toothless","stk_dio_sticker_face"]),
    grp("grp_studio", "AI Studio & Thẩm Mỹ Hàn", ["stk_dio_looksmaxing","stk_dio_influencer","stk_dio_braces","stk_dio_tatted","stk_dio_bearded","stk_dio_bob","stk_dio_bleached_hair","stk_dio_mohawk"]),
    grp("grp_costume", "AI Trang Phục & Lễ Hội", ["stk_superhero_cape","stk_pirate_hat","stk_dio_princess","stk_dio_cowboy","stk_dio_wedding","stk_dio_clown","stk_dio_santa","stk_dio_elf","stk_dio_easter_bunny","stk_dio_easter_chick"]),
    grp("grp_scene", "AI Bối Cảnh & Hiệu Ứng", ["stk_volcano_lava","stk_rain_storm","stk_jungle_leaf","stk_ocean_underwater","stk_golden_hour","stk_dio_frosty","stk_fireworks","stk_fire_flame"]),
    grp("grp_cute", "AI Dễ Thương & Tiệc Tùng", ["stk_dio_cutesy","stk_dio_flower_crown","stk_dio_love_bug","stk_dio_sweat_hearts","stk_dio_happy_birthday","stk_dio_lucky_face"]),
    grp("grp_fun", "AI Vui Nhộn", ["stk_shrek_ogre","stk_cute_zombie","stk_giant_spider","stk_ufo_alien","stk_spooky_ghost","stk_dio_slimed","stk_dio_giraffe","stk_dio_cash"]),
    grp("grp_phb", "Khung & Photobooth", allIds.slice(aiF.length)),
    grp("grp_native", "Locket Originals", nativeIds)
  ];

  var cfc = {
    allows_custom_filters: true, allowsCustomFilters: true,
    show_filter_button: true, showFilterButton: true,
    sheet_enabled: true, sheetEnabled: true,
    open_sheet_immediately: false, openSheetImmediately: false,
    referenceImageAttachmentEnabled: true, reference_image_attachment_enabled: true,
    custom_filters_enabled: true, custom_filters_unlocked: true,
    custom_filter_generation_enabled: true, allows_custom_prompts: true,
    unlimited_custom_filters: true, max_custom_filters: 9999, custom_filter_quota: 9999,
    ai_looks_enabled: true, ai_filters_enabled: true, generative_filters_enabled: true,
    is_gold_required: false, gold_required: false, requires_gold: false, is_free: true,
    picker_filters: combinedPickerIds, pickerFilters: combinedPickerIds,
    filter_groups: groups, filterGroups: groups,
    sheet_filters: groups, sheetFilters: groups,
    remote_filters: allF, remoteFilters: allF, filters: allF
  };

  Object.assign(obj.entries, {
    live_photos: JSON.stringify({
      capture: true, viewing: true, catch_up: true, widget_looping_mode: "never"
    }),
    camera_filter_config: JSON.stringify(cfc),
    celebrity_filter_config: JSON.stringify({
      celebrityUid: "thawngs_custom_2027", cameraFilterConfig: cfc
    }),
    camera_roll_preview_enabled: "true",
    camera_roll_video_enabled: "true",
    camera_roll_video_upload_enabled: "true",
    internal_camera_roll_video_upload_enabled: "true",
    longer_camera_roll_videos_enabled: "true",
    camera_roll_video_max_duration: durationStr,
    camera_roll_max_duration: durationStr,
    camera_roll_duration: durationStr,
    max_video_duration: durationStr,
    video_max_duration: durationStr,
    video_trim_max_duration: durationStr,
    trim_max_duration: durationStr,
    gold_max_duration: durationStr,
    goldMaxDuration: durationStr,
    longer_video_duration: durationStr,
    longer_videos_duration: durationStr,
    longer_video_max_duration: durationStr,
    longer_videos_max_duration: durationStr,
    video_duration: durationStr,
    video_record_max_duration: durationStr,
    video_record_duration: durationStr,
    max_recorded_duration: durationStr,
    recording_max_duration: durationStr,
    recording_duration: durationStr,
    maximum_duration: durationStr,
    video_maximum_duration: durationStr,
    camera_video_maximum_duration: durationStr,
    video_recording_maximum_duration: durationStr,
    max_file_size: "104857600",
    max_upload_bytes: "104857600",
    video_quality_mbps: "0.9",
    video_quality_mbps_num: "0.9",
    upload_main_image_quality: "1.0",
    upload_main_image_size: "1440",
    // Full Mic & Audio
    video_sound_enabled: "true",
    microphone_enabled: "true",
    camera_microphone_enabled: "true",
    audio_session_deactivation_enabled: "true",
    audio_enabled: "true",
    mic_enabled: "true",
    record_audio_enabled: "true",
    video_audio_enabled: "true",
    camera_audio_enabled: "true",
    enable_microphone: "true",
    enable_mic: "true",
    enable_video_audio: "true",
    show_mic_button: "true",
    mic_button_enabled: "true",
    camera_mic_button_enabled: "true",
    allow_microphone: "true",
    can_record_audio: "true",
    audio_recording_enabled: "true",
    sound_enabled: "true",
    mute_button_enabled: "true",
    zoom_enabled: "true",
    camera_hdr_enabled: "true",
    camera_stabilization_enabled: "true",
    video_stabilization_enabled: "true",
    high_quality_video_playback: "true"
  });

  // ============================================================
  // 4. BẠN BÈ, GIỚI HẠN & ĐỀ XUẤT KẾT BẠN
  // ============================================================
  Object.assign(obj.entries, {
    max_friends_count: "999999",
    friend_limit_mode: "0",
    soft_friend_limit_threshold_count: "999999",
    show_friend_limit_on_cam: "false",
    signup_max_friends_count: "999999",
    celebrity_inbox_limit: "999999",
    friend_limit_geo_override: JSON.stringify({ experiments: {}, area_code_overrides: {} }),
    friends_sheet_locket_count_config: JSON.stringify({
      items: [
        { threshold: 0, icon_name: "heart" },
        { threshold: 1, icon_name: "heart.fill" },
        { threshold: 10, emoji: "🤍" },
        { threshold: 100, emoji: "💛" },
        { threshold: 500, emoji: "❤️‍🔥" },
        { threshold: 1000, emoji: "🌟🫶🌟" },
        { threshold: 2000, emoji: "✨💟✨" },
        { threshold: 5000, emoji: "⚡️😵‍💫⚡" },
        { threshold: 10000, emoji: "✨⚡️😱⚡✨" }
      ]
    }),
    friend_locket_count_config: JSON.stringify({
      items: [
        { threshold: 0, icon_name: "heart" },
        { threshold: 1, icon_name: "heart.fill" },
        { threshold: 10, emoji: "🤍" },
        { threshold: 100, emoji: "💛" },
        { threshold: 500, emoji: "❤️‍🔥" },
        { threshold: 1000, emoji: "✨💗✨" },
        { threshold: 2000, emoji: "✨️⭐️✨" },
        { threshold: 5000, emoji: "✨💎✨" },
        { threshold: 10000, emoji: "✨🔐💛✨" }
      ]
    }),
    new_friends_monitoring_enabled: "true",
    improved_friend_suggestions: "true",
    show_friend_suggestions_by_default: "true",
    emoji_friend_suggestions: "true",
    prompt_contact_permissions_on_search: "true",
    populate_phone_numbers_from_suggest_friends: "true",
    hide_friends_enabled: "true",
    hide_invite_links: "false",
    hide_skip_contacts: "true",
    show_all_contacts: "true",
    show_invite_suggestions: "true",
    show_no_friends_bottom_sheet: "false",
    signup_allow_skip_add_friends: "true",
    allow_any_country_code: "true",
    enable_friend_suggestions: "true",
    enable_mutual_friends: "true",
    allow_friend_requests_from_explore: "true"
  });

  // ============================================================
  // 5. MOMENTS, STREAK, CHAT & TƯƠNG TÁC
  // ============================================================
  try {
    var streak = JSON.parse(obj.entries.streak_config || "{}");
    streak.minimum_recovery_count = 0;
    streak.minimum_display_count = 0;
    streak.streak_freeze_enabled = true;
    streak.unlimited_streak_restores = true;
    streak.grace_period_days = 365;
    streak.recovery_window_days = 365;
    obj.entries.streak_config = JSON.stringify(streak);
  } catch (e) {}

  Object.assign(obj.entries, {
    moment_views_enabled: "true", moment_views_v2: "true",
    record_moment_views: "true", notify_moment_views: "true",
    get_moment_views_as_cloud_function: "true",
    moment_reactions_v2: "true", chat_reactions_enabled: "true",
    conversation_reactions: "true", typing_indicators_enabled: "true",
    unsend_message_enabled: "true", reply_prototype_enabled: "true",
    messages_integration: "true", conversations_enabled: "true",
    fetch_moments_in_conversation: "true", hide_chat_button: "false",
    groups_enabled: "true", send_to_self_only_mode: "always_enabled",
    time_travel_rewind_v2_enabled: "true", calendar_delete_moment_enabled: "true",
    calendar_rewind_enabled: "true", locket_yearbook_enabled: "true",
    yearbook_enabled: "true", year_in_review_enabled: "true",
    streak_freeze_enabled: "true", unlimited_streak_restores: "true",
    streak_grace_period_days: "365", streak_restore_without_gold: "true",
    anonymous_views_enabled: "true", stealth_views: "true",
    incognito_views_enabled: "true", hide_view_receipt: "true",
    music_caption_full_song_preview: "true", music_caption_lyrics_enabled: "true",
    audio_messages_enabled: "true", voice_messages_enabled: "true",
    voice_caption_enabled: "true", longer_audio_captions: "true",
    burst_reactions_enabled: "true", reaction_sound_effects: "true",
    custom_reactions_enabled: "true", ghost_mode_viewing: "true",
    read_receipts_disabled: "true", save_moment_without_watermark: "true",
    export_moment_raw_quality: "true", bypass_screenshot_detection: "true",
    stealth_screenshot_capture: "true", anti_screenshot_notify: "false",
    allow_screenshot_saving: "true", locket_yearbook_story_sharing_encouraged: "true",
    rollcall_enabled: "true", rollcall_comment_actions: "true",
    rollcall_profile_button: "true", rollcall_prompt_export_after_share: "true",
    rollcall_confirm_skip_tagging: "false", rollcall_tap_to_tag_enabled: "false"
  });

  // ============================================================
  // 6. WIDGET, KHUNG VIP & GIAO DIỆN
  // ============================================================
  Object.assign(obj.entries, {
    widget_frame_event_max_images: "10",
    android_widget_frame_event_enabled: "true",
    widget_badge_enabled: "true",
    widget_badge_v2: "true",
    widget_stale_state_enabled: "false",
    widget_last_sent_indicator: "false",
    widget_sync_token_reload_mode: "clearTokenNever",
    custom_widget_frames: "enabled",
    custom_widget_frames_enabled: "true",
    widget_frames_config: JSON.stringify({
      enabled: true,
      allow_custom_frames: true,
      unlock_all_styles: true,
      default_style: "royal_gold_vip",
      styles: [
        { id: "royal_gold_vip", name: "👑 VIP Royal Gold", border_style: "ornate_gold", crown_badge: true, badge_text: "VIP", corner_radius: 28.0, glow_effect: true, glow_color: "#FFD700", overlay_asset: "royal_crown_frame" },
        { id: "cyberpunk_neon", name: "⚡ Cyberpunk Neon Dark", border_style: "cyber_neon_glow", crown_badge: false, badge_text: "Cyber", corner_radius: 28.0, glow_effect: true, glow_color: "#00FFFF", overlay_asset: "cyberpunk_frame" },
        { id: "sweet_valentine", name: "💖 Sweet Valentine", border_style: "sweet_love_heart", crown_badge: false, badge_text: "Love", corner_radius: 28.0, glow_effect: true, glow_color: "#FF69B4", overlay_asset: "valentine_frame" },
        { id: "merry_christmas", name: "🎄 Giáng Sinh Tuyết Rơi", border_style: "christmas_snow_pine", crown_badge: false, badge_text: "Noel", corner_radius: 28.0, glow_effect: true, glow_color: "#00FF7F", overlay_asset: "christmas_frame" },
        { id: "halloween_spooky", name: "🎃 Halloween Night", border_style: "spooky_pumpkin_bat", crown_badge: false, badge_text: "Halloween", corner_radius: 28.0, glow_effect: true, glow_color: "#FF7518", overlay_asset: "halloween_frame" }
      ]
    }),
    widget_frame_styles: JSON.stringify([
      "royal_gold_vip", "cyberpunk_neon", "sweet_valentine",
      "merry_christmas", "halloween_spooky", "gold_luxury", "classic"
    ]),
    live_activity_onboarding: "true",
    live_activity_onboarding_variant: "friending",
    register_live_activity_push_to_start_token: "true",
    live_activity_remove_stale_start_token: "true",
    notification_preferences_live_activities: "true",
    notification_preferences: "true",
    notification_reply_body_visible: "true",
    prompt_notification_permissions_after_friending: "true",
    activity_bar_enabled: "true",
    journal_activity_bar_enabled: "true",
    journal_settings: JSON.stringify({
      debug_menu_enabled: false,
      focus_animation: true,
      compact_header: true,
      friends_button: true,
      reverse_scroll_direction: false,
      streak_visualization: true,
      streak_visualization_style: "gradient",
      streak_header_minimum_count: 0,
      streak_visualization_minimum_count: 1,
      overlay_indicators: { location: true, music: true, static_content: true, weather: true }
    }),
    qr_code_config: JSON.stringify({ profile_enabled: true, scanning_enabled: true }),
    custom_profile_pics: "true",
    profile_menu_v2_enabled: "true"
  });

  // ============================================================
  // 7. HỆ THỐNG & ĐỒNG BỘ
  // ============================================================
  Object.assign(obj.entries, {
    efficient_history_cache_invalidation: "true",
    timestamp_based_history_fetches: "true",
    get_latest_moment_v2: "true",
    fetch_users_from_cloud_function: "true",
    firestore_refresh_v2: "true",
    firestore_refresh_v3: "true",
    keychain_access_retries: "true",
    blocked_users_cached_sync_enabled: "true",
    beta_features_enabled: "true",
    safety_center: "true",
    help_center: "true",
    support_v2: "true",
    privacy_choices_setting: "true",
    request_att_permission: "true",
    invite_link_preview_variant: "4",
    share_history_config: JSON.stringify({ prompt_enabled: false, fetching_enabled: true }),
    use_thumbnails_for_sharing: "true",
    use_thumbnails_in_timeline: "true",
    persist_onboarding_step: "true",
    onboarding_contact_permission_step: "true",
    android_gold_subscription_override: "true"
  });

  // ============================================================
  // 8. OVERLAY & CAPTION TỰ CHỈNH (CHỮ + MÀU + ICON) + 2027
  // ============================================================
  function cap(id, text, colors, emoji, textColor) {
    return {
      overlay_id: "caption:" + id,
      source: "remote",
      caption: {
        background: { colors: colors },
        icon: { data: emoji || "", type: "emoji" },
        max_lines: 1,
        text: text,
        text_color: textColor || "#FFFFFFE6",
        type: "static_content"
      }
    };
  }

  function customCap(id, placeholder, colors, emoji) {
    return {
      overlay_id: "caption:" + id,
      source: "remote",
      caption: {
        background: { colors: colors },
        icon: { data: emoji || "✏️", type: "emoji" },
        max_lines: 2,
        placeholder: placeholder,
        text: "",
        text_color: "#FFFFFF",
        type: "custom_text",
        editable: true,
        allows_custom_color: true,
        allows_custom_emoji: true
      }
    };
  }

  Object.assign(obj.entries, {
    overlay_navigator_enabled: "true",
    captions_enabled: "true",
    custom_caption_enabled: "true",
    custom_captions_enabled: "true",
    caption_color_picker_enabled: "true",
    caption_custom_color_enabled: "true",
    caption_emoji_picker_enabled: "true",
    caption_icon_picker_enabled: "true",
    free_text_caption_enabled: "true",
    editable_captions_enabled: "true",
    music_caption_enabled: "true",
    music_caption_song_preview_enabled: "true",
    link_caption_link_enabled: "true",

    overlays_v2_config: JSON.stringify({
      suggestions_enabled: true,
      custom_text_enabled: true,
      custom_color_enabled: true,
      custom_emoji_enabled: true
    }),

    // Đưa standard, color_palette, custom lên đầu để luôn hiện nút gõ chữ + chọn màu + icon
    overlay_dynamic_captions: JSON.stringify([
      "standard", "color_palette", "custom", "music", "location", "weather",
      "time", "streak", "star_sign", "poll", "review", "locket_count",
      "party_time", "good_morning", "goodnight", "ootd", "miss_you",
      "thawngs_1", "thawngs_2027", "hello_2027", "tet_2027"
    ]),

    overlay_items: JSON.stringify([
      {
        section: "✏️ Tự Chỉnh Chữ, Màu & Icon",
        items: [
          { overlay_id: "caption:standard", source: "local", caption: { type: "standard" } },
          { overlay_id: "caption:color_palette", source: "local", caption: { type: "color_palette" } },
          { overlay_id: "caption:music", source: "local", caption: { type: "music" } },
          { overlay_id: "caption:location", source: "local", caption: { type: "location" } },
          { overlay_id: "caption:weather", source: "local", caption: { type: "weather" } },
          { overlay_id: "caption:time", source: "local", caption: { type: "time" } },
          { overlay_id: "caption:streak", source: "local", caption: { type: "streak" } },
          { overlay_id: "caption:star_sign", source: "local", caption: { type: "star_sign" } },
          { overlay_id: "caption:poll", source: "local", caption: { type: "poll" } },
          { overlay_id: "caption:review", source: "local", caption: { type: "review" } },
          { overlay_id: "caption:locket_count", source: "local", caption: { type: "locket_count" } },
          customCap("custom_free_dark", "Gõ chữ + chọn icon...", ["#111827", "#374151"], "✨"),
          customCap("custom_free_sunset", "Nhập caption tự do...", ["#DC2626", "#F59E0B"], "🔥"),
          customCap("custom_free_neon", "Viết gì đó thật chill...", ["#1E1B4B", "#7C3AED"], "💜")
        ]
      },
      {
        section: "🖤 Thawngs",
        items: [
          cap("thawngs_2", "Locket Gold by Thawngs", ["#0F172A", "#1E40AF"], "💙"),
          cap("thawngs_3", "I'm Lee Quang Thang", ["#00F0FF", "#7000FF", "#FF007A"], "👑"),
          cap("thawngs_2027", "Thawngs 2027", ["#0F172A", "#F59E0B"], "🔥")
        ]
      },
      {
        section: "🎆 Chào 2027",
        items: [
          cap("hello_2027", "Hello 2027!", ["#DC2626", "#F59E0B"], "🎆"),
          cap("countdown_2027", "Countdown 2027", ["#1E1B4B", "#7C3AED"], "🥂"),
          cap("manifest_2027", "Manifest 2027 giàu to", ["#065F46", "#F59E0B"], "💰"),
          cap("tet_2027", "Tết 2027 tới rồi", ["#B91C1C", "#FBBF24"], "🧧"),
          cap("dinh_mui_2027", "Đinh Mùi bứt phá", ["#991B1B", "#F97316"], "🐐"),
          cap("new_me_2027", "2027 phiên bản mới", ["#312E81", "#38BDF8"], "✨"),
          cap("li_xi_2027", "Xin nhẹ phong bao lì xì", ["#DC2626", "#EF4444"], "🧧"),
          cap("van_su_2027", "2027 vạn sự như ý", ["#BE185D", "#F472B6"], "🌸"),
          cap("thoat_e_2027", "2027 thoát ế thành công", ["#E11D48", "#FB7185"], "💘"),
          cap("khong_deadline_2027", "2027 né hết deadline", ["#0F766E", "#2DD4BF"], "🕊️"),
          cap("christmas_day_2026", "Giáng sinh an lành", ["#E53935", "#A81818"], "🎄")
        ]
      },
      {
        section: "🔥 Gen Z & Trend TikTok",
        items: [
          cap("dinh_noc", "Đỉnh nóc kịch trần", ["#EA580C", "#FACC15"], "🔥"),
          cap("vo_tri", "Khoảnh khắc vô tri", ["#475569", "#94A3B8"], "🫠"),
          cap("kiep_nan_82", "Kiếp nạn thứ 82", ["#7F1D1D", "#EF4444"], "🌪️"),
          cap("chua_lanh", "Đi chữa lành", ["#047857", "#34D399"], "🌿"),
          cap("mai_keo", "Mãi keo mãi mận", ["#9D174D", "#F472B6"], "💅"),
          cap("flex_nhe", "Flex nhẹ thôi nha", ["#1D4ED8", "#38BDF8"], "💎"),
          cap("toi_cong_chuyen", "Tới công chuyện luôn", ["#B91C1C", "#F97316"], "🚨"),
          cap("het_nuoc_cham", "Ngon hết nước chấm", ["#0F766E", "#2DD4BF"], "👌"),
          cap("chay_pho", "Lên đồ cháy phố", ["#18181B", "#F59E0B"], "⚡"),
          cap("over_hop", "Over hợp luôn á", ["#6D28D9", "#EC4899"], "✨"),
          cap("toang_that_roi", "Toang thật rồi", ["#F44336", "#B71C1C"], "🐉"),
          cap("hong_drama", "Hóng drama", ["#8A2387", "#F27121"], "🍿"),
          cap("cuoi_vcl", "Cười vcl m oi", ["#F7971E", "#FFEE58"], "😂", "#000000E6"),
          cap("vl_m_oi", "vl m ơi?", ["#1F1C2C", "#C9D6FF"], "😳"),
          cap("check_var", "Check VAR liền", ["#11998E", "#38EF7D"], "📺"),
          cap("oach_xa_lach", "oách xà lách", ["#11998E", "#38EF7D"], "🥬"),
          cap("het_cuu", "Này là hết cứu", ["#607D8B", "#455A64"], "❌"),
          cap("dien_anh", "Quá là điện ảnh", ["#26A69A", "#00897B"], "🎬"),
          cap("deadline", "Deadline dí tụt quần", ["#ED213A", "#93291E"], "🔥"),
          cap("tien_dau_ma_tieu", "Tiền đâu mà tiêu", ["#11998E", "#38EF7D"], "💸"),
          cap("ua_alo", "Ủa alo", ["#8E2DE2", "#4A00E0"], "📞"),
          cap("ua_alo_2", "Ủa alo?", ["#9C27B0", "#7B1FA2"], "❓"),
          cap("tinh_hoa_hoi_tu", "Tinh hoa hội tụ", ["#FFD700", "#FF8C00"], "✨", "#000000E6"),
          cap("ngoan_xinh_yeu", "Ngoan xinh yêu của ai?", ["#FFAFBD", "#FFC3A0"], "🌸", "#000000E6")
        ]
      },
      {
        section: "💕 Tình Yêu & Tâm Trạng",
        items: [
          cap("com_tro", "Phát cơm tró nhẹ", ["#E11D48", "#FDA4AF"], "🍚"),
          cap("me_chu_e", "Mê chữ ê kéo dài", ["#DB2777", "#F9A8D4"], "😍"),
          cap("em_nho_anhh", "em nhớ anhh", ["#FF6B81", "#FFB3C6"], "🥺"),
          cap("i_love_you", "i love you", ["#FF8FAB", "#FFE5EC"], "💗"),
          cap("cho_hun_mieng", "cho hun miếng coi", ["#F3AFC7", "#F4C9BB"], "😘"),
          cap("muon_duoc_om", "Muốn được ôm", ["#FF9A9E", "#FECFEF"], "🫂"),
          cap("iu_thi_noi", "iu thì nói, đừng có ngại", ["#FFD166", "#FFF3D0"], "🤭", "#000000E6"),
          cap("dating_time", "Dating Time!", ["#E91E63", "#F44336"], "💕"),
          cap("het_pin", "Hết pin cần sạc gấp", ["#334155", "#64748B"], "🪫"),
          cap("an_cu", "Tạm ẩn cư vài hôm", ["#1E293B", "#475569"], "😶‍🌫️"),
          cap("on_that", "Bất ổn thật sự", ["#636363", "#A2AB58"], "🫠"),
          cap("khong_cam_xuc", "Không cảm xúc", ["#434343", "#000000"], "🗿"),
          cap("overthinking", "Overthinking vai chưởng", ["#2C3E50", "#4CA1AF"], "🤯")
        ]
      },
      {
        section: "🎨 Decorative & Check-in",
        items: [
          cap("good_morning", "Good morning", ["#EF7402", "#EABF0F"], "☀️"),
          cap("goodnight", "Goodnight", ["#370C6F", "#575CD4"], "🌙"),
          cap("ootd", "OOTD", ["#FFFFFF", "#DBDBDB"], "🕶", "#101010E6"),
          cap("miss_you", "Miss you", ["#EC0C00", "#FF493F"], "🥰"),
          cap("party_time", "Party Time!", ["#5EFFF5", "#FCFF57"], "🪩", "#000000E6"),
          cap("coffee_time", "Coffee Time!", ["#4E342E", "#8D6E63"], "☕"),
          cap("mixue_time", "Mixue Time!", ["#FFF9C4", "#F8BBD0"], "🍦", "#000000E6"),
          cap("locket_time", "Locket Time!", ["#ECEFF1", "#B3E5FC"], "📷", "#000000E6"),
          cap("checkin_haiphong", "Hải Phòng City 🌊", ["#0F2027", "#2C5364"], "⚓"),
          cap("checkin_dalat", "Đà Lạt Sương Mù ☕", ["#134E5E", "#71B280"], "🌲"),
          cap("checkin_hanoi", "Hà Nội 36 Phố Phường 🏮", ["#C33764", "#1D2671"], "🏮"),
          cap("checkin_saigon", "Sài Gòn Hoa Lệ 🏙️", ["#FF416C", "#FF4B2B"], "🏙️"),
          cap("location_tokyo", "Shinjuku, Tokyo 🇯🇵", ["#ED213A", "#93291E"], "⛩️"),
          cap("location_paris", "Tháp Eiffel, Paris 🇫🇷", ["#141E30", "#243B55"], "🗼")
        ]
      }
    ])
  });

  // ============================================================
  // 9. LỌC HEADER CHUẨN + ÉP ETAG MỚI ĐỂ FIREBASE ACTIVATE NGAY
  // ============================================================
  var bodyStr = JSON.stringify(obj);
  var srcH = ($response && $response.headers) ? $response.headers : {};
  var headers = {};
  var dropH = [
    "etag", "cache-control", "pragma", "expires",
    "last-modified", "if-none-match", "alt-svc",
    "content-length", "content-encoding"
  ];
  var hKeys = Object.keys(srcH);
  for (var hi = 0; hi < hKeys.length; hi++) {
    var hk = hKeys[hi];
    if (dropH.indexOf(hk.toLowerCase()) === -1) {
      headers[hk] = srcH[hk];
    }
  }
  headers["Cache-Control"] = "no-store, no-cache, must-revalidate";
  headers["Pragma"] = "no-cache";
  headers["etag"] = '"thawngs-v35-' + bodyStr.length.toString(16) + '"';

  var out = {
    status: (typeof $task !== "undefined") ? "HTTP/1.1 200 OK" : 200,
    headers: headers,
    body: bodyStr
  };

  $done(out);
})();
