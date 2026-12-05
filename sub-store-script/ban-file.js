// 獲取 UA 白名單
const uaArgument = $arguments?.ua;

// 獲取 debug 參數
const debug = $arguments?.debug === '1';

// 獲取請求信息
const { headers = {} } = $options?._req || {};

// 獲取真實 User-Agent
const requestUA =
  headers['user-agent'] ??
  headers['User-Agent'] ??
  '';

// 解析 UA 白名單
const allowedUAs =
  typeof uaArgument === 'string'
    ? uaArgument.split(',').map(item => item.trim()).filter(Boolean)
    : [];

// 嚴格區分大小寫，match keyword
const allowed = Boolean(
  requestUA &&
  allowedUAs.some(keyword => requestUA.includes(keyword))
);

// Debug 調試內容
const debugText = debug
  ? `#ua: ${requestUA}\n`
  : '';

// 拒絕請求
if (!allowed) {
  $options._res = {
    ...($options._res || {}),
    status: 404
  };

  // 清空響應內容
  $content = '';
  $res.body = '';
}

// 在文本最頂部添加 Debug 內容
if (debug) {
  $content = debugText + ($content ?? '');
  $res.body = debugText + ($res.body ?? '');
}