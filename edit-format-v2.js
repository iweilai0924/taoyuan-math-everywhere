// 編輯內容沿用簡報版型；保留文字、換行與語意 class。
(function (root) {
  function clean(html) {
    return String(html).replace(/<\/?font\b[^>]*>/gi, '')
      .replace(/<[a-z][^>]*>/gi, function (tag) {
        return tag.replace(/\s+style\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '');
      });
  }
  function cleanLive(el) {
    el.querySelectorAll('[style], font').forEach(function (node) {
      node.removeAttribute('style');
      if (node.tagName.toLowerCase() === 'font') {
        ['size', 'face', 'color'].forEach(function (attr) { node.removeAttribute(attr); });
      }
    });
  }
  root.DeckEditFormatV2 = { clean: clean, cleanLive: cleanLive };
})(globalThis);
