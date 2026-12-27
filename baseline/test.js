// 独立微实验基线：验证核心碰撞判定与关键边界约束，防止 AI 改动破坏既有规则

function checkCollision(player, asteroid) {
  return Math.hypot(player.x - asteroid.x, player.y - asteroid.y) < (player.size + asteroid.size);
}

function clampWeaponLevel(level) {
  return Math.min(Math.max(level || 1, 1), 3);
}

function getBossPhase(hpRatio) {
  if (hpRatio > 0.6) return 1;
  if (hpRatio > 0.3) return 2;
  return 3;
}

function runTests() {
  const p1 = { x: 100, y: 100, size: 10 };
  const a1 = { x: 105, y: 105, size: 10 };
  console.log("测试1（正常碰撞）:", checkCollision(p1, a1) === true ? "✅ 通过" : "❌ 失败");

  const a2 = { x: 120, y: 120, size: 10 };
  console.log("测试2（边界擦肩）:", checkCollision(p1, a2) === false ? "✅ 通过" : "❌ 失败");

  console.log("测试3（火力等级上限 Lv.3）:", clampWeaponLevel(5) === 3 && clampWeaponLevel(0) === 1 ? "✅ 通过" : "❌ 失败");

  const bossOk = getBossPhase(0.8) === 1 && getBossPhase(0.5) === 2 && getBossPhase(0.2) === 3;
  console.log("测试4（Boss三阶段边界）:", bossOk ? "✅ 通过" : "❌ 失败");
}

runTests();
