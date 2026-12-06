# Rust 在线服务器列表

支持按服名、IP 或地图搜索，可按地区、服务器类别和玩法筛选。页面附有中英文进服教程和模式标签说明。

[正式网站](https://rustf.sbrust.com/) · [GitHub Pages 展示](https://w87051809.github.io/rustf-server-list/)

## 展示版

`docs/` 提供可搜索的服务器快照、已有译文和站点资源。实时封禁数量、AI 翻译和 DNS 置顶由正式网站上的 PHP 服务提供。

在仓库根目录运行 `python -m http.server 8000 --directory docs` 后即可打开本地展示版。

## PHP 部署

`server/` 提供 PHP 接口源码。部署到 PHP 站点时，将 `docs/` 的内容和 `server/` 下的 PHP 文件放到网站根目录，并移除首页的 `data-static-showcase` 属性。

翻译接口从服务端环境读取 `RUSTF_TRANSLATION_API_URL` 和 `RUSTF_TRANSLATION_API_KEY`。也可以用 `RUSTF_TRANSLATION_API_KEY_FILE` 指向现有的私有凭据文件。运行缓存由 `RUSTF_TRANSLATION_CACHE_DIR` 指定。
