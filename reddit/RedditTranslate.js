/*
 * Reddit 自动翻译 —— 请求头注入
 * 上游脚本：RavelloH
 *   https://gist.github.com/RavelloH/68ed0626dae69a1ce7c8ad6887087ea1
 * 自托管：Pinevu/surge-modules（Surge / Loon 共用同一份）
 *
 * 原理：Reddit App 的翻译开关靠 x-reddit-translations 请求头控制，
 *      给 gql.reddit.com / gql-fed.reddit.com 的请求塞上这个头，
 *      服务端就直接返回译文，不用改客户端。
 */

var headers = Object.assign({}, $request.headers);

// 清掉客户端可能自带的旧值（各版本大小写不一致）
delete headers['x-reddit-translations'];
delete headers['X-Reddit-Translations'];
delete headers['X-REDDIT-TRANSLATIONS'];

// enabled = 打开翻译，seo = 保留搜索页翻译，zh-hans = 简体中文
// 想换语言就改这行的最后一个值：zh-hant / ja / ko / en ……
headers['x-reddit-translations'] = 'enabled, seo, zh-hans';

$done({ headers: headers });
