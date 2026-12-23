/* ============================================================
 * TVBox 直连影视聚合蜘蛛（TVBoxOS / q215613905 兼容）
 * ------------------------------------------------------------
 * 数据来源（从 zoo.ink/tvbox.html 页面列出的多个 TVBox 配置中
 * 提取出的“直连网站”资源来源，不使用网盘、不使用 maccms 采集站 API）：
 *   1. 厂长资源  https://www.4kcz.com
 *   2. 茶杯狐    https://www.cupfox.in
 *   3. 去看吧    https://qkan8.com
 *   4. 雪糕TV    https://www.xgitv.com
 *   5. 大师兄影视 https://dsxyxa.com
 *   6. 努努影院  https://www.nunuyy5.com
 *   7. 飞宇影院  http://ntfeiyu.com
 *   8. 88影视网  https://www.88ystv.cc
 * 每个站点的 ext 分别为 cz / cf / qk / xg / dsx / nu / fy / y88。
 * 仅保留：国内剧集/综艺/纪录片、电影（含外国电影）、动漫（含日本动漫）。
 * 不含：外国电视剧、外国综艺、网盘、采集站接口。
 * 仅供个人学习研究，请支持正版。
 * ============================================================ */

var UA = "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36";

var SITES = {
  cz: {
    name: "厂长资源",
    host: "https://www.4kcz.com",
    classes: [
      {type_id: "gcj", type_name: "国产剧"},
      {type_id: "fanju", type_name: "日本番剧"},
      {type_id: "zuixindianying", type_name: "电影·最新"},
      {type_id: "gaofenyingshi", type_name: "电影·高分"},
      {type_id: "dbtop250", type_name: "电影·豆瓣Top250"},
      {type_id: "huayudianying", type_name: "电影·华语"},
      {type_id: "oumeidianying", type_name: "电影·欧美"},
      {type_id: "hanguodianying", type_name: "电影·韩国"},
      {type_id: "ribendianying", type_name: "电影·日本"},
      {type_id: "movie_bt_tags/dozuo", type_name: "电影·动作"},
      {type_id: "movie_bt_tags/xiju", type_name: "电影·喜剧"},
      {type_id: "movie_bt_tags/kh", type_name: "电影·科幻"},
      {type_id: "movie_bt_tags/kubu", type_name: "电影·恐怖"},
      {type_id: "movie_bt_tags/juqing", type_name: "电影·剧情"},
      {type_id: "movie_bt_tags/aiqing", type_name: "电影·爱情"},
      {type_id: "dongmanjuchangban", type_name: "剧场版"}
    ]
  },
  cf: {
    name: "茶杯狐",
    host: "https://www.cupfox.in",
    classes: [
      {type_id: "anime", type_name: "动漫"},
      {type_id: "movie", type_name: "电影"},
      {type_id: "doc", type_name: "纪录片"}
    ]
  },
  qk: {
    name: "去看吧动漫",
    host: "https://qkan8.com",
    classes: [
      {type_id: "21", type_name: "日本动漫"},
      {type_id: "20", type_name: "国语动漫"},
      {type_id: "24", type_name: "剧场版"}
    ]
  },
  xg: {
    name: "雪糕TV",
    host: "https://www.xgitv.com",
    classes: [
      {type_id: "zilei8", type_name: "国产剧"},
      {type_id: "dongman", type_name: "动漫"},
      {type_id: "dianying", type_name: "电影"},
      {type_id: "zilei1", type_name: "动作片"},
      {type_id: "zilei2", type_name: "喜剧片"},
      {type_id: "zilei3", type_name: "爱情片"},
      {type_id: "zilei4", type_name: "科幻片"},
      {type_id: "zilei5", type_name: "恐怖片"},
      {type_id: "zilei6", type_name: "剧情片"},
      {type_id: "zilei7", type_name: "战争片"},
      {type_id: "jilupian", type_name: "纪录片"},
      {type_id: "zilei9", type_name: "港台剧"}
    ]
  },
  dsx: {
    name: "大师兄影视",
    host: "https://dsxyxa.com",
    classes: [
      {type_id: "13", type_name: "国产剧"},
      {type_id: "4", type_name: "樱花动漫"},
      {type_id: "1", type_name: "电影"},
      {type_id: "6", type_name: "动作片"},
      {type_id: "7", type_name: "喜剧片"},
      {type_id: "9", type_name: "科幻片"},
      {type_id: "10", type_name: "恐怖片"},
      {type_id: "11", type_name: "剧情片"},
      {type_id: "12", type_name: "战争片"},
      {type_id: "20", type_name: "纪录片"},
      {type_id: "29", type_name: "犯罪片"},
      {type_id: "14", type_name: "港台剧"},
      {type_id: "22", type_name: "内地综艺"}
    ]
  },
  nu: {
    name: "努努影院",
    host: "https://www.nunuyy5.com",
    classes: [
      {type_id: "anime", type_name: "动漫"},
      {type_id: "movie", type_name: "电影"}
    ]
  },
  fy: {
    name: "飞宇影院",
    host: "http://ntfeiyu.com",
    classes: [
      {type_id: "13", type_name: "国产剧"},
      {type_id: "44", type_name: "日韩动漫"},
      {type_id: "1", type_name: "电影"},
      {type_id: "5", type_name: "动作片"},
      {type_id: "6", type_name: "爱情片"},
      {type_id: "7", type_name: "科幻片"},
      {type_id: "8", type_name: "恐怖片"},
      {type_id: "9", type_name: "战争片"},
      {type_id: "10", type_name: "喜剧片"},
      {type_id: "11", type_name: "纪录片"},
      {type_id: "12", type_name: "剧情片"},
      {type_id: "25", type_name: "谍战片"},
      {type_id: "27", type_name: "悬疑片"},
      {type_id: "28", type_name: "动画片"},
      {type_id: "14", type_name: "港台剧"},
      {type_id: "39", type_name: "大陆综艺"},
      {type_id: "43", type_name: "国产动漫"}
    ]
  },
  y88: {
    name: "88影视网",
    host: "https://www.88ystv.cc",
    classes: [
      {type_id: "12", type_name: "国产剧"},
      {type_id: "31", type_name: "日本动漫"},
      {type_id: "1", type_name: "电影"},
      {type_id: "5", type_name: "动作片"},
      {type_id: "6", type_name: "喜剧片"},
      {type_id: "7", type_name: "爱情片"},
      {type_id: "8", type_name: "科幻片"},
      {type_id: "9", type_name: "恐怖片"},
      {type_id: "10", type_name: "剧情片"},
      {type_id: "11", type_name: "战争片"},
      {type_id: "17", type_name: "纪录片"},
      {type_id: "18", type_name: "冒险片"},
      {type_id: "19", type_name: "悬疑片"},
      {type_id: "20", type_name: "犯罪片"},
      {type_id: "26", type_name: "惊悚片"},
      {type_id: "27", type_name: "动画片"},
      {type_id: "16", type_name: "微电影"},
      {type_id: "13", type_name: "港台剧"},
      {type_id: "30", type_name: "国产动漫"}
    ]
  }
};

var SRC = "";
var _homeCache = {};

/* ------------------------- 基础工具 ------------------------- */

function init(ext) {
  var v = "";
  try {
    if (typeof ext === "string") {
      v = ext.trim();
      if (v.charAt(0) === "\"" && v.charAt(v.length - 1) === "\"") v = v.substring(1, v.length - 1);
      if (v.charAt(0) === "{" && v.charAt(v.length - 1) === "}") {
        var o = JSON.parse(v);
        v = String((o && (o.source || o.key || o.id)) || "");
      }
    } else if (ext && typeof ext === "object") {
      v = String(ext.source || ext.key || ext.id || "");
    }
  } catch (e) {
    v = "";
  }
  if (SITES[v]) SRC = v;
  else if (!SRC) SRC = "cz";
  return "";
}

function getSource() {
  if (SITES[SRC]) return SRC;
  return "cz";
}

function getSite() {
  return SITES[getSource()];
}

function htmlDecode(s) {
  s = String(s === undefined || s === null ? "" : s);
  s = s.replace(/&#x([0-9a-fA-F]+);/g, function (m, h) {
    try { return String.fromCharCode(parseInt(h, 16)); } catch (e) { return m; }
  });
  s = s.replace(/&#(\d+);/g, function (m, d) {
    try { return String.fromCharCode(parseInt(d, 10)); } catch (e) { return m; }
  });
  return s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, "\"")
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function stripTags(s) {
  return htmlDecode(String(s || "").replace(/<[^>]*>/g, " "))
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function absUrl(u, host) {
  u = htmlDecode(String(u || "").trim());
  if (!u) return "";
  if (/^https?:\/\//i.test(u)) return u;
  if (u.indexOf("//") === 0) return "https:" + u;
  if (u.charAt(0) === "/") return host + u;
  return host + "/" + u;
}

function addQuery(url, key, val) {
  return url + (url.indexOf("?") >= 0 ? "&" : "?") + key + "=" + val;
}

function rawRequest(url, ref) {
  var headers = {"User-Agent": UA, "Accept-Language": "zh-CN,zh;q=0.9"};
  if (ref) headers["Referer"] = ref;
  try {
    var raw = req(url, {headers: headers});
    if (!raw) return "";
    if (typeof raw === "string") return raw;
    return raw.content === undefined || raw.content === null ? "" : String(raw.content);
  } catch (e) {
    return "";
  }
}

function rawPostForm(url, fields, ref) {
  var headers = {"User-Agent": UA, "Accept-Language": "zh-CN,zh;q=0.9"};
  if (ref) headers["Referer"] = ref;
  try {
    var raw = req(url, {method: "POST", postType: "form", data: fields || {}, headers: headers});
    if (!raw) return "";
    if (typeof raw === "string") return raw;
    return raw.content === undefined || raw.content === null ? "" : String(raw.content);
  } catch (e) {
    return "";
  }
}

function fetchText(url, ref, tries) {
  var n = tries || 2;
  var s = "";
  for (var i = 0; i < n; i++) {
    s = rawRequest(url, ref);
    if (!s) break;
    if (s.length > 120 && s.indexOf("Just a moment") < 0 && s.indexOf("slg-title") < 0) return s;
  }
  return s || "";
}

function czFetch(url, ref) {
  var base = SITES.cz.host + "/";
  var s = "";
  for (var i = 0; i < 3; i++) {
    var u = addQuery(url, "_cb", String(Date.now()) + Math.floor(Math.random() * 9000 + 1000));
    s = rawRequest(u, ref || base);
    if (!s) break;
    if (s.length > 120 && s.indexOf("slg-title") < 0) return s;
  }
  return s || "";
}

function parseLooseJson(text) {
  try { return JSON.parse(text); } catch (e) { return null; }
}

/* ------------------------- 厂长资源 cz ------------------------- */

function czParseList(html) {
  var out = [], seen = {};
  var re = /<li[^>]*>([\s\S]*?)<\/li>/gi, m;
  while ((m = re.exec(html))) {
    var block = m[1];
    var idm = block.match(/\/movie\/(\d+)\.html/);
    if (!idm) continue;
    var id = idm[1];
    if (seen[id]) continue;
    var nm = block.match(/<h3[^>]*class="dytit"[^>]*>[\s\S]*?<a[^>]*>([\s\S]*?)<\/a>/i)
      || block.match(/<img[^>]*alt="([^"]*)"/i);
    var name = nm ? stripTags(nm[1]) : "";
    if (!name) continue;
    var pm = block.match(/data-original="([^"]+)"/i) || block.match(/<img[^>]*src="([^"]+)"/i);
    var pic = pm ? htmlDecode(pm[1]) : "";
    if (pic.indexOf("blank.gif") >= 0) pic = "";
    var rm = block.match(/<div[^>]*class="jidi"[^>]*>[\s\S]*?<span[^>]*>([\s\S]*?)<\/span>/i)
      || block.match(/<div[^>]*class="hdinfo"[^>]*>[\s\S]*?<span[^>]*>([\s\S]*?)<\/span>/i);
    seen[id] = true;
    out.push({
      vod_id: SITES.cz.host + "/movie/" + id + ".html",
      vod_name: name,
      vod_pic: pic,
      vod_remarks: rm ? stripTags(rm[1]) : ""
    });
  }
  return out;
}

function czCategory(tid, pg) {
  var path = String(tid).replace(/^\/+|\/+$/g, "");
  var url = SITES.cz.host + "/" + path;
  if (pg > 1) url += "/page/" + pg;
  var html = czFetch(url, SITES.cz.host + "/");
  var list = czParseList(html);
  var maxPage = pg;
  var re = /\/page\/(\d+)/g, m;
  while ((m = re.exec(html))) {
    var n = parseInt(m[1], 10);
    if (n > maxPage) maxPage = n;
  }
  var pagecount = list.length ? Math.max(pg, maxPage === pg ? pg + 1 : maxPage) : pg;
  if (maxPage > pg) pagecount = maxPage;
  return {page: pg, pagecount: pagecount, limit: list.length, total: list.length, list: list};
}

function czDetail(id) {
  var raw = String(id || "").trim();
  var url = raw;
  if (!/^https?:\/\//i.test(url)) {
    if (/^\d+$/.test(url)) url = SITES.cz.host + "/movie/" + url + ".html";
    else if (url.charAt(0) === "/") url = SITES.cz.host + url;
    else url = SITES.cz.host + "/" + url;
  }
  var html = czFetch(url, SITES.cz.host + "/");
  var name = "", pic = "", content = "", info = {};
  var m = html.match(/<div[^>]*class="moviedteail_tt"[^>]*>[\s\S]*?<h1[^>]*>([\s\S]*?)<\/h1>/i);
  if (m) name = stripTags(m[1]);
  if (!name) {
    m = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    if (m) {
      var tm = m[1].match(/《([^》]+)》/);
      name = stripTags(tm ? tm[1] : m[1]);
    }
  }
  m = html.match(/<div[^>]*class="dyimg[^"]*"[^>]*>[\s\S]*?<img[^>]*src="([^"]+)"/i)
    || html.match(/<div[^>]*class="dyimg[^"]*"[^>]*>[\s\S]*?<img[^>]*data-original="([^"]+)"/i);
  if (m) pic = htmlDecode(m[1]);
  var ulm = html.match(/<ul[^>]*class="moviedteail_list"[^>]*>([\s\S]*?)<\/ul>/i);
  if (ulm) {
    var lis = ulm[1].match(/<li[^>]*>[\s\S]*?<\/li>/gi) || [];
    for (var i = 0; i < lis.length; i++) {
      var mm = stripTags(lis[i]).match(/^([^：:]{1,8})[：:]\s*(.*)$/);
      if (mm) info[mm[1].trim()] = mm[2].trim();
    }
  }
  m = html.match(/<div[^>]*class="yp_context"[^>]*>([\s\S]*?)<\/div>/i);
  if (m) content = stripTags(m[1]);
  var eps = [], seen = {};
  var blockRe = /<div[^>]*class="paly_list_btn"[^>]*>([\s\S]*?)<\/div>/gi, bm;
  while ((bm = blockRe.exec(html))) {
    var aRe = /<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, am;
    while ((am = aRe.exec(bm[1]))) {
      var href = absUrl(am[1], SITES.cz.host);
      if (!href || seen[href]) continue;
      seen[href] = true;
      eps.push((stripTags(am[2]) || ("第" + (eps.length + 1) + "集")) + "$" + href);
    }
  }
  return {
    list: [{
      vod_id: raw,
      vod_name: name || "未知",
      vod_pic: pic,
      type_name: info["类型"] || "",
      vod_year: info["年份"] || "",
      vod_area: info["地区"] || "",
      vod_actor: info["主演"] && info["主演"] !== "false" ? info["主演"] : "",
      vod_director: info["导演"] || "",
      vod_content: content,
      vod_remarks: "",
      vod_play_from: "厂长资源",
      vod_play_url: eps.join("#")
    }]
  };
}

function extractStreamFromPlayer(html) {
  if (!html) return "";
  var m = html.match(/const\s+mysvg\s*=\s*['"]([^'"]+)['"]/i)
    || html.match(/var\s+mysvg\s*=\s*['"]([^'"]+)['"]/i);
  if (m && /^https?:\/\//i.test(m[1])) return htmlDecode(m[1]);
  m = html.match(/var\s+result_v2\s*=\s*(\{[\s\S]*?\});/i);
  if (m) {
    try {
      var obj = JSON.parse(m[1]);
      var data = obj && obj.data ? String(obj.data) : "";
      if (data) {
        var real = decodeURIComponent(data.split("").reverse().join(""));
        if (/^https?:\/\//i.test(real)) return real;
      }
    } catch (e) {}
  }
  m = html.match(/https?:\/\/[^"'\s<>]+\.(?:m3u8|mp4)(?:\?[^"'\s<>]*)?/i);
  if (m) return htmlDecode(m[0]);
  return "";
}

function czPlay(id) {
  var raw = String(id || "").trim();
  if (!raw) return {parse: 0, jx: 0, url: ""};
  if (/^https?:\/\//i.test(raw) && /\.(m3u8|mp4|flv)(\?|#|$)/i.test(raw)) {
    return {parse: 0, jx: 0, url: raw};
  }
  var pageUrl = /^https?:\/\//i.test(raw) ? raw
    : (raw.charAt(0) === "/" ? SITES.cz.host + raw : SITES.cz.host + "/" + raw);
  var html = czFetch(pageUrl, SITES.cz.host + "/");
  if (!html) return {parse: 0, jx: 0, url: ""};
  var direct = extractStreamFromPlayer(html);
  if (direct) return {parse: 0, jx: 0, url: direct, header: {"User-Agent": UA, "Referer": SITES.cz.host + "/"}};
  var fm = html.match(/<div[^>]*class="videoplay[^"]*"[^>]*>[\s\S]*?<iframe[^>]*src="([^"]+)"/i)
    || html.match(/<iframe[^>]*class="[^"]*viframe[^"]*"[^>]*src="([^"]+)"/i)
    || html.match(/<iframe[^>]*src="([^"]+)"/i);
  if (fm) {
    var iframe = absUrl(fm[1], SITES.cz.host);
    var um = iframe.match(/[?&]url=([^&]+)/);
    if (um) {
      var target = um[1];
      try { target = decodeURIComponent(target); } catch (e) {}
      if (/^https?:\/\//i.test(target) && /\.(m3u8|mp4|flv)(\?|#|$)/i.test(target)) {
        return {parse: 0, jx: 0, url: target};
      }
    }
    if (/\.(m3u8|mp4|flv)(\?|#|$)/i.test(iframe)) {
      return {parse: 0, jx: 0, url: iframe};
    }
    var ph = czFetch(iframe, pageUrl);
    var sv = extractStreamFromPlayer(ph);
    if (sv) return {parse: 0, jx: 0, url: sv, header: {"User-Agent": UA, "Referer": SITES.cz.host + "/"}};
    var dm = String(ph || "").match(/https?:\/\/[^"'\s<>]+\.(?:m3u8|mp4)(?:\?[^"'\s<>]*)?/i);
    if (dm) return {parse: 0, jx: 0, url: htmlDecode(dm[0]), header: {"User-Agent": UA, "Referer": SITES.cz.host + "/"}};
  }
  return {parse: 0, jx: 0, url: ""};
}

function czSearch(wd) {
  var url = addQuery(SITES.cz.host + "/nimasile?q=" + encodeURIComponent(wd), "_cb", String(Date.now()) + Math.floor(Math.random() * 9000 + 1000));
  var html = czFetch(url, SITES.cz.host + "/");
  return {list: czParseList(html)};
}

/* ------------------------- 茶杯狐 cf ------------------------- */

function cfParseList(html) {
  var out = [], seen = {};
  var parts = String(html || "").split(/<div class="jsx-\d+ movie-list-item[^"]*">/).slice(1);
  for (var i = 0; i < parts.length; i++) {
    var it = parts[i];
    var idm = it.match(/href="\/vod-detail\/(\d+)\.html"/);
    if (!idm) continue;
    var id = idm[1];
    if (seen[id]) continue;
    var nm = it.match(/movie-title">([^<]*)</);
    var name = nm ? stripTags(nm[1]) : "";
    if (!name) continue;
    var pm = it.match(/<img[^>]+src="([^"]+)"/) || it.match(/data-original="([^"]+)"/);
    var pic = pm ? absUrl(pm[1], SITES.cf.host) : "";
    var rm = it.match(/movie-rating">([^<]*)</);
    seen[id] = true;
    out.push({
      vod_id: id,
      vod_name: name,
      vod_pic: pic,
      vod_remarks: rm ? stripTags(rm[1]) : ""
    });
  }
  if (!out.length) {
    var re = /<a[^>]+href="(\/vod-detail\/(\d+)\.html)"[^>]*>([\s\S]*?)<\/a>/gi, m;
    while ((m = re.exec(html))) {
      var id2 = m[2];
      if (seen[id2]) continue;
      var t = m[3].match(/movie-title">([^<]*)</);
      if (!t) continue;
      seen[id2] = true;
      out.push({vod_id: id2, vod_name: stripTags(t[1]), vod_pic: SITES.cf.host + "/simg/" + id2 + ".jpg", vod_remarks: ""});
    }
  }
  return out;
}

function cfCategory(tid, pg) {
  var url = SITES.cf.host + "/type/" + tid + "/?page=" + pg;
  var html = fetchText(url, SITES.cf.host + "/", 2);
  var list = cfParseList(html);
  var maxPage = 0;
  var re = /\/type\/[^"\/]+\/\?page=(\d+)/g, m;
  while ((m = re.exec(html))) {
    var n = parseInt(m[1], 10);
    if (n > maxPage) maxPage = n;
  }
  var pagecount = list.length ? pg + 1 : pg;
  return {page: pg, pagecount: pagecount, limit: list.length, total: list.length, list: list};
}

function cfDetail(id) {
  var raw = String(id || "").trim();
  var idm = raw.match(/^(\d+)$/) || raw.match(/vod-detail\/(\d+)/) || raw.match(/^(\d+)/);
  var vid = idm ? idm[1] : raw;
  var url = SITES.cf.host + "/vod-detail/" + vid + ".html";
  var html = fetchText(url, SITES.cf.host + "/", 2);
  var name = "";
  var m = html.match(/<span class="jsx-\d+ movie-list-title">([^<]+)<\/span>/);
  if (m) name = stripTags(m[1]);
  if (!name) {
    m = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    if (m) name = stripTags(m[1]).replace(/在线观看.*$/, "").replace(/\s+-\s+茶杯狐.*$/, "");
  }
  var subjects = [];
  var block = html.match(/<div class="jsx-\d+ movie-list-subject-block">([\s\S]*?)<\/div>/);
  if (block) {
    var sre = /<span class="jsx-\d+ movie-list-subject[^"]*">([^<]*)<\/span>/g, sm;
    while ((sm = sre.exec(block[1]))) {
      var st = stripTags(sm[1]);
      if (st) subjects.push(st);
    }
  }
  var eps = [];
  var ere = /<span[^>]*ep_slug="([^"]+)"[^>]*>([\s\S]*?)<\/span>/g, em;
  while ((em = ere.exec(html))) {
    var slug = em[1];
    var epName = stripTags(em[2]) || slug;
    if (slug) eps.push({slug: slug, name: epName});
  }
  eps.reverse();
  var urls = [];
  for (var i = 0; i < eps.length; i++) {
    urls.push(eps[i].name + "$" + vid + "-" + eps[i].slug);
  }
  return {
    list: [{
      vod_id: raw,
      vod_name: name || "未知",
      vod_pic: SITES.cf.host + "/simg/" + vid + ".jpg",
      type_name: subjects.slice(0, 3).join(" "),
      vod_year: subjects.filter(function (x) { return /^\d{4}$/.test(x); })[0] || "",
      vod_area: "",
      vod_actor: "",
      vod_director: "",
      vod_content: "",
      vod_remarks: "",
      vod_play_from: "茶杯狐",
      vod_play_url: urls.join("#")
    }]
  };
}

function cfPlay(id) {
  var raw = String(id || "").trim();
  if (!raw) return {parse: 0, jx: 0, url: ""};
  if (/^https?:\/\//i.test(raw) && /\.(m3u8|mp4|flv)(\?|#|$)/i.test(raw)) {
    return {parse: 0, jx: 0, url: raw};
  }
  var m = raw.match(/^(\d+)-([^$#]+)$/);
  var url = m ? (SITES.cf.host + "/tea/" + m[1] + "-" + m[2]) : raw;
  var text = fetchText(url, SITES.cf.host + "/", 2);
  var data = parseLooseJson(text);
  if (data) {
    var plays = data.video_plays || [];
    for (var i = 0; i < plays.length; i++) {
      var pdata = plays[i] && plays[i].play_data ? String(plays[i].play_data) : "";
      if (/^https?:\/\//i.test(pdata)) {
        return {parse: 0, jx: 0, url: pdata, header: {"User-Agent": UA, "Referer": SITES.cf.host + "/"}};
      }
    }
  }
  var dm = String(text || "").match(/https?:\/\/[^"'\s<>]+\.(?:m3u8|mp4)(?:\?[^"'\s<>]*)?/i);
  if (dm) return {parse: 0, jx: 0, url: dm[0], header: {"User-Agent": UA, "Referer": SITES.cf.host + "/"}};
  return {parse: 0, jx: 0, url: ""};
}

function cfSearch(wd) {
  var url = SITES.cf.host + "/search?q=" + encodeURIComponent(wd);
  var html = fetchText(url, SITES.cf.host + "/", 2);
  return {list: cfParseList(html)};
}

/* ------------------------- 去看吧 qk ------------------------- */

function qkParseList(html) {
  var out = [], seen = {};
  var parts = String(html || "").split(/class="fed-list-item/).slice(1);
  for (var i = 0; i < parts.length; i++) {
    var it = parts[i];
    var idm = it.match(/\/vod\/detail\/id\/(\d+)\.html/);
    if (!idm) continue;
    var id = idm[1];
    if (seen[id]) continue;
    var nm = it.match(/class="fed-list-title[^"]*"[^>]*>([^<]*)</);
    var name = nm ? stripTags(nm[1]) : "";
    if (!name) continue;
    var pm = it.match(/data-original="([^"]+)"/);
    var rm = it.match(/class="fed-list-remarks[^"]*"[^>]*>([^<]*)</);
    seen[id] = true;
    out.push({
      vod_id: id,
      vod_name: name,
      vod_pic: pm ? htmlDecode(pm[1]) : "",
      vod_remarks: rm ? stripTags(rm[1]) : ""
    });
  }
  return out;
}

function b64decode(src) {
  var table = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  var s = String(src || "").replace(/[^A-Za-z0-9+/=]/g, "").replace(/=+$/, "");
  var out = "";
  for (var i = 0; i < s.length; i += 4) {
    var ch2 = s.charAt(i + 1);
    var ch3 = s.charAt(i + 2);
    var ch4 = s.charAt(i + 3);
    var c2 = ch2 ? table.indexOf(ch2) : -1;
    var c3 = ch3 ? table.indexOf(ch3) : -1;
    var c4 = ch4 ? table.indexOf(ch4) : -1;
    var n = (table.indexOf(s.charAt(i)) << 18) | ((c2 < 0 ? 0 : c2) << 12) | ((c3 < 0 ? 0 : c3) << 6) | (c4 < 0 ? 0 : c4);
    out += String.fromCharCode((n >> 16) & 255);
    if (c3 >= 0) out += String.fromCharCode((n >> 8) & 255);
    if (c4 >= 0) out += String.fromCharCode(n & 255);
  }
  return out;
}

function qkCategory(tid, pg) {
  var url = SITES.qk.host + "/index.php/vod/show/id/" + tid + (pg > 1 ? "/page/" + pg : "") + ".html";
  var html = fetchText(url, SITES.qk.host + "/", 2);
  var list = qkParseList(html);
  var maxPage = 0;
  var re = /\/page\/(\d+)/g, m;
  while ((m = re.exec(html))) {
    var n = parseInt(m[1], 10);
    if (n > maxPage) maxPage = n;
  }
  var pagecount = maxPage > pg ? maxPage : (list.length >= 20 ? pg + 1 : pg);
  return {page: pg, pagecount: pagecount, limit: list.length, total: list.length, list: list};
}

function qkDetail(id) {
  var raw = String(id || "").trim();
  var idm = raw.match(/^(\d+)$/) || raw.match(/\/id\/(\d+)\.html/);
  var vid = idm ? idm[1] : raw;
  var url = SITES.qk.host + "/index.php/vod/detail/id/" + vid + ".html";
  var html = fetchText(url, SITES.qk.host + "/", 2);
  var name = "", pic = "", content = "", remarks = "";
  var m = html.match(/<h1[^>]*>[\s\S]*?<a[^>]*>([\s\S]*?)<\/a>/i);
  if (m) name = stripTags(m[1]);
  m = html.match(/class="fed-deta-images[\s\S]{0,400}?data-original="([^"]+)"/i);
  if (m) pic = htmlDecode(m[1]);
  m = html.match(/class="fed-part-esan">[\s\S]*?<span[^>]*>([\s\S]*?)<\/span>/i);
  if (m) content = stripTags(m[1]).replace(/^(剧情)?(简介)?[：:]\s*/, "");
  if (!content) {
    m = html.match(/<meta name="description" content="([^"]*)"/i);
    if (m) content = stripTags(m[1]).replace(/^.*?剧情(简介)?[：:]/, "").replace(/^.*?简介[：:]/, "");
  }
  m = html.match(/class="fed-list-remarks[^"]*"[^>]*>([^<]*)</i);
  if (m) remarks = stripTags(m[1]);

  var tabs = [], tre = /<li class="fed-play-btns[^"]*"[^>]*>\s*<a[^>]*>([\s\S]*?)<\/a>/gi, tm;
  while ((tm = tre.exec(html))) {
    var tabName = stripTags(tm[1]);
    if (tabName && tabs[tabs.length - 1] !== tabName) tabs.push(tabName);
  }
  var froms = [], urls = [];
  var parts = String(html).split(/<div class="fed-play-item/).slice(1);
  for (var i = 0; i < parts.length; i++) {
    var links = [];
    var are = /<a[^>]+href="(\/index\.php\/vod\/play\/[^"]+)"[^>]*>([^<]*)<\/a>/gi, am;
    while ((am = are.exec(parts[i]))) {
      var href = absUrl(am[1], SITES.qk.host);
      if (!href) continue;
      links.push((stripTags(am[2]) || ("第" + (links.length + 1) + "集")) + "$" + href);
    }
    if (links.length) {
      froms.push(tabs[i] || ("线路" + (froms.length + 1)));
      urls.push(links.join("#"));
    }
  }
  return {
    list: [{
      vod_id: raw,
      vod_name: name || "未知",
      vod_pic: pic,
      type_name: "",
      vod_year: "",
      vod_area: "",
      vod_actor: "",
      vod_director: "",
      vod_content: content,
      vod_remarks: remarks,
      vod_play_from: froms.join("$$$"),
      vod_play_url: urls.join("$$$")
    }]
  };
}

function qkPlay(id) {
  var raw = String(id || "").trim();
  if (!raw) return {parse: 0, jx: 0, url: ""};
  var page = /^https?:\/\//i.test(raw) ? raw : absUrl(raw, SITES.qk.host);
  var html = fetchText(page, SITES.qk.host + "/", 2);
  var dm = String(html || "").match(/data-play="([^"]*)"/i);
  if (dm && dm[1]) {
    var data = dm[1];
    var enc = data.length > 3 ? data.substring(3) : data;
    var url = b64decode(enc);
    if (/^https?:\/\//i.test(url)) {
      return {parse: 0, jx: 0, url: url, header: {"User-Agent": UA, "Referer": SITES.qk.host + "/"}};
    }
  }
  var fallback = String(html || "").match(/https?:\/\/[^"'\s<>]+\.(?:m3u8|mp4)(?:\?[^"'\s<>]*)?/i);
  if (fallback) {
    return {parse: 0, jx: 0, url: htmlDecode(fallback[0]), header: {"User-Agent": UA, "Referer": SITES.qk.host + "/"}};
  }
  return {parse: 1, jx: 1, url: page};
}

function qkSearch(wd, pg) {
  var page = pg || 1;
  var url = SITES.qk.host + "/index.php/vod/search/page/" + page + "/wd/" + encodeURIComponent(wd) + ".html";
  var html = fetchText(url, SITES.qk.host + "/", 2);
  var out = [], seen = {};
  var parts = String(html || "").split(/class="fed-deta-info/).slice(1);
  for (var i = 0; i < parts.length; i++) {
    var it = parts[i];
    var idm = it.match(/\/vod\/detail\/id\/(\d+)\.html/);
    if (!idm) continue;
    var id = idm[1];
    if (seen[id]) continue;
    var nm = it.match(/<h1[^>]*>[\s\S]*?<a[^>]*>([\s\S]*?)<\/a>/i);
    var name = nm ? stripTags(nm[1]) : "";
    if (!name) continue;
    var pm = it.match(/data-original="([^"]+)"/) || it.match(/<img[^>]+src="([^"]+)"/);
    var rm = it.match(/class="fed-list-remarks[^"]*"[^>]*>([^<]*)</i);
    seen[id] = true;
    out.push({vod_id: id, vod_name: name, vod_pic: pm ? htmlDecode(pm[1]) : "", vod_remarks: rm ? stripTags(rm[1]) : ""});
  }
  if (!out.length) out = qkParseList(html);
  return {list: out};
}

/* ------------------------- 雪糕TV xg ------------------------- */

function xgParseList(html) {
  var out = [], seen = {};
  var re = /<li class="hl-list-item[^"]*">([\s\S]*?)<\/li>/gi, m;
  while ((m = re.exec(html))) {
    var it = m[1];
    var am = it.match(/<a[^>]+href="([^"]*\/voddetail\/(\d+)\.html)"[^>]*>/i);
    if (!am) continue;
    var id = am[2];
    if (seen[id]) continue;
    var titleM = am[0].match(/title="([^"]*)"/i) || it.match(/class="hl-item-title[^"]*"[\s\S]*?<a[^>]*>([\s\S]*?)<\/a>/i);
    var name = titleM ? stripTags(titleM[1]) : "";
    if (!name) continue;
    var pm = it.match(/data-original="([^"]+)"/i) || it.match(/<img[^>]+src="([^"]+)"/i);
    var rm = it.match(/class="[^"]*remarks[^"]*">([\s\S]*?)<\/span>/i);
    seen[id] = true;
    out.push({
      vod_id: id,
      vod_name: name,
      vod_pic: pm ? absUrl(pm[1], SITES.xg.host) : "",
      vod_remarks: rm ? stripTags(rm[1]) : ""
    });
  }
  if (!out.length) {
    var are = /<a class="hl-item-thumb[^"]*" href="([^"]*\/voddetail\/(\d+)\.html)" title="([^"]*)" data-original="([^"]*)"/gi, a;
    while ((a = are.exec(html))) {
      if (seen[a[2]]) continue;
      seen[a[2]] = true;
      out.push({vod_id: a[2], vod_name: stripTags(a[3]), vod_pic: absUrl(a[4], SITES.xg.host), vod_remarks: ""});
    }
  }
  return out;
}

function xgCategory(tid, pg) {
  var url = pg > 1
    ? (SITES.xg.host + "/vodshow/" + tid + "--------" + pg + "---.html")
    : (SITES.xg.host + "/vodshow/" + tid + "-----------.html");
  var html = fetchText(url, SITES.xg.host + "/", 2);
  var list = xgParseList(html);
  var maxPage = 0;
  var re = new RegExp("vodshow/" + tid + "--------(\\d+)---\\.html", "g"), m;
  while ((m = re.exec(html))) {
    var n = parseInt(m[1], 10);
    if (n > maxPage) maxPage = n;
  }
  var pagecount = maxPage > pg ? maxPage : (list.length ? pg + 1 : pg);
  return {page: pg, pagecount: pagecount, limit: list.length, total: list.length, list: list};
}

function xgDetail(id) {
  var raw = String(id || "").trim();
  var idm = raw.match(/^(\d+)$/) || raw.match(/voddetail\/(\d+)\.html/);
  var vid = idm ? idm[1] : raw;
  var url = SITES.xg.host + "/voddetail/" + vid + ".html";
  var html = fetchText(url, SITES.xg.host + "/", 2);
  var name = "", pic = "", content = "", remarks = "";
  var m = html.match(/<h2[^>]*class="[^"]*hl-dc-title[^"]*"[^>]*>([\s\S]*?)<\/h2>/i);
  if (m) name = stripTags(m[1]);
  if (!name) {
    m = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    if (m) {
      var tm = m[1].match(/《([^》]+)》/);
      name = stripTags(tm ? tm[1] : m[1]);
    }
  }
  m = html.match(/<div class="hl-dc-pic">[\s\S]*?data-original="([^"]+)"/i)
    || html.match(/<span class="hl-item-thumb[^"]*"[^>]*data-original="([^"]+)"/i);
  if (m) pic = absUrl(m[1], SITES.xg.host);
  m = html.match(/class="hl-content-text[^"]*"[^>]*>([\s\S]*?)<\/span>/i)
    || html.match(/<meta name="description" content="([^"]*)"/i);
  if (m) content = stripTags(m[1]).replace(/^.*?剧情介绍[：:]/, "");
  m = html.match(/class="[^"]*remarks[^"]*"[^>]*>([\s\S]*?)<\/span>/i);
  if (m) remarks = stripTags(m[1]);

  var tabs = [], tre = /<a[^>]*class="hl-tabs-btn[^"]*"[^>]*alt="([^"]*)"/gi, tm;
  while ((tm = tre.exec(html))) {
    var tn = stripTags(tm[1]);
    if (tn) tabs.push(tn);
  }
  if (!tabs.length) {
    var tre2 = /<a[^>]*class="hl-tabs-btn[^"]*"[^>]*>([\s\S]*?)<\/a>/gi, tm2;
    while ((tm2 = tre2.exec(html))) {
      var tn2 = stripTags(tm2[1]);
      if (tn2) tabs.push(tn2);
    }
  }
  var froms = [], urls = [];
  var lre = /<ul class="hl-plays-list[^"]*"[^>]*>([\s\S]*?)<\/ul>/gi, lm;
  while ((lm = lre.exec(html))) {
    var links = [];
    var are = /<a[^>]+href="([^"]*\/vodplay\/[^"]+)"[^>]*>([^<]*)<\/a>/gi, am;
    while ((am = are.exec(lm[1]))) {
      var href = absUrl(am[1], SITES.xg.host);
      if (!href) continue;
      links.push((stripTags(am[2]) || ("第" + (links.length + 1) + "集")) + "$" + href);
    }
    if (links.length) {
      froms.push(tabs[froms.length] || ("线路" + (froms.length + 1)));
      urls.push(links.join("#"));
    }
  }
  return {
    list: [{
      vod_id: raw,
      vod_name: name || "未知",
      vod_pic: pic,
      type_name: "",
      vod_year: "",
      vod_area: "",
      vod_actor: "",
      vod_director: "",
      vod_content: content,
      vod_remarks: remarks,
      vod_play_from: froms.join("$$$"),
      vod_play_url: urls.join("$$$")
    }]
  };
}

function playerDataUrl(html) {
  if (!html) return "";
  var m = html.match(/player_[a-zA-Z0-9_]*\s*=\s*(\{[\s\S]*?\})\s*<\/script>/i);
  var obj = null;
  if (m) obj = parseLooseJson(m[1]);
  if (obj && obj.url) {
    var u = String(obj.url);
    if (u.indexOf("%") >= 0) {
      try { u = decodeURIComponent(u); } catch (e) {}
    }
    if (u.indexOf("//") === 0) u = "https:" + u;
    if (/^https?:\/\//i.test(u)) return u;
  }
  var dm = String(html).match(/https?:\/\/[^"'\s<>]+\.(?:m3u8|mp4)(?:\?[^"'\s<>]*)?/i);
  if (dm) return htmlDecode(dm[0]).replace(/\\\//g, "/");
  return "";
}

function xgPlay(id) {
  var raw = String(id || "").trim();
  if (!raw) return {parse: 0, jx: 0, url: ""};
  if (/^https?:\/\//i.test(raw) && /\.(m3u8|mp4|flv)(\?|#|$)/i.test(raw)) {
    return {parse: 0, jx: 0, url: raw};
  }
  var page = /^https?:\/\//i.test(raw) ? raw : absUrl(raw, SITES.xg.host);
  var html = fetchText(page, SITES.xg.host + "/", 2);
  var url = playerDataUrl(html);
  if (url) return {parse: 0, jx: 0, url: url, header: {"User-Agent": UA, "Referer": SITES.xg.host + "/"}};
  return {parse: 1, jx: 1, url: page};
}

function xgSearch(wd) {
  var url = SITES.xg.host + "/vodsearch/-------------.html?wd=" + encodeURIComponent(wd);
  var html = fetchText(url, SITES.xg.host + "/", 2);
  return {list: xgParseList(html)};
}

/* ------------------------- 大师兄影视 dsx ------------------------- */

function dsxAllowed(catText, areaText) {
  var t = String(catText || "");
  var a = String(areaText || "");
  var bad = ["欧美剧", "日韩剧", "日本剧", "韩国剧", "日剧", "韩剧", "美剧", "泰国剧", "泰剧", "海外剧",
    "欧美综艺", "日韩综艺", "日本综艺", "韩国综艺", "海外综艺", "新马泰综艺", "泰国综艺"];
  for (var i = 0; i < bad.length; i++) {
    if (t.indexOf(bad[i]) >= 0 || a.indexOf(bad[i]) >= 0) return false;
  }
  var combined = t + " " + a;
  if (/(剧|连续剧)$/.test(t) || t.indexOf("电视剧") >= 0) {
    if (!/(国产|大陆|内地|中国|港台|香港|台湾)/.test(combined)) return false;
  }
  if (t.indexOf("综艺") >= 0) {
    if (!/(内地|大陆|国产|中国|港台|香港|台湾)/.test(combined)) return false;
  }
  return true;
}

function dsxParseList(html, filterSearch) {
  var out = [], seen = {};
  var re = /<li class="col-lg[^"]*">([\s\S]*?)<\/li>/gi, m;
  while ((m = re.exec(html))) {
    var it = m[1];
    if (it.indexOf("dqvoddetail") < 0) continue;
    var am = it.match(/<a[^>]*class="myui-vodlist__thumb[^"]*"[^>]*href="([^"]*dqvoddetail\/(\d+)\.html)"[^>]*>/i)
      || it.match(/href="([^"]*dqvoddetail\/(\d+)\.html)"[^>]*title="([^"]*)"/i);
    if (!am) continue;
    var id = am[2];
    if (seen[id]) continue;
    var titleM = am[0].match(/title="([^"]*)"/i) || it.match(/<h4[^>]*class="title[^"]*"[^>]*>[\s\S]*?<a[^>]*>([\s\S]*?)<\/a>/i);
    var name = titleM ? stripTags(titleM[1]) : "";
    if (!name) continue;
    var pm = it.match(/data-original="([^"]+)"/i) || it.match(/<img[^>]+src="([^"]+)"/i);
    var rm = it.match(/<span class="pic-text[^"]*">([\s\S]*?)<\/span>/i);
    var mm = it.match(/<p class="text[^"]*">([\s\S]*?)<\/p>/i);
    var meta = mm ? stripTags(mm[1]) : "";
    if (filterSearch && !dsxAllowed(meta, "")) continue;
    seen[id] = true;
    out.push({
      vod_id: id,
      vod_name: name,
      vod_pic: pm ? absUrl(pm[1], SITES.dsx.host) : "",
      vod_remarks: rm ? stripTags(rm[1]) : ""
    });
  }
  return out;
}

function dsxCategory(tid, pg) {
  var url = pg > 1
    ? (SITES.dsx.host + "/dqvodshow/" + tid + "--------" + pg + "---.html")
    : (SITES.dsx.host + "/dqvodshow/" + tid + "-----------.html");
  var html = fetchText(url, SITES.dsx.host + "/", 2);
  var list = dsxParseList(html, false);
  var maxPage = 0;
  var re = new RegExp("dqvodshow/" + tid + "-[^\"]*?(\\d+)---\\.html", "g"), m;
  while ((m = re.exec(html))) {
    var n = parseInt(m[1], 10);
    if (n > maxPage) maxPage = n;
  }
  var pagecount = maxPage > pg ? maxPage : (list.length >= 20 ? pg + 1 : pg);
  return {page: pg, pagecount: pagecount, limit: list.length, total: list.length, list: list};
}

function dsxDetail(id) {
  var raw = String(id || "").trim();
  var idm = raw.match(/^(\d+)$/) || raw.match(/dqvoddetail\/(\d+)\.html/);
  var vid = idm ? idm[1] : raw;
  var url = SITES.dsx.host + "/dqvoddetail/" + vid + ".html";
  var html = fetchText(url, SITES.dsx.host + "/", 2);
  var name = "", pic = "", content = "", remarks = "";
  var m = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  if (m) name = stripTags(m[1]);
  m = html.match(/class="myui-content__thumb"[\s\S]{0,400}?data-original="([^"]+)"/i);
  if (m) pic = absUrl(m[1], SITES.dsx.host);
  m = html.match(/<meta name="description" content="([^"]*)"/i);
  if (m) content = stripTags(m[1]).replace(/^.*?剧情[：:]/, "");
  m = html.match(/<span class="text-muted">简介：<\/span>([\s\S]*?)<a /i);
  if (m && stripTags(m[1])) content = stripTags(m[1]);
  m = html.match(/<span class="pic-text[^"]*">([\s\S]*?)<\/span>/i);
  if (m) remarks = stripTags(m[1]);

  var tabs = [];
  var tre = /<a[^>]*href="#playlist(\d+)"[^>]*>([^<]*)<\/a>/gi, tm;
  while ((tm = tre.exec(html))) {
    var tabName = stripTags(tm[2]);
    if (tabName) tabs.push({id: tm[1], name: tabName});
  }
  var froms = [], urls = [], used = {};
  for (var ti = 0; ti < tabs.length; ti++) {
    var pid = tabs[ti].id;
    var blockRe = new RegExp("<div id=\"playlist" + pid + "\"[^>]*>([\\s\\S]*?)<\\/div>", "i");
    var bm = html.match(blockRe);
    if (!bm) continue;
    var links = [];
    var are = /<a[^>]+href="([^"]*\/dqvodplay\/[^"]+)"[^>]*>([^<]*)<\/a>/gi, am;
    while ((am = are.exec(bm[1]))) {
      var href = absUrl(am[1], SITES.dsx.host);
      if (!href || used[href]) continue;
      used[href] = true;
      links.push((stripTags(am[2]) || ("第" + (links.length + 1) + "集")) + "$" + href);
    }
    if (links.length) {
      froms.push(tabs[ti].name);
      urls.push(links.join("#"));
    }
  }
  if (!froms.length) {
    var ulre = /<ul class="myui-content__list[^"]*"[^>]*>([\s\S]*?)<\/ul>/gi, um;
    var idx = 0;
    while ((um = ulre.exec(html))) {
      var links2 = [];
      var are2 = /<a[^>]+href="([^"]*\/dqvodplay\/[^"]+)"[^>]*>([^<]*)<\/a>/gi, am2;
      while ((am2 = are2.exec(um[1]))) {
        var href2 = absUrl(am2[1], SITES.dsx.host);
        if (!href2 || used[href2]) continue;
        used[href2] = true;
        links2.push((stripTags(am2[2]) || ("第" + (links2.length + 1) + "集")) + "$" + href2);
      }
      if (links2.length) {
        idx++;
        froms.push("线路" + idx);
        urls.push(links2.join("#"));
      }
    }
  }
  return {
    list: [{
      vod_id: raw,
      vod_name: name || "未知",
      vod_pic: pic,
      type_name: "",
      vod_year: "",
      vod_area: "",
      vod_actor: "",
      vod_director: "",
      vod_content: content,
      vod_remarks: remarks,
      vod_play_from: froms.join("$$$"),
      vod_play_url: urls.join("$$$")
    }]
  };
}

function dsxPlay(id) {
  var raw = String(id || "").trim();
  if (!raw) return {parse: 0, jx: 0, url: ""};
  if (/^https?:\/\//i.test(raw) && /\.(m3u8|mp4|flv)(\?|#|$)/i.test(raw)) {
    return {parse: 0, jx: 0, url: raw};
  }
  var page = /^https?:\/\//i.test(raw) ? raw : absUrl(raw, SITES.dsx.host);
  var html = fetchText(page, SITES.dsx.host + "/", 2);
  var url = playerDataUrl(html);
  if (url) return {parse: 0, jx: 0, url: url, header: {"User-Agent": UA, "Referer": SITES.dsx.host + "/"}};
  return {parse: 1, jx: 1, url: page};
}

function dsxSearch(wd) {
  var url = SITES.dsx.host + "/dqvodsearch/-------------.html?wd=" + encodeURIComponent(wd);
  var html = fetchText(url, SITES.dsx.host + "/", 2);
  var out = [], seen = {};
  var parts = String(html || "").split(/<li class="[^"]*(?:active|top-line-dot)[^"]*">/).slice(1);
  for (var i = 0; i < parts.length; i++) {
    var it = parts[i];
    var idm = it.match(/dqvoddetail\/(\d+)\.html/);
    if (!idm) continue;
    var id = idm[1];
    if (seen[id]) continue;
    var cm = it.match(/分类：<\/span>([\s\S]*?)<\/p>/i);
    var am = it.match(/地区：<\/span>([\s\S]*?)<\/p>/i);
    var cat = cm ? stripTags(cm[1]).replace(/<[^>]*>/g, "").split(" ")[0] : "";
    var area = am ? stripTags(am[1]).split(" ")[0] : "";
    if (!dsxAllowed(cat, area)) continue;
    var nm = it.match(/<h4[^>]*class="title[^"]*"[^>]*>[\s\S]*?<a[^>]*>([\s\S]*?)<\/a>/i)
      || it.match(/<a[^>]*title="([^"]*)"/i);
    var name = nm ? stripTags(nm[1]) : "";
    if (!name) continue;
    var pm = it.match(/data-original="([^"]+)"/i) || it.match(/<img[^>]+src="([^"]+)"/i);
    var rm = it.match(/<span class="pic-text[^"]*">([\s\S]*?)<\/span>/i);
    seen[id] = true;
    out.push({
      vod_id: id,
      vod_name: name,
      vod_pic: pm ? absUrl(pm[1], SITES.dsx.host) : "",
      vod_remarks: rm ? stripTags(rm[1]) : ""
    });
  }
  if (!out.length) out = dsxParseList(html, false);
  return {list: out};
}

/* ------------------------- 努努影院 nu ------------------------- */

function nuParseList(html) {
  var out = [], seen = {};
  var scope = String(html || "");
  var sm = scope.match(/<div[^>]*class="[^"]*lists-content[^"]*"[^>]*>[\s\S]*?<ul[^>]*>([\s\S]*?)<\/ul>/i);
  if (sm) scope = sm[1];
  var re = /<li[^>]*>([\s\S]*?)<\/li>/gi, m;
  while ((m = re.exec(scope))) {
    var it = m[1];
    var am = it.match(/href="[^"]*\/vod\/(\d+)\.html"/i);
    if (!am) continue;
    var id = am[1];
    if (seen[id]) continue;
    var nm = it.match(/<img[^>]+alt="([^"]*)"/i)
      || it.match(/<h2[^>]*>[\s\S]*?<a[^>]*>([\s\S]*?)<\/a>/i)
      || it.match(/title="([^"]*)"/i);
    var name = nm ? stripTags(nm[1]) : "";
    if (!name) continue;
    var pm = it.match(/<img[^>]+data-src="([^"]+)"/i) || it.match(/<img[^>]+src="([^"]+)"/i);
    var rm = it.match(/<div[^>]*class="note"[^>]*>([\s\S]*?)<\/div>/i);
    seen[id] = true;
    out.push({
      vod_id: id,
      vod_name: name,
      vod_pic: pm ? absUrl(pm[1], SITES.nu.host) : "",
      vod_remarks: rm ? stripTags(rm[1]) : ""
    });
  }
  return out;
}

function nuCategory(tid, pg) {
  var url = SITES.nu.host + "/type-" + tid + "/";
  if (pg > 1) url += "?page=" + pg;
  var html = fetchText(url, SITES.nu.host + "/", 2);
  var list = nuParseList(html);
  var pagecount = list.length >= 20 ? pg + 1 : pg;
  return {page: pg, pagecount: pagecount, limit: list.length, total: list.length, list: list};
}

function nuDetail(id) {
  var raw = String(id || "").trim();
  var idm = raw.match(/\/vod\/(\d+)\.html/i) || raw.match(/\/nnvod\/(\d+)-/i) || raw.match(/^(\d+)$/);
  var vid = idm ? idm[1] : raw;
  var url = SITES.nu.host + "/vod/" + vid + ".html";
  var html = fetchText(url, SITES.nu.host + "/", 2);
  var name = "", pic = "", content = "", year = "", remarks = "";
  var m = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  if (m) {
    var ht = stripTags(m[1]);
    var ym = ht.match(/\((\d{4})\)/);
    if (ym) year = ym[1];
    name = ht.replace(/\s*\(\d{4}\)\s*$/, "");
  }
  if (!name) {
    m = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    if (m) name = stripTags(m[1]).split("-")[0];
  }
  m = html.match(/<img[^>]+src="(\/pic\/[^"]+)"/i) || html.match(/<img[^>]+src="(\/pic2\/[^"]+)"/i);
  if (m) pic = absUrl(m[1], SITES.nu.host);
  if (!pic && vid) pic = SITES.nu.host + "/pic/" + vid + ".jpg";
  m = html.match(/<meta name="description" content="([^"]*)"/i);
  if (m) content = stripTags(m[1]);
  var eps = [], seen = {}, allEps = [];
  var liRe = /<li[^>]*ep_slug="([^"]+)"[^>]*>([\s\S]*?)<\/li>/gi, lm;
  while ((lm = liRe.exec(html))) {
    var slug = lm[1];
    var label = stripTags(lm[2]) || slug;
    var epUrl = SITES.nu.host + "/nnvod/" + vid + "-" + slug;
    if (seen[epUrl]) continue;
    seen[epUrl] = true;
    var row = label + "$" + epUrl;
    allEps.push(row);
    if (slug !== "other") eps.push(row);
  }
  if (!eps.length) eps = allEps;
  return {
    list: [{
      vod_id: raw,
      vod_name: name || "未知",
      vod_pic: pic,
      type_name: "",
      vod_year: year,
      vod_area: "",
      vod_actor: "",
      vod_director: "",
      vod_content: content,
      vod_remarks: remarks,
      vod_play_from: "努努影院",
      vod_play_url: eps.join("#")
    }]
  };
}

function nuPlay(id) {
  var raw = String(id || "").trim();
  if (!raw) return {parse: 0, jx: 0, url: ""};
  if (/^https?:\/\//i.test(raw) && /\.(m3u8|mp4|flv)(\?|#|$)/i.test(raw)) {
    return {parse: 0, jx: 0, url: raw};
  }
  var ref = SITES.nu.host + "/";
  var vid = "", slug = "";
  var mm = raw.match(/\/nnvod\/(\d+)-([^\/?#]+)/i);
  if (mm) {
    vid = mm[1];
    slug = mm[2];
  } else {
    var im = raw.match(/\/vod\/(\d+)\.html/i) || raw.match(/^(\d+)$/);
    if (im) {
      vid = im[1];
      var dhtml = fetchText(SITES.nu.host + "/vod/" + vid + ".html", ref, 1);
      var sr = /<li[^>]*ep_slug="([^"]+)"[^>]*>/gi, sm;
      var firstSlug = "";
      while ((sm = sr.exec(dhtml))) {
        if (!firstSlug) firstSlug = sm[1];
        if (sm[1] !== "other") {
          firstSlug = sm[1];
          break;
        }
      }
      slug = firstSlug;
    }
  }
  var page = vid ? (SITES.nu.host + "/vod/" + vid + ".html") : raw;
  if (!vid || !slug) return {parse: 1, jx: 1, url: page};
  var apiUrl = SITES.nu.host + "/nnvod/" + vid + "-" + slug;
  var text = rawRequest(apiUrl, ref);
  if (!text) text = rawRequest(apiUrl, ref);
  var obj = parseLooseJson(text);
  var plays = obj && obj.video_plays ? obj.video_plays : [];
  var pick = "", first = "";
  for (var i = 0; i < plays.length; i++) {
    var pd = String(plays[i].play_data || "").trim();
    if (!/^https?:\/\//i.test(pd)) continue;
    if (!first) first = pd;
    if (plays[i].src_site === "hnzy" || pd.indexOf("bfvvs.com") >= 0) {
      pick = pd;
      break;
    }
  }
  if (!pick) pick = first;
  if (!pick && obj && obj.html_content) {
    var hm = String(obj.html_content).match(/https?:\/\/[^"'\s<>]+\.(?:m3u8|mp4)[^"'\s<>]*/i);
    if (hm) pick = htmlDecode(hm[0]).replace(/\\\//g, "/");
  }
  if (pick) {
    return {parse: 0, jx: 0, url: pick, header: {"User-Agent": UA, "Referer": ref}};
  }
  return {parse: 1, jx: 1, url: page};
}

function nuSearch(wd) {
  var url = SITES.nu.host + "/vodsearch?q=" + encodeURIComponent(wd);
  var html = fetchText(url, SITES.nu.host + "/", 2);
  return {list: nuParseList(html)};
}

/* ------------------------- 飞宇影院 fy ------------------------- */

function fyAllowed(catText, areaText) {
  var t = String(catText || "");
  var a = String(areaText || "");
  var c = t + " " + a;
  var bad = ["欧美剧", "日韩剧", "日本剧", "韩国剧", "日剧", "韩剧", "美剧", "泰国剧", "泰剧", "海外剧",
    "欧美综艺", "日韩综艺", "日本综艺", "韩国综艺", "泰国综艺", "海外综艺", "港台综艺",
    "欧美动漫", "海外动漫", "其他剧"];
  for (var i = 0; i < bad.length; i++) {
    if (c.indexOf(bad[i]) >= 0) return false;
  }
  return true;
}

function fyParseList(html) {
  var out = [], seen = {};
  var cm = String(html || "").match(/<ul[^>]*class="[^"]*myui-vodlist clearfix[^"]*"[^>]*>([\s\S]*?)<\/ul>/i);
  var scope = cm ? cm[1] : String(html || "");
  var re = /<a[^>]*class="[^"]*myui-vodlist__thumb[^"]*"[^>]*>/gi, m;
  while ((m = re.exec(scope))) {
    var tag = m[0];
    var hm = tag.match(/href="([^"]*\/fei\/(\d+)\.html)"/i);
    if (!hm) continue;
    var id = hm[2];
    if (seen[id]) continue;
    var tm = tag.match(/title="([^"]*)"/i);
    var name = tm ? stripTags(tm[1]) : "";
    if (!name) continue;
    var pm = tag.match(/data-original="([^"]+)"/i) || tag.match(/style="[^"]*url\(([^)]+)\)/i) || tag.match(/src="([^"]+)"/i);
    var tail = scope.substring(m.index + tag.length, m.index + tag.length + 500);
    var rm = tail.match(/class="pic-text[^"]*"[^>]*>([\s\S]*?)<\/span>/i);
    seen[id] = true;
    var pic = pm ? String(pm[1]).replace(/^["']|["']$/g, "") : "";
    out.push({
      vod_id: id,
      vod_name: name,
      vod_pic: pic ? absUrl(pic, SITES.fy.host) : "",
      vod_remarks: rm ? stripTags(rm[1]) : ""
    });
  }
  return out;
}

function fyCategory(tid, pg) {
  var url = SITES.fy.host + "/nt/" + tid + (pg > 1 ? "-" + pg : "") + ".html";
  var html = fetchText(url, SITES.fy.host + "/", 2);
  var list = fyParseList(html);
  var maxPage = 0;
  var re = new RegExp("\\/nt\\/" + tid + "-(\\d+)\\.html", "g"), m;
  while ((m = re.exec(html))) {
    var n = parseInt(m[1], 10);
    if (n > maxPage) maxPage = n;
  }
  var pagecount = maxPage > pg ? maxPage : (list.length >= 20 ? pg + 1 : pg);
  return {page: pg, pagecount: pagecount, limit: list.length, total: list.length, list: list};
}

function fyDetail(id) {
  var raw = String(id || "").trim();
  var idm = raw.match(/\/fei\/(\d+)\.html/i) || raw.match(/^(\d+)$/);
  var vid = idm ? idm[1] : raw;
  var url = SITES.fy.host + "/fei/" + vid + ".html";
  var html = fetchText(url, SITES.fy.host + "/", 2);
  var name = "", pic = "", content = "", remarks = "";
  var typeName = "", area = "", year = "", actor = "", director = "";
  var m = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  if (m) {
    var h1 = m[1];
    var fm = h1.match(/<font[^>]*>([\s\S]*?)<\/font>/i);
    if (fm) remarks = stripTags(fm[1]);
    h1 = h1.replace(/<font[^>]*>[\s\S]*?<\/font>/gi, "");
    name = stripTags(h1);
  }
  if (!name) {
    m = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    if (m) name = stripTags(m[1]).split("-")[0];
  }
  m = html.match(/class="myui-content__thumb"[\s\S]{0,500}?data-original="([^"]+)"/i)
    || html.match(/class="myui-content__thumb"[\s\S]{0,500}?src="([^"]+)"/i);
  if (m) pic = absUrl(m[1], SITES.fy.host);
  m = html.match(/<span class="sketch[^"]*">([\s\S]*?)<a href="#jq"/i);
  if (!m) m = html.match(/<span class="left text-muted">简介：<\/span>\s*<span[^>]*>([\s\S]*?)<\/span>/i);
  if (!m) m = html.match(/<meta name="description" content="([^"]*)"/i);
  if (m) content = stripTags(m[1]);
  m = html.match(/分类：<\/span>\s*<a[^>]*>([^<]*)<\/a>/i);
  if (m) typeName = stripTags(m[1]);
  m = html.match(/地区：<\/span>\s*<a[^>]*>([^<]*)<\/a>/i);
  if (m) area = stripTags(m[1]);
  m = html.match(/年份：<\/span>\s*<a[^>]*>([^<]*)<\/a>/i);
  if (m) year = stripTags(m[1]);
  m = html.match(/<span class="text-muted">主演：<\/span>([\s\S]*?)<\/p>/i);
  if (m) actor = stripTags(m[1]);
  m = html.match(/<span class="text-muted">导演：<\/span>([\s\S]*?)<\/p>/i);
  if (m) director = stripTags(m[1]);

  var tabs = [], tre = /<a[^>]*href="#playlist(\d+)"[^>]*>([^<]*)<\/a>/gi, tm;
  while ((tm = tre.exec(html))) {
    var tname = stripTags(tm[2]);
    if (tname) tabs.push({id: tm[1], name: tname});
  }
  var froms = [], urls = [], used = {};
  if (tabs.length) {
    for (var ti = 0; ti < tabs.length; ti++) {
      var pid = tabs[ti].id;
      var bre = new RegExp('<div[^>]*id="playlist' + pid + '"[^>]*>([\\s\\S]*?)<\\/ul>', "i");
      var bm = html.match(bre);
      if (!bm) continue;
      var links = [];
      var are = /<a[^>]+href="([^"]*\/yu\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, am;
      while ((am = are.exec(bm[1]))) {
        var href = absUrl(am[1], SITES.fy.host);
        if (!href || used[href]) continue;
        used[href] = true;
        links.push((stripTags(am[2]) || ("第" + (links.length + 1) + "集")) + "$" + href);
      }
      if (links.length) {
        froms.push(tabs[ti].name);
        urls.push(links.join("#"));
      }
    }
  }
  if (!froms.length) {
    var dre = /<div[^>]*id="playlist(\d+)"[^>]*>([\s\S]*?)<\/ul>/gi, dm;
    var gi = 0;
    while ((dm = dre.exec(html))) {
      var links2 = [];
      var are2 = /<a[^>]+href="([^"]*\/yu\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, am2;
      while ((am2 = are2.exec(dm[2]))) {
        var href2 = absUrl(am2[1], SITES.fy.host);
        if (!href2 || used[href2]) continue;
        used[href2] = true;
        links2.push((stripTags(am2[2]) || ("第" + (links2.length + 1) + "集")) + "$" + href2);
      }
      if (links2.length) {
        gi++;
        froms.push("线路" + gi);
        urls.push(links2.join("#"));
      }
    }
  }
  return {
    list: [{
      vod_id: raw,
      vod_name: name || "未知",
      vod_pic: pic,
      type_name: typeName,
      vod_year: year,
      vod_area: area,
      vod_actor: actor,
      vod_director: director,
      vod_content: content,
      vod_remarks: remarks,
      vod_play_from: froms.join("$$$"),
      vod_play_url: urls.join("$$$")
    }]
  };
}

function fyPlay(id) {
  var raw = String(id || "").trim();
  if (!raw) return {parse: 0, jx: 0, url: ""};
  if (/^https?:\/\//i.test(raw) && /\.(m3u8|mp4|flv)(\?|#|$)/i.test(raw)) {
    return {parse: 0, jx: 0, url: raw};
  }
  var page = /^https?:\/\//i.test(raw) ? raw : absUrl(raw, SITES.fy.host);
  var html = fetchText(page, SITES.fy.host + "/", 2);
  var nowM = html.match(/var\s+now\s*=\s*["']([^"']+)["']/i);
  var url = nowM ? htmlDecode(nowM[1]).replace(/\\\//g, "/") : "";
  if (!url || !/^https?:\/\//i.test(url)) url = playerDataUrl(html);
  if (url) {
    return {parse: 0, jx: 0, url: url, header: {"User-Agent": UA, "Referer": SITES.fy.host + "/"}};
  }
  return {parse: 1, jx: 1, url: page};
}

function fySearch(wd) {
  var url = SITES.fy.host + "/search.php?searchword=" + encodeURIComponent(wd);
  var html = fetchText(url, SITES.fy.host + "/", 2);
  var out = [], seen = {};
  var sm = html.match(/<ul[^>]*id="searchList"[^>]*>([\s\S]*?)<\/ul>/i);
  if (sm) {
    var re = /<li[^>]*>([\s\S]*?)<\/li>/gi, m;
    while ((m = re.exec(sm[1]))) {
      var it = m[1];
      var idm = it.match(/\/fei\/(\d+)\.html/i);
      if (!idm) continue;
      var id = idm[1];
      if (seen[id]) continue;
      var tm = it.match(/<a[^>]*class="[^"]*myui-vodlist__thumb[^"]*"[^>]*title="([^"]*)"/i)
        || it.match(/<h4[^>]*class="title[^"]*"[^>]*>[\s\S]*?<a[^>]*>([\s\S]*?)<\/a>/i);
      var name = tm ? stripTags(tm[1]) : "";
      if (!name) continue;
      var cm = it.match(/分类：<\/span>([\s\S]*?)<span class="split-line/i);
      var am = it.match(/地区：<\/span>([\s\S]*?)<span class="split-line/i);
      var cat = cm ? stripTags(cm[1]) : "";
      var area = am ? stripTags(am[1]) : "";
      if (!fyAllowed(cat, area)) continue;
      var pm = it.match(/data-original="([^"]+)"/i) || it.match(/<img[^>]+src="([^"]+)"/i);
      var rm = it.match(/class="pic-text[^"]*"[^>]*>([\s\S]*?)<\/span>/i);
      seen[id] = true;
      out.push({
        vod_id: id,
        vod_name: name,
        vod_pic: pm ? absUrl(pm[1], SITES.fy.host) : "",
        vod_remarks: rm ? stripTags(rm[1]) : ""
      });
    }
  }
  return {list: out};
}

/* ------------------------- 88影视网 y88 ------------------------- */

function y88JsUnescape(s) {
  s = String(s || "");
  s = s.replace(/%u([0-9a-fA-F]{4})/g, function (m, h) {
    try { return String.fromCharCode(parseInt(h, 16)); } catch (e) { return m; }
  });
  s = s.replace(/%([0-9a-fA-F]{2})/g, function (m, h) {
    try { return String.fromCharCode(parseInt(h, 16)); } catch (e) { return m; }
  });
  return s;
}

function y88BadPath(href) {
  var m = String(href || "").match(/^\/([a-z0-9]+)\//i);
  var p = m ? m[1].toLowerCase() : "";
  var bad = ["oumeiju", "hanju", "hanguoju", "riju", "ribenju", "taiguoju", "haiwaiju",
    "oumeizongyi", "ribenzongyi", "hanzongyi", "taiguozongyi", "zongyi",
    "oumeidongman", "haiwaidongman", "gangtaidongman"];
  return bad.indexOf(p) >= 0;
}

function y88ParseList(html, filterSearch) {
  var out = [], seen = {};
  var re = /<li[^>]*>([\s\S]*?)<\/li>/gi, m;
  while ((m = re.exec(String(html || "")))) {
    var it = m[1];
    var am = it.match(/<a[^>]+href="(\/[a-z0-9]+\/\d{6}\/\d+\.html)"[^>]*title="([^"]*)"/i)
      || it.match(/<a[^>]+href="(\/[a-z0-9]+\/\d{6}\/\d+\.html)"[^>]*>/i);
    if (!am) continue;
    var href = am[1];
    var nm = it.match(/<p[^>]*class="name"[^>]*>([\s\S]*?)<\/p>/i);
    var name = nm ? stripTags(nm[1]) : (am[2] ? stripTags(am[2]) : "");
    if (!name) continue;
    if (filterSearch && y88BadPath(href)) continue;
    var idm = href.match(/\/(\d+)\.html$/);
    var id = idm ? idm[1] : href;
    if (seen[id]) continue;
    var img = it.match(/<img[^>]+data-original="([^"]+)"/i) || it.match(/<img[^>]+src="([^"]+)"/i);
    var pic = img ? htmlDecode(img[1]) : "";
    if (pic.indexOf("npimg.jpg") >= 0) pic = "";
    var rm = it.match(/<p[^>]*class="other"[^>]*>[\s\S]*?<i[^>]*>([^<]*)<\/i>/i);
    seen[id] = true;
    out.push({
      vod_id: id,
      vod_name: name,
      vod_pic: pic ? absUrl(pic, SITES.y88.host) : "",
      vod_remarks: rm ? stripTags(rm[1]) : ""
    });
  }
  return out;
}

function y88Category(tid, pg) {
  var url = SITES.y88.host + "/vod-type-id-" + tid + "-pg-" + pg + ".html";
  var html = fetchText(url, SITES.y88.host + "/", 2);
  var list = y88ParseList(html, false);
  var maxPage = 0;
  var re = new RegExp("vod-type-id-" + tid + "-pg-(\\d+)\\.html", "g"), m;
  while ((m = re.exec(html))) {
    var n = parseInt(m[1], 10);
    if (n > maxPage) maxPage = n;
  }
  var pagecount = maxPage > pg ? maxPage : (list.length >= 20 ? pg + 1 : pg);
  return {page: pg, pagecount: pagecount, limit: list.length, total: list.length, list: list};
}

function y88Detail(id) {
  var raw = String(id || "").trim();
  var idm = raw.match(/vod-detail-id-(\d+)/i) || raw.match(/\/(\d+)\.html/i) || raw.match(/^(\d+)$/);
  var vid = idm ? idm[1] : raw;
  var url = SITES.y88.host + "/vod-detail-id-" + vid + ".html";
  var html = fetchText(url, SITES.y88.host + "/", 2);
  var name = "", pic = "", content = "", remarks = "";
  var typeName = "", area = "", year = "", actor = "", director = "";
  var m = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  if (m) name = stripTags(m[1]);
  if (!name) {
    m = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    if (m) name = stripTags(m[1]).split("-")[0].replace(/[《》]/g, "");
  }
  m = html.match(/class="ct-l"[^>]*>[\s\S]*?<img[^>]+src="([^"]+)"/i)
    || html.match(/class="ct-l"[^>]*>[\s\S]*?<img[^>]+data-original="([^"]+)"/i);
  if (m) pic = absUrl(m[1], SITES.y88.host);
  m = html.match(/<meta name="description" content="([^"]*)"/i);
  if (m) content = stripTags(m[1]);
  var info = {};
  var dre = /<dt><span>([^：<]+)：<\/span>([\s\S]*?)<\/dt>/gi, dm;
  while ((dm = dre.exec(html))) {
    info[stripTags(dm[1])] = stripTags(dm[2]);
  }
  typeName = info["类型"] || info["分类"] || "";
  area = info["地区"] || "";
  year = info["年份"] || "";
  actor = info["主演"] || "";
  director = info["导演"] || "";
  remarks = info["状态"] || "";

  var tabs = [], tabMap = {};
  var tre = /<li[^>]*id="tab8(\d+)"[^>]*>([\s\S]*?)<\/li>/gi, tm;
  while ((tm = tre.exec(html))) {
    var idx = tm[1];
    var tname = stripTags(tm[2]);
    if (!tabMap[idx]) {
      tabMap[idx] = true;
      tabs.push({id: idx, name: tname || ("线路" + idx)});
    }
  }
  var froms = [], urls = [], used = {};
  for (var ti = 0; ti < tabs.length; ti++) {
    var tidx = tabs[ti].id;
    var bre = new RegExp('<div[^>]*id="stab8' + tidx + '"[^>]*>([\\s\\S]*?)<\\/div>', "i");
    var bm = html.match(bre);
    if (!bm) continue;
    var links = [];
    var are = /<a[^>]+href="([^"]*\/vod-play-id-[^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, am;
    while ((am = are.exec(bm[1]))) {
      var href = absUrl(am[1], SITES.y88.host);
      if (!href || used[href]) continue;
      used[href] = true;
      links.push((stripTags(am[2]) || ("第" + (links.length + 1) + "集")) + "$" + href);
    }
    if (links.length) {
      froms.push(tabs[ti].name);
      urls.push(links.join("#"));
    }
  }
  if (!froms.length) {
    var pre = /<div[^>]*id="stab8(\d+)"[^>]*>([\s\S]*?)<\/div>/gi, pm;
    var gi = 0;
    while ((pm = pre.exec(html))) {
      var links2 = [];
      var are2 = /<a[^>]+href="([^"]*\/vod-play-id-[^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, am2;
      while ((am2 = are2.exec(pm[2]))) {
        var href2 = absUrl(am2[1], SITES.y88.host);
        if (!href2 || used[href2]) continue;
        used[href2] = true;
        links2.push((stripTags(am2[2]) || ("第" + (links2.length + 1) + "集")) + "$" + href2);
      }
      if (links2.length) {
        gi++;
        froms.push("线路" + pm[1]);
        urls.push(links2.join("#"));
      }
    }
  }
  return {
    list: [{
      vod_id: raw,
      vod_name: name || "未知",
      vod_pic: pic,
      type_name: typeName,
      vod_year: year,
      vod_area: area,
      vod_actor: actor,
      vod_director: director,
      vod_content: content,
      vod_remarks: remarks,
      vod_play_from: froms.join("$$$"),
      vod_play_url: urls.join("$$$")
    }]
  };
}

function y88Play(id) {
  var raw = String(id || "").trim();
  if (!raw) return {parse: 0, jx: 0, url: ""};
  if (/^https?:\/\//i.test(raw) && /\.(m3u8|mp4|flv)(\?|#|$)/i.test(raw)) {
    return {parse: 0, jx: 0, url: raw};
  }
  var page = /^https?:\/\//i.test(raw) ? raw : absUrl(raw, SITES.y88.host);
  var html = fetchText(page, SITES.y88.host + "/", 2);
  if (!html) return {parse: 1, jx: 1, url: page};
  var dm = html.match(/https?:\/\/[^"'\s<>]+\.(?:m3u8|mp4)[^"'\s<>]*/i);
  if (dm) return {parse: 0, jx: 0, url: htmlDecode(dm[0]), header: {"User-Agent": UA, "Referer": SITES.y88.host + "/"}};

  var um = html.match(/mac_url\s*=\s*unescape\(\s*['"]([^'"]*)['"]\s*\)/i)
    || html.match(/mac_url\s*=\s*["']([^"']+)["']/i);
  var token = "";
  if (um) {
    var dec = y88JsUnescape(um[1]);
    var di = dec.lastIndexOf("$");
    token = di >= 0 ? dec.substring(di + 1) : dec;
    token = token.replace(/^\s+|\s+$/g, "");
  }
  if (/^https?:\/\//i.test(token)) {
    return {parse: 0, jx: 0, url: token, header: {"User-Agent": UA, "Referer": SITES.y88.host + "/"}};
  }
  if (!token) {
    var im = html.match(/<iframe[^>]+src="([^"]+)"/i);
    if (im) {
      var iu = absUrl(im[1], SITES.y88.host);
      var ih0 = fetchText(iu, page, 2);
      var m0 = ih0.match(/https?:\/\/[^"'\s<>]+\.(?:m3u8|mp4)[^"'\s<>]*/i);
      if (m0) return {parse: 0, jx: 0, url: htmlDecode(m0[0]), header: {"User-Agent": UA, "Referer": SITES.y88.host + "/"}};
    }
    return {parse: 1, jx: 1, url: page};
  }
  var fromM = html.match(/mac_from\s*=\s*['"]([^'"]*)['"]/i);
  var base = "https://m3u8.lfmpbr.com:8443?url=";
  if (fromM && fromM[1]) {
    var pjs = fetchText(SITES.y88.host + "/player/" + fromM[1] + ".js", page, 1);
    var bm = pjs.match(/src="(https?:\/\/[^"']+?)\s*\+\s*MacPlayer\.PlayUrl/i);
    if (bm) base = bm[1];
  }
  var ih = fetchText(base + token, page, 2);
  var m3 = ih.match(/https?:\/\/[^"'\s<>]+\.(?:m3u8|mp4)[^"'\s<>]*/i);
  if (m3) {
    return {parse: 0, jx: 0, url: htmlDecode(m3[0]).replace(/\\\//g, "/"), header: {"User-Agent": UA, "Referer": SITES.y88.host + "/"}};
  }
  return {parse: 1, jx: 1, url: page};
}

function y88Search(wd) {
  var html = rawPostForm(SITES.y88.host + "/search/", {wd: wd, submit: ""}, SITES.y88.host + "/");
  if (!html) html = rawPostForm(SITES.y88.host + "/search/", {wd: wd}, SITES.y88.host + "/");
  return {list: y88ParseList(html, true)};
}

/* ------------------------- 统一分发 ------------------------- */

function doHome() {
  var src = getSource();
  var site = getSite();
  var classes = site.classes || [];
  var list = [];
  if (classes.length) {
    try {
      var r = doCategory(src, classes[0].type_id, 1);
      list = r.list || [];
    } catch (e) {
      list = [];
    }
  }
  return {class: classes, content: 1, list: list};
}

function doCategory(src, tid, pg) {
  if (src === "cf") return cfCategory(tid, pg);
  if (src === "qk") return qkCategory(tid, pg);
  if (src === "xg") return xgCategory(tid, pg);
  if (src === "dsx") return dsxCategory(tid, pg);
  if (src === "nu") return nuCategory(tid, pg);
  if (src === "fy") return fyCategory(tid, pg);
  if (src === "y88") return y88Category(tid, pg);
  return czCategory(tid, pg);
}

function doDetail(src, id) {
  if (src === "cf") return cfDetail(id);
  if (src === "qk") return qkDetail(id);
  if (src === "xg") return xgDetail(id);
  if (src === "dsx") return dsxDetail(id);
  if (src === "nu") return nuDetail(id);
  if (src === "fy") return fyDetail(id);
  if (src === "y88") return y88Detail(id);
  return czDetail(id);
}

function doSearch(src, wd) {
  if (src === "cf") return cfSearch(wd);
  if (src === "qk") return qkSearch(wd, 1);
  if (src === "xg") return xgSearch(wd);
  if (src === "dsx") return dsxSearch(wd);
  if (src === "nu") return nuSearch(wd);
  if (src === "fy") return fySearch(wd);
  if (src === "y88") return y88Search(wd);
  return czSearch(wd);
}

function doPlay(src, id) {
  if (src === "cf") return cfPlay(id);
  if (src === "qk") return qkPlay(id);
  if (src === "xg") return xgPlay(id);
  if (src === "dsx") return dsxPlay(id);
  if (src === "nu") return nuPlay(id);
  if (src === "fy") return fyPlay(id);
  if (src === "y88") return y88Play(id);
  return czPlay(id);
}

/* ------------------------- Spider 接口 ------------------------- */

function home(filter) {
  try {
    var r = doHome();
    _homeCache[getSource()] = r;
    return JSON.stringify(r);
  } catch (e) {
    var site = getSite();
    return JSON.stringify({class: site.classes || [], list: []});
  }
}

function homeVod() {
  try {
    var src = getSource();
    if (_homeCache[src]) return JSON.stringify({list: _homeCache[src].list || []});
    var r = doHome();
    _homeCache[src] = r;
    return JSON.stringify({list: r.list || []});
  } catch (e) {
    return JSON.stringify({list: []});
  }
}

function category(tid, pg, filter, extend) {
  var page = parseInt(pg, 10) || 1;
  try {
    var r = doCategory(getSource(), String(tid || ""), page);
    return JSON.stringify(r);
  } catch (e) {
    return JSON.stringify({page: page, pagecount: 1, limit: 0, total: 0, list: []});
  }
}

function detail(ids) {
  var id = "";
  try {
    if (Object.prototype.toString.call(ids) === "[object Array]") id = ids.length ? String(ids[0]) : "";
    else id = String(ids === undefined || ids === null ? "" : ids);
  } catch (e) {
    id = "";
  }
  try {
    var r = doDetail(getSource(), id);
    return JSON.stringify(r);
  } catch (e) {
    return JSON.stringify({list: []});
  }
}

function search(key, quick, pg) {
  var wd = String(key === undefined || key === null ? "" : key).trim();
  if (!wd) return JSON.stringify({list: []});
  try {
    var r = doSearch(getSource(), wd);
    return JSON.stringify({list: r.list || []});
  } catch (e) {
    return JSON.stringify({list: []});
  }
}

function play(flag, id, vipFlags) {
  try {
    var r = doPlay(getSource(), id);
    if (!r) return JSON.stringify({parse: 0, jx: 0, url: ""});
    if (!r.header && r.url) r.header = {"User-Agent": UA};
    return JSON.stringify(r);
  } catch (e) {
    return JSON.stringify({parse: 0, jx: 0, url: ""});
  }
}

function destroy() {
  return "";
}

export default {
  init: init,
  home: home,
  homeVod: homeVod,
  category: category,
  detail: detail,
  search: search,
  play: play,
  destroy: destroy
};