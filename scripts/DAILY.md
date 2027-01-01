# Claropack 英文博客发布

目标是让采购商通过一篇有用的英文指南完成一次明确的选型、试样或报价准备。用北京时间的实际发布日期。只对 Claropack 生效。

## 发布前

- 在本仓库根目录工作，核实 Git 远端为 parkourV/claropack-official，分支为 main。先检查工作区、远端、正式站 /blog/ 和 /feed.xml，确认没有同日文章。若有同日内容已上线，只验收。如本地已有同日未部署稿，先检查并续发同一篇。网络中断后先核对远端提交与线上内容，避免重复提交。
- 工作区干净时先获取远端更新并仅快进同步。若存在其他人的未完成修改，使用基于远端 main 的独立工作树，避免合并或覆盖无关改动。不重置、不强推。
- 查看 ../outputs/Claropack-US-Intent-100.xlsx、../outputs/Claropack-US-bulk.csv 与已公开的文章列表，辨别词义与购买阶段。表中是历史快照，缺数不代表零。不得抓取共享付费账号。检查是否已有同一意图的文章，换一个真正不同的买家问题。现有文章正文见 src/data/posts.jsx、buyerGuides.js 和 daily 目录。
- 每周主题建议覆盖冷饮 PET、奶茶注塑 PP、杯盖膜、定制印刷、采购物流及配套食品包装。以塑料杯为主。可从下面的选题或新需求中选一个。用真实规格、可复算示例、可执行清单替代同义改写。外部内容只做调研，不拷贝图文。对单位、法规等专业事实核验权威来源，缺证据时换题。不能编造销量、客户故事、认证、兼容性、报价、MOQ、交期或搜索量。
- 可选题包括多店分货时整箱与拆箱差额、两次补单的印刷版本检查、门店换杯后旧盖库存如何过渡、封口膜试机记录表、搅拌杯和饮用杯的分装损耗、甜品桶堆叠配送前的净空测量、混装外箱询价需要哪些实测数据。每次再与已发文章比对。

## 采购需求选题补充

按现有发布频率选题。先核对已发文章，避免用新标题重复已有的尺寸表、印刷补单和杯盖试样指南。用户的美国市场词表可在 ../outputs/Claropack-Buyer-Expansion.xlsx 查看，待验证词没有独立搜索量依据。日更时可从下面选取一个仍有内容缺口的主题。

- 两家奶茶店分开订货与集中下单的差额。按两个门店和两种销量分别向上取整，解释调拨成本需要单独询价。链接 /bubble-tea-cups/#menu-order。
- 奶茶店更换 95 mm PP 系列时怎样处理剩余杯膜。记录现有卷标、剩余卷数、试封结果和停用条件。链接 /products/lids-sealing-films/#match-closure。
- 塑料杯订单怎样比较含运费的每千只成本。用说明为假设的算例区分采购杯数和实际装箱杯数，不提供工厂承诺价格。链接 /bubble-tea-cups/#menu-order。
- 透明熟食盒三层陈列需要多高的净空。给出实测装盖高度和叠放增量的计算示例，避免把容器高度直接乘三。链接 /food-packaging/#meal-order。
- 沙拉酱装在碗内还是独立装袋。给出两种包装的配件清单和相同配送条件下的试样表，避免重复涂层科普。链接 /food-packaging/#meal-order。
- 同一图案用在两种锥度的塑料杯上。说明如何分别核对展开稿、接缝和文字缩放，链接 /bubble-tea-cups/#boba-print。
- 冷饮店一箱杯与一箱盖数量不同时如何补货。分开扣减可用库存，补货前核对盖件代码。链接 /products/lids-sealing-films/#match-closure。

## 写作与生成

只新增一份 src/data/daily/英文短横线标题.json。参考 how-many-iced-coffee-cups-and-lids-to-order.json 的字段。不要把未发布的计划稿放在这里。写原创英文，首段直接回答问题，配有实际决策意义的表格或计算过程、2 至 3 个常见问题和准确的采购入口。读一遍成品，复算所有数字。

- date 使用 YYYY-MM-DD，keyword 为独立主词，title 和 description 唯一，excerpt 用于列表。日期、标题、关键词、旧文意图均需查重。
- topic 使用 Cup sizes、Materials、Lids & delivery、Custom printing、Food packaging 或 Purchasing。category 使用 pet、pp、food、mixed、lids 或 paper。
- scene 从 src/data/verifiedImages.js 已审查的无标识图片选取，检查实图与 caption 是否匹配。不要把场景图当 SKU 证据。samples 只填当前目录有的杯型代码，不适用时省略此字段。图片不含 JH 或其他商标。
- purchase 是站内采购路径与英文锚文本的二元数组，选最能解决文章问题的入口。related 放 2 到 3 个已存在的相关文章 slug。sources 用可公开核实的资料标题和页面 URL。严禁把内部资料、账号参数和询盘私人信息放上网。
- 构建时自动生成主页最新入口、列表、文章、JSON-LD、站点地图、图片地图、RSS、机器可读目录和兼容跳转。不要手工将每日文章写入 public/sitemap.xml。

## 验收与发布

在项目根目录依次执行以下命令，逐项检查退出状态。测试不向生产提交询盘。

```powershell
npm.cmd run build
node scripts/test-brief.mjs
node scripts/verify.mjs
node --test scripts/test-inquiries.mjs
node scripts/audit-render.mjs
python -X utf8 scripts/check-publication.py
```

查看首页和新文的桌面、手机展示，确认图文与规格、购买入口、博客列表、FAQ 一致。失败时修复或换可靠选题后从头验证。

确认变更只包含当日 JSON 和对应 dist 生成物。在干净的专属工作区，仅暂存该文章文件与 dist，核对 git diff --cached --stat 及源文件空白错误，正常提交后 git push origin main。若直连超时，使用当前系统已配置的 GitHub 代理和 Git HTTP/1.1，不得查看或输出令牌。提交在远端后由 Cloudflare 自动部署。

```powershell
python -X utf8 scripts/check-publication.py --live
```

正式站检查为只读，含正文、全部页面、询价参数、图片、站点地图与 RSS。遇到传播等待，复查原部署。不要把已推送当成已上线。用中文报告链接、主词、主要采购页、验收结果和限制。发布质量优先，无法完成时说明阻塞并保留当天草稿。
