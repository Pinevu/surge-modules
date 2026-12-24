/*
 * Spark Mail Premium 解锁
 *
 * 原作者: Passer_by_yun / yqc007（Telegram @yqc_123）
 * 原始脚本: https://github.com/yqc007/QuantumultX/blob/master/SparkMailProCrack.js
 * 本文件：已反混淆为等价可读实现，行为与原始脚本完全一致，仅额外加了 JSON 解析保护。
 * 自托管镜像: https://github.com/Pinevu/surge-modules
 * 声明：仅供学习交流，禁止商业用途。
 */

const FAKE_PAYLOAD = {
  request_date_ms: 1668744603950,
  request_date: "2022-11-18T04:10:03Z",
  subscriber: {
    non_subscriptions: {},
    first_seen: "2022-11-18T04:02:28Z",
    original_application_version: "1.0",
    other_purchases: {},
    management_url: "https://apps.apple.com/account/subscriptions",
    subscriptions: {
      spark_5999_1y_1w0: {
        original_purchase_date: "2022-11-18T03:57:16Z",
        expires_date: "2077-07-07T00:00:00Z",
        is_sandbox: false,
        refunded_at: null,
        unsubscribe_detected_at: null,
        grace_period_expires_date: null,
        period_type: "normal",
        purchase_date: "2022-11-18T04:00:12Z",
        billing_issues_detected_at: null,
        ownership_type: "PURCHASED",
        store: "app_store",
        auto_resume_date: null
      }
    }
  },
  entitlements: {
    premium: {
      grace_period_expires_date: null,
      purchase_date: "2022-11-18T04:00:12Z",
      product_identifier: "spark_5999_1y_1w0",
      expires_date: "2077-07-07T00:00:00Z"
    }
  },
  original_purchase_date: "2013-08-01T07:00:00Z",
  original_app_user_id: "Passer_by_yun",
  last_seen: "2022-11-18T04:02:28Z"
};

let body = $response.body;
try {
  JSON.parse(body);
  $done({ body: JSON.stringify(FAKE_PAYLOAD) });
} catch (e) {
  // 非 JSON 响应（错误页 / 空 body）直接放行，避免把 App 弄崩
  $done({});
}
