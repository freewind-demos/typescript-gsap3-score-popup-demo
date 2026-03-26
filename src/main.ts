import { gsap } from 'gsap';

interface Gem {
  element: HTMLElement;
  x: number;
  y: number;
  score: number;
}

const gameArea = document.getElementById('gameArea')!;
const scoreDisplay = document.getElementById('score')!;
let totalScore = 0;

// 创建宝石网格
function createGems(): void {
  const cols = 5;
  const rows = 5;
  const gemSize = 60;
  const gap = 10;
  const startX = (400 - (cols * gemSize + (cols - 1) * gap)) / 2;
  const startY = (400 - (rows * gemSize + (rows - 1) * gap)) / 2;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const gem = document.createElement('div');
      gem.className = `gem color-${Math.floor(Math.random() * 5)}`;
      const x = startX + col * (gemSize + gap);
      const y = startY + row * (gemSize + gap);
      gem.style.left = `${x}px`;
      gem.style.top = `${y}px`;

      // 随机分值
      const score = [10, 20, 50, 100][Math.floor(Math.random() * 4)];
      (gem as any).dataset.score = score;

      gem.addEventListener('click', () => handleGemClick(gem, x, y));
      gameArea.appendChild(gem);
    }
  }
}

// 处理宝石点击
function handleGemClick(gem: HTMLElement, x: number, y: number): void {
  const score = parseInt((gem as any).dataset.score || '10', 10);

  // 显示得分弹出动画
  showScorePopup(x, y, score);

  // 移除宝石
  gsap.to(gem, {
    scale: 0,
    opacity: 0,
    duration: 0.3,
    ease: 'back.in(2)',
    onComplete: () => gem.remove()
  });
}

// 得分弹出动画
function showScorePopup(x: number, y: number, score: number): void {
  const popup = document.createElement('div');
  popup.className = 'score-popup';
  popup.textContent = `+${score}`;
  popup.style.left = `${x}px`;
  popup.style.top = `${y}px`;
  gameArea.appendChild(popup);

  // 更新总分
  totalScore += score;
  scoreDisplay.textContent = totalScore.toString();

  // GSAP 动画：向上飘动并淡出
  gsap.to(popup, {
    y: -80,           // 向上移动80px
    opacity: 0,       // 逐渐透明
    scale: 1.5,       // 稍微放大
    duration: 0.8,    // 动画时长0.8秒
    ease: 'power2.out',
    onComplete: () => popup.remove()
  });
}

// 初始化
createGems();

// 点击空白区域生成随机得分宝石（演示用）
gameArea.addEventListener('dblclick', (e) => {
  if ((e.target as HTMLElement).classList.contains('gem')) return;
  const rect = gameArea.getBoundingClientRect();
  const x = e.clientX - rect.left - 30;
  const y = e.clientY - rect.top - 30;

  const gem = document.createElement('div');
  gem.className = `gem color-${Math.floor(Math.random() * 5)}`;
  gem.style.left = `${x}px`;
  gem.style.top = `${y}px`;
  const score = [10, 20, 50, 100][Math.floor(Math.random() * 4)];
  (gem as any).dataset.score = score;
  gem.addEventListener('click', () => handleGemClick(gem, x, y));
  gameArea.appendChild(gem);
});
