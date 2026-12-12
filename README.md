# 给弟弟的历史学习平台

第一个功能是[中国历史地图](features/jiangshan-map/)。沿时间轴观察各朝疆域变化，搜索人物与古地名，或用「舆图小试」复习。

## 在本地打开地图

在仓库根目录运行 `python3 -m http.server 8000 --bind 127.0.0.1`，然后打开 [地图首页](http://127.0.0.1:8000/features/jiangshan-map/) 或 [公元 755 年](http://127.0.0.1:8000/features/jiangshan-map/?year=755)。无需安装前端依赖。

## 来源与修改

这是基于 [江山时序 Jiangshan Atlas](https://github.com/DeanChensj/jiangshan-map) 的非官方教育衍生项目。[原作者官网](https://deanchen.me/jiangshan-map/) · [上游版本 f341db2](https://github.com/DeanChensj/jiangshan-map/tree/f341db2a821b16b02c28665a3b1b9c9bda09c9ce)

2026-12-12 将地图作为独立模块导入。按上游再分发限制，移除了 CHGIS V6 与 Hartwell 的郡州府边界及其跨层引用，重新生成了地图脚本和资源版本号。预览图片引用上游，未随仓库分发。部分时期缺少细分边界，无法按郡州府高亮。历史疆域仅供学习参考。

地图代码版权 © 2026 DeanChensj，遵循 [GPL-3.0](features/jiangshan-map/LICENSE)。政权轮廓源自 historical-basemaps，现代省界遵循 DataV GeoAtlas 条款。详见[上游中文说明](features/jiangshan-map/README_ZH.md)和[数据来源及许可](features/jiangshan-map/data/atlas/README.md)。

## 数据检查

在 `features/jiangshan-map/` 下运行 `node scripts/build_atlas.js --check` 核对源数据和生成文件。上游快速测试中，核心数据和地图时间轴通过。另有三个测试组在依赖郡州府的用例处失败，分别涉及黄州边界高亮、齐郡搜索结果合并和荆州历史归属。查询时请留意「邻近古城」只表示距离，不能据此判断行政归属。
