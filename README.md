# GSAP3 得分弹出动画

## 简介

本 Demo 演示如何在 TypeScript 项目中使用 GSAP 3 实现消除类游戏中常见的得分数字弹出动画。当玩家消除宝石时，分数会从消除位置弹出，向上飘动并逐渐消失。

## 快速开始

### 环境要求

- Node.js 16+
- 浏览器支持 ES2020

### 安装依赖

```bash
npm install
```

### 运行

```bash
npm run dev
```

然后在浏览器中打开显示的地址，点击宝石即可看到得分弹出动画。

## 核心代码解析

### 1. 得分弹出动画函数

```typescript
function showScorePopup(x: number, y: number, score: number): void {
  // 创建弹出元素
  const popup = document.createElement('div');
  popup.className = 'score-popup';
  popup.textContent = `+${score}`;
  popup.style.left = `${x}px`;
  popup.style.top = `${y}px`;
  gameArea.appendChild(popup);

  // GSAP 动画：向上飘动并淡出
  gsap.to(popup, {
    y: -80,           // 向上移动80px
    opacity: 0,       // 逐渐透明
    scale: 1.5,       // 稍微放大
    duration: 0.8,    // 动画时长0.8秒
    ease: 'power2.out'
  });
}
```

### 2. 消除宝石动画

```typescript
function handleGemClick(gem: HTMLElement, x: number, y: number): void {
  // 显示得分弹出
  showScorePopup(x, y, score);

  // 宝石消失动画
  gsap.to(gem, {
    scale: 0,
    opacity: 0,
    duration: 0.3,
    ease: 'back.in(2)'
  });
}
```

### 3. GSAP 关键概念

**ease: 'power2.out'**
- 表示动画以较快速度开始，逐渐减速结束
- 适合弹出类动画，自然感强

**ease: 'back.in(2)'**
- 带一点回弹效果
- `in` 表示从内向外扩展
- `2` 是回弹强度参数

**y: -80**
- 相对当前位置向上移动 80px
- 负值表示向上，正值表示向下

## 完整流程

```
用户点击宝石
    ↓
触发 handleGemClick()
    ↓
创建得分弹窗元素
    ↓
启动 GSAP 弹出动画（向上飘动+淡出+放大）
    ↓
启动 GSAP 宝石消失动画（缩小+透明）
    ↓
动画结束后移除 DOM 元素
```

## 动画参数说明

| 参数 | 含义 | 效果 |
|------|------|------|
| y: -80 | 向上移动80px | 飘起效果 |
| opacity: 0 | 渐变为完全透明 | 消失效果 |
| scale: 1.5 | 放大到1.5倍 | 突出效果 |
| duration: 0.8 | 动画持续0.8秒 | 节奏感 |
| ease: 'power2.out' | 缓出效果 | 自然过渡 |

## 注意事项

- 动画元素需要设置 `pointer-events: none` 避免遮挡
- 动画完成后记得移除 DOM 元素防止内存泄漏
- GSAP 默认支持链式调用和队列管理
