# 体验此生

[体验此生网页版](https://yueji.spinor4d.com/) 收录三本书，各书独立保存收藏、划线和笔记。网页源码在本仓库的 `www/`，由同一仓库的 `gh-pages` 分支发布。

- [《思维机器》](https://yueji.spinor4d.com/) 包含引言与 23 章精读、黄仁勋的人生与财富曲线、英伟达发展历程和管理战略。
- [《亿万负翁》](https://yueji.spinor4d.com/wework.html) 包含序言和 24 章公开资料导读、AI 与具身智能对照和巡检测算。来源与资料边界见书内「来源」。
- [《源泉》](https://yueji.spinor4d.com/fountainhead.html) 包含二十五周年再版序言、四部 59 章原创精读、人物关系和建筑线索。可按人物、关键词或 PDF 页码查找章节，支持续读与 Markdown 导出。[在线阅读原书 PDF](https://yueji.spinor4d.com/fountainhead-pdf.html) 或[下载原文件](https://yueji.spinor4d.com/books/fountainhead.pdf)。点击章节页码即可打开对应原文，页码按重庆出版社 1197 页电子版计。

现有 v1.0.0 安装包为《思维机器》单书版，收录全书总结、引言与 23 章解析、黄仁勋的人生与财富曲线、英伟达发展历程和管理战略。支持连续阅读、搜索、收藏、划线、批注与 Markdown 导出。

**[下载 Android 安装包](https://github.com/spinor001/yueji/releases/download/v1.0.0/ThinkingMachine.apk)**　·　**[打开手机网页版](https://yueji.spinor4d.com/)**　·　[查看发布记录](https://github.com/spinor001/yueji/releases)

网页版和主屏幕网页应用名称为「体验此生」。已有 Android 单书版的图标名称为「思维机器」，苹果原生工程的显示名称为「悦己」。

## 安装方式

### Android 手机和平板

适用于 Android 8.0 及以上，建议使用更新版 Android System WebView。已在 Android 15 模拟器上验证安装与启动。

1. 无需登录 GitHub。点击上方 **下载 Android 安装包**，或在 [v1.0.0 的 Assets](https://github.com/spinor001/yueji/releases/tag/v1.0.0) 中选择 `ThinkingMachine.apk`。两个 Source code 压缩包仅供开发者使用。
2. 下载完成后，从「文件」的「下载」目录打开 APK。若系统提示安装权限，确认来源后按系统提示允许本次使用的浏览器或文件管理器安装，完成后可关闭该权限。
3. 点击「安装」，完成后打开「思维机器」。内容已内置，首次打开即可离线阅读。

如果设备不允许安装 APK，可用 Chrome 打开[公开网站](https://yueji.spinor4d.com/)，点击「安装应用」或从浏览器菜单选择「安装应用」「添加到主屏幕」。

### iPhone 和 iPad

**直接使用** · 通过 Safari 安装网页应用（PWA），无需下载 ZIP。

1. 用 **Safari** 打开[体验此生在线版](https://yueji.spinor4d.com/)。如果在微信等应用内打开，请先切换到 Safari。
2. 轻点「分享」，选择「添加到主屏幕」。如有「作为网页 App 打开」选项，请保持开启，然后点「添加」。
3. 回到主屏幕，联网启动「体验此生」让资源完成缓存。首次离线使用前，可断网重新打开确认。系统清理缓存后需再次联网加载。

**苹果原生工程** · 面向开发者，适配 iOS 16 和 iPadOS 16 及以上。支持离线阅读、横竖屏和系统分享导出。以下 ZIP 需要编译，尚未签名或经过苹果设备验证。

- [iPhone 与 iPad 通用 Xcode 工程](https://github.com/spinor001/yueji/releases/download/v1.0.0/Yueji-iPhone-iPad-Xcode.zip)
- [iPad Swift Playgrounds 工程](https://github.com/spinor001/yueji/releases/download/v1.0.0/Yueji-iPad.swiftpm.zip)
- [编译、签名与真机运行步骤](apple/README.md)

### 其他设备

在浏览器中打开[在线版](https://yueji.spinor4d.com/)。浏览器支持安装时可通过菜单安装，否则可以直接在线阅读。外部参考链接需要网络连接。

## 阅读与备份

- 打开「逐章精读」可连续滚动。安装版顶部「目录」可直接定位章节。
- 选中正文，点击「划线」或「写笔记」。在「读书笔记」中可以查看、编辑或跳回原文。
- 在「读书笔记」的「离线复习」下点击「下载 Markdown 笔记」，选择保存位置。APK、浏览器与主屏幕应用之间不会自动同步。卸载或清除应用数据前请先导出。导出的文件可直接阅读，暂不支持回导。

<img src="preview.png" width="300" alt="思维机器安卓首页和底部导航">

## 开发与校验

`www/` 是共享网页及离线资源，`android/` 是 Android 外壳和图标。仓库不包含签名私钥或用户笔记。

《源泉》原文件位于 `www/books/fountainhead.pdf`。原书阅读器使用本地 [PDF.js](https://github.com/mozilla/pdf.js) 5.6.205（[Apache 2.0](www/vendor/pdfjs/LICENSE.txt)）。原书与阅读器依赖按需加载，PDF 页码与精读进度各自保存在当前浏览器。

在 Linux 上，把发行页中的 APK 和 SHA256SUMS 下载到同一目录，运行 `sha256sum -c SHA256SUMS` 可校验文件完整性。

本地预览可在项目根目录执行 `python3 -m http.server 8000 --directory www`，打开 http://localhost:8000 。网页应用部署需使用 HTTPS，站点根目录对应 `www/`。更新离线资源时同步递增 `www/sw.js` 中的缓存版本。

Android 构建使用 Linux、JDK 11、Android SDK Platform 35、Build Tools 35.0.0 和 zip。在 Bash 中设置好 ANDROID_HOME 后，使用自己的签名密钥构建。

```bash
export SIGNING_KEY="$HOME/reader.p12"
# 仅首次生成个人测试密钥时运行下一行
keytool -genkeypair -alias reader -keyalg RSA -keysize 3072 -validity 10000 -keystore "$SIGNING_KEY" -storetype PKCS12
read -rsp "签名密码 " KEY_PASS
export KEY_PASS
./build.sh
unset KEY_PASS
```

输出为 `ThinkingMachine.apk`。更新已安装的发行版需要使用相同签名并递增版本号。个人测试密钥构建的包不能覆盖原签名版本。

## 支持体验此生

如果「体验此生」对你有帮助，欢迎用微信或支付宝扫码打赏，支持后续开发与维护。感谢你的支持！

<p align="center">
  <img src="docs/support.jpg" width="560" alt="体验此生打赏二维码，左侧微信，右侧支付宝">
</p>

## 更新网页版

在 www 目录提供静态服务即可预览。上线前将 Releases v1.0.0 的 ThinkingMachine.apk 放入 www 供原下载入口使用，在仓库根目录执行 `(cd www && sha256sum -c ../SHA256SUMS)` 核验。GitHub Pages 从 gh-pages 分支根目录发布。同步 www 内容时保留 CNAME、.nojekyll、ThinkingMachine.apk 和 SHA256SUMS。更新离线资源时一并递增 www/sw.js 的缓存版本。
