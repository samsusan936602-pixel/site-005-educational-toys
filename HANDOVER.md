# Site-005 Sprout — 交接文档

> 生成时间：2026-07-23
> 路径：`D:\site-factory\sites\site-005-educational-toys\nextjs\`

---

## 基本信息

| 项目 | 值 |
|------|-----|
| 品牌名 | Sprout |
| 品类 | 教育玩具 & 学习套装 |
| 域名 | sproutlearn.com（未部署） |
| 联系邮箱 | 未配置；部署前使用已验证的真实邮箱 |
| 公司 | 未配置；部署前使用已验证的法定主体资料 |
| 配色 | Olive + Brick + Paper — #FAF9F7 bg, #6B7C5C olive, #C25B3F brick, #1F1F1F ink |
| 字体 | Outfit + JetBrains Mono，via next/font/google |
| 框架 | Next.js 15 + React 19 + Tailwind v4 + Zustand 5 + Framer Motion 11 |
| 额外依赖 | lucide-react, class-variance-authority, clsx, tailwind-merge |
| 端口 | 3012 |

---

## 产品数据

| 项目 | 值 |
|------|-----|
| 总产品数 | 130 |
| 数据来源 | 真实 Shopify `/products.json` |
| 来源店铺 | melissaanddoug.com (242), habausa.com (246) |
| 图片 | 全部来自 cdn.shopify.com，0重复，0无图 |
| 价格 | 真实变体价格，全部 > $5 |

**分类分布：**

| slug | 名称 | 数量 |
|------|------|------|
| stem | STEM & Science Kits | 20 |
| building | Building & Construction | 20 |
| arts | Arts & Crafts | 20 |
| puzzles | Puzzles & Logic | 29 |
| reading | Reading & Language | 21 |
| sensory | Sensory & Motor Skills | 20 |

---

## 设计差异化声明（与Site-004对比）

| 维度 | Site-004 (Nexus) | Site-005 (Sprout) |
|------|------------------|--------------------|
| Vibe | Ethereal Glass (OLED黑+蓝) | Soft Structuralism (暖白+橄榄绿+砖红) |
| Hero | 左右分栏（文字左+图右） | 全宽沉浸式图片+底部叠加文字 |
| Categories | Bento 4列非对称网格 | 横向滚动snap卡片（带左右箭头） |
| Brand Story | 左右分栏 | 全宽背景图+叠加文字 |
| Featured | 4列等分 | 非对称1大3小布局 |
| Why X | 3列等分卡片 | 全宽垂直堆叠叙事条（12列grid编号式） |
| Reviews | 3列等分卡片 | 单条大引用+圆点切换轮播 |
| Section顺序 | Hero→Trust→Cat→Featured→Tech→Story→Reviews→Guides | Hero→Cat→Story→Featured→Why→Reviews→Trust→Guides |
| 卡片圆角 | 全大圆角(2rem) Double-Bezel | 混合（图直角+卡8px圆角） |
| 动画重点 | staggered reveal + magnetic hover | 手风琴式叙事 + 单条引用切换动画 |
| 字体 | Geist + Geist Mono | Outfit + JetBrains Mono |
| 配色方向 | Cold Luxury (黑+蓝) | Olive+Brick+Paper (暖白+绿+红) |

---

## 文件结构

```
site-005-educational-toys/
├── SITE-PLAN.md              # 方案文档（含差异化声明表）
├── HANDOVER.md               # 本文档
├── design/color-tokens.css   # CSS变量
└── nextjs/
    ├── app/
    │   ├── layout.tsx         # Outfit+JetBrains_Mono via next/font
    │   ├── page.tsx           # 8 sections, 全宽沉浸式Hero+横向滚动+非对称Featured
    │   ├── globals.css        # @theme inline + 20+ named classes + 兼容层
    │   ├── shop/page.tsx      # 分类筛选pills + 排序
    │   ├── product/[id]/page.tsx
    │   ├── cart/ checkout/ order-confirmation/ about/
    │   ├── privacy/ terms/ refund/ returns/ shipping/ accessibility/ product-safety/
    │   └── api/ (products, categories, checkout)
    ├── components/
    │   ├── layout/ (Header, Footer)
    │   ├── cart/ (CartDrawer)
    │   ├── product/ (ProductCard)
    │   ├── animations/ (RevealOnScroll, MagneticButton)
    │   ├── ui/ (button, badge, card, input, sheet, Toast)
    │   └── Reveal.tsx
    ├── config/ (site.ts, policies.ts)
    ├── docs/POLICY-DEPLOYMENT-CHECKLIST.md
    └── lib/
        ├── api/ (client.ts, types.ts)
        ├── data/products.ts   # 130真实产品
        └── store/ (cart.ts, ui.ts)
```

**globals.css 包含兼容层：** 将模板旧变量名映射到新变量。

---

## 构建状态

```
20个生成页面，18项自动化测试通过
┌ ○ /                    8.08 kB   159 kB
┌ ○ /shop                52.5 kB   204 kB
┌ ƒ /product/[id]        4.83 kB   146 kB
┌ ○ /shipping              164 B   106 kB
┌ ○ /returns               169 B   106 kB
┌ ○ /product-safety        169 B   106 kB
┌ ○ /privacy               169 B   106 kB
┌ ○ /terms                 164 B   106 kB
┌ ○ /accessibility         169 B   106 kB
✅ 生产构建通过
```

---

## TODO

- [ ] 部署前填写真实法定主体、地址、邮箱、退货地址和适用法域
- [ ] 按 `nextjs/docs/POLICY-DEPLOYMENT-CHECKLIST.md` 完成运营与法务核验
- [ ] 部署 AWS Amplify
- [ ] sitemap.xml + robots.txt
- [ ] 产品页 JSON-LD
- [ ] 图片懒加载优化

---

## 启动命令

```powershell
cd "D:\site-factory\sites\site-005-educational-toys\nextjs"
npx next build
npx next dev -p 3012
```

---

## 续接提示词

```
你正在续接 Site-005 Sprout 教育玩具独立站项目。

项目路径：D:\site-factory\sites\site-005-educational-toys\nextjs\
交接文档：D:\site-factory\sites\site-005-educational-toys\HANDOVER.md
Agent架构：D:\site-factory\AGENT-SYSTEM.md
构建标准：D:\site-factory\BUILD-STANDARDS.md

当前状态：
- 130个真实产品（2个Shopify店铺：melissaanddoug.com, habausa.com）
- 6个分类（stem20/building20/arts20/puzzles29/reading21/sensory20），图片0重复0无图，全部cdn.shopify.com
- Next.js 15 + React 19 + Tailwind v4 + Zustand 5 + Framer Motion 11
- 设计：Soft Structuralism风格，Olive+Brick+Paper配色，Outfit字体
- 首页8个section，与Site-004完全不同的布局骨架
- 构建生成20个页面，18项自动化测试通过

设计差异化（与Site-004不同）：
- Hero: 全宽沉浸式图片+底部叠加（非左右分栏）
- Categories: 横向滚动snap卡片（非Bento网格）
- Featured: 非对称1大3小（非4列等分）
- Why: 垂直堆叠叙事条（非3列卡片）
- Reviews: 单条大引用轮播（非3列卡片）
- Section顺序: Hero→Cat→Story→Featured→Why→Reviews→Trust→Guides

设计铁律（见AGENT-SYSTEM.md）：
1. 每站设计必须独一无二 — 不得与Site-004或其他站点布局相似度>50%
2. 产品图片唯一性 — 0重复、0无图、禁止占位图、全部cdn.shopify.com
3. 字体用next/font/google自托管
4. 禁止Inter/Roboto/Arial/Fraunces
5. 动画用cubic-bezier曲线，Framer Motion

API架构：
- app/api/products/route.ts 直接 import from lib/data/products.ts
- 客户端通过 lib/api/client.ts 调用 /api/products

请先阅读 HANDOVER.md 和 AGENT-SYSTEM.md，然后告诉我你想做什么。
```
