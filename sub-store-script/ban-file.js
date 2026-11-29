// 獲取允許的 UA 參數
const uaArgument = $arguments?.ua;

// 獲取真實請求信息
const request = $options?._req;

if (request) {
  // 獲取請求 User-Agent
  const requestUA =
    request.headers?.['user-agent'] ??
    request.headers?.['User-Agent'] ??
    '';

  // 解析允許的 UA 列表
  const allowedUAs =
    typeof uaArgument === 'string'
      ? uaArgument.split(',').map(item => item.trim()).filter(Boolean)
      : [];

  // 嚴格區分大小寫，match keyword
  const allowed = Boolean(
    requestUA &&
    allowedUAs.some(keyword => requestUA.includes(keyword))
  );

  // 不被允許的 UA：返回 404 同空白内容
  if (!allowed) {
    $content = '';

    $options._res = {
      ...($options._res || {}),
      status: 404
    };
  }
}