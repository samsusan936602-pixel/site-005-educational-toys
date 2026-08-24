# SITE-005: Sprout — Educational Toys & Learning Kits

## Brand Positioning
- **Name:** Sprout
- **Domain:** sproutlearn.com (未部署)
- **Audience:** Parents 28-45, educators, homeschoolers focused on STEM/creative learning
- **Tone:** Warm, curious, premium but approachable, evidence-based
- **References:** Lovevery.com, KiwiCo.com, MelissaAndDoug.com premium tier

## 与已有站点的差异化声明

| 维度 | Site-004 (Nexus) 用的 | 本站用什么 |
|------|----------------------|-----------|
| Hero | 左右分栏（文字左+图右） | 全宽沉浸式图片+底部叠加文字 |
| Categories | Bento 4列网格 | 横向滚动卡片（snap scroll） |
| Featured | 4列等分网格 | 非对称大小不一（1大3小） |
| Why X | 3列等分卡片 | 全宽垂直堆叠叙事条 |
| Brand Story | 左右分栏（文字左+图右） | 全宽背景图+叠加文字 |
| Reviews | 3列等分卡片 | 单条大引用+横向滚动 |
| Section顺序 | Hero→Trust→Cat→Featured→Tech→Story→Reviews→Guides | Hero→Cat→Story→Featured→Why→Reviews→Trust→Guides |
| 导航 | 固定顶部bar | 浮动胶囊导航（居中悬浮） |
| 卡片圆角 | 全大圆角(2rem) | 混合（图直角+卡圆角8px） |
| 动画重点 | 滚动渐显+磁吸hover | 手风琴展开+视差滚动 |

## Design Read
"Reading this as: DTC e-commerce for parents/educators, with Soft Structuralism aesthetic (warm but not beige), leaning toward Tailwind v4 + Outfit font + Framer Motion."

- **Vibe Archetype:** Soft Structuralism — warm off-white (#FAF9F7), muted olive (#6B7C5C), brick accent (#C25B3F), charcoal text (#1F1F1F)
- **Layout Archetype:** Full-width Immersive — 全宽图片叠加+横向滚动+非对称网格
- **Dials:** DESIGN_VARIANCE: 9 / MOTION_INTENSITY: 7 / VISUAL_DENSITY: 3

## Categories (6)
| slug | name | target |
|------|------|--------|
| stem | STEM & Science Kits | 20 |
| building | Building & Construction | 20 |
| arts | Arts & Crafts | 20 |
| puzzles | Puzzles & Logic | 10 |
| reading | Reading & Language | 20 |
| sensory | Sensory & Motor Skills | 20 |

## Design System
- **Font:** Outfit (display + body) + JetBrains Mono (meta) — via next/font/google
- **Palette:** Olive + Brick + Paper — #FAF9F7 bg, #6B7C5C olive, #C25B3F brick, #1F1F1F ink
- **CSS:** @theme inline, 20+ named classes
- **Components:** CVA Button/Card/Badge/Input
- **Animation:** Framer Motion — accordion expand + parallax scroll + whileInView staggered
- **Cards:** 混合圆角 — 图片直角, 卡片8px圆角 (不同于Site-004的2rem大圆角)

## Homepage 8 Sections（差异化顺序）
1. Hero — 全宽沉浸式图片+底部叠加文字 "Growing curious minds"（非左右分栏）
2. Categories — 横向滚动snap卡片（非Bento网格）
3. Brand Story — 全宽背景图+叠加文字（非左右分栏）
4. Featured — 非对称1大3小产品展示（非4列等分）
5. Why Sprout — 全宽垂直堆叠叙事条（非3列等分卡片）
6. Reviews — 单条大引用+横向滚动（非3列等分）
7. Trust strip — 4个信任标识横向条（顺序靠后，不在Hero下面）
8. Guides — 3篇文章卡片
