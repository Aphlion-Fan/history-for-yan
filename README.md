# 给弟弟的历史学习平台

从[千古星河](features/star-river/)认识历史人物。点选立绘读生平，选择星座可查看人物之间的故事。答对每位人物的小题点亮星辰，点亮一组即可集齐星座。进度存储在当前浏览器的 localStorage 中，清除站点数据会清空进度。

另一个入口是[中国历史地图](features/jiangshan-map/)。沿时间轴观察各朝疆域变化，搜索人物与古地名，或用「舆图小试」复习。

## 在本地打开平台

在仓库根目录运行 `python3 -m http.server 8000 --bind 127.0.0.1`，然后打开 [千古星河](http://127.0.0.1:8000/features/star-river/) 、[地图首页](http://127.0.0.1:8000/features/jiangshan-map/) 或 [公元 755 年](http://127.0.0.1:8000/features/jiangshan-map/?year=755)。无需安装前端依赖。

## 千古星河

三卷共收录 27 位人物。顶部切换分卷，下方选择星座。搜索和星座图鉴可跨卷使用。旧版点亮记录按人物 ID 保留。

| 分卷 | 星座一 | 星座二 | 星座三 |
| --- | --- | --- | --- |
| 秦汉三国 | 秦朝一统 | 汉初三杰 | 三国风云 |
| 唐宋风华 | 武周宫廷 | 盛唐诗友 | 眉山三苏 |
| 元明清 | 元代修历 | 万历新政 | 戊戌变法 |

[stories.js](features/star-river/stories.js) 存放人物故事、关系、题目及延伸阅读。立绘与星空均为 AI 生成的艺术想象。标题和姓名采用 [马善政毛笔楷书](https://github.com/googlefonts/mashanzheng) 字形子集，遵循 [SIL OFL 1.1](features/star-river/assets/OFL.txt)。古琴曲《流水》复用地图模块内的公有领域录音。

页面通过相对路径访问地图。13 位人物可直接查看个人足迹，其余 14 位链接到故事相关年份。通过地图的“更多”菜单或嵌入模式顶部的“← 千古星河”返回。两个模块需放在同一静态站点的 features 目录中。

在仓库根目录运行 `node features/star-river/validate.cjs` 可检查分卷结构、人物标识、立绘文件、题目选项和地图人物匹配。

## 地图来源与修改

这是基于 [江山时序 Jiangshan Atlas](https://github.com/DeanChensj/jiangshan-map) 的非官方教育衍生项目。[原作者官网](https://deanchen.me/jiangshan-map/) · [上游版本 f341db2](https://github.com/DeanChensj/jiangshan-map/tree/f341db2a821b16b02c28665a3b1b9c9bda09c9ce)

2026-12-12 将地图作为独立模块导入。按上游再分发限制，移除了 CHGIS V6 与 Hartwell 的郡州府边界及其跨层引用，重新生成了地图脚本和资源版本号。预览图片引用上游，未随仓库分发。部分时期缺少细分边界，无法按郡州府高亮。历史疆域仅供学习参考。

地图代码版权 © 2026 DeanChensj，遵循 [GPL-3.0](features/jiangshan-map/LICENSE)。政权轮廓源自 historical-basemaps，现代省界遵循 DataV GeoAtlas 条款。详见[上游中文说明](features/jiangshan-map/README_ZH.md)和[数据来源及许可](features/jiangshan-map/data/atlas/README.md)。

## 数据检查

在 `features/jiangshan-map/` 下运行 `node scripts/build_atlas.js --check` 核对源数据和生成文件。上游快速测试中，核心数据和地图时间轴通过。另有三个测试组在依赖郡州府的用例处失败，分别涉及黄州边界高亮、齐郡搜索结果合并和荆州历史归属。查询时请留意「邻近古城」只表示距离，不能据此判断行政归属。
