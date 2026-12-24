/*
 * Reddit 自动翻译 —— 请求头注入
 * 上游脚本：RavelloH
 *   https://gist.github.com/RavelloH/68ed0626dae69a1ce7c8ad6887087ea1
 * 自托管：Pinevu/surge-modules（Surge / Loon 共用同一份）
 *
 * 原理：Reddit App 的翻译开关靠 x-reddit-translations 请求头控制，
 *      给 gql.reddit.com / gql-fed.reddit.com 的请求塞上这个头，
 *      服务端就直接返回译文，不用改客户端。
 *
 * 开关（Surge 模块参数表 / Loon 插件参数）：
 *   enable  总开关，关掉就完全不注入
 *   lang    目标语言，默认 zh-hans
 *   seo     是否连搜索结果页一起翻，默认开
 *   debug   在脚本日志里打出每次注入，默认关
 */

/* ---------- 参数解析：兼容 Surge(字符串) / Loon(对象) / 无参 ---------- */

var A = parseArgs(typeof $argument === 'undefined' ? null : $argument);

function parseArgs(raw) {
    if (!raw) return {};
    if (typeof raw === 'object') return raw instanceof Array ? byOrder(raw) : raw;

    var s = String(raw).trim();
    if (!s) return {};

    // JSON 形态（Loon 把 argument 数组字符串化时会走到这里）
    if (s.charAt(0) === '{' || s.charAt(0) === '[') {
        try {
            var o = JSON.parse(s);
            if (o instanceof Array) return byOrder(o);
            if (o && typeof o === 'object') return o;
        } catch (e) { /* 继续按 key=value 解析 */ }
    }

    // key=value 形态，支持 | & , 空格 分隔
    var out = {};
    s.split(/[|&,\s]+/).forEach(function (kv) {
        if (!kv) return;
        var i = kv.indexOf('=');
        if (i < 1) return;
        out[kv.slice(0, i).trim()] = kv.slice(i + 1).trim();
    });
    return out;
}

// Loon 旧语法 argument=[{enable},{lang},{seo},{debug}] 会按顺序拍平成数组，
// 这里按同一顺序还原成字段名，保证两种形态都能读
function byOrder(arr) {
    var ORDER = ['enable', 'lang', 'seo', 'debug'];
    var out = {};
    if (!(arr instanceof Array)) return out;
    ORDER.forEach(function (k, i) {
        if (arr[i] !== undefined && arr[i] !== null && String(arr[i]).trim() !== '') out[k] = arr[i];
    });
    return out;
}

function flag(v, def) {
    if (v === undefined || v === null || v === '') return def;
    if (typeof v === 'boolean') return v;
    var s = String(v).trim().toLowerCase();
    return !(s === 'false' || s === '0' || s === 'off' || s === 'no' || s === 'disable');
}

/* ---------- 取值 ---------- */

var enable = flag(A.enable, true);
var seo = flag(A.seo, true);
var debug = flag(A.debug, false);
var lang = (A.lang === undefined || A.lang === null ? '' : String(A.lang).trim()).toLowerCase() || 'zh-hans';

// 总开关关掉：原样放行，一个字节都不改
if (!enable) {
    $done({});
} else {
    var parts = ['enabled'];
    if (seo) parts.push('seo');
    parts.push(lang);
    var value = parts.join(', ');

    var headers = Object.assign({}, $request.headers);

    // 清掉客户端可能自带的旧值（各版本大小写不一致）
    delete headers['x-reddit-translations'];
    delete headers['X-Reddit-Translations'];
    delete headers['X-REDDIT-TRANSLATIONS'];

    headers['x-reddit-translations'] = value;

    if (debug) console.log('[Reddit翻译] ' + ($request.url || '') + '  header → ' + value);

    $done({ headers: headers });
}
