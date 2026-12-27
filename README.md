# Human-AI Programming Labs（人机协同编程微实验记录仓库）

本仓库用于归档《人机协同编程与工作流基础》课程的共同微实验过程证据、可复现基线与 A1—A8 作业映射。

主项目仓库（自选作品）：
https://github.com/Tushan07/Space-Game

主项目在线演示：
https://tushan07.github.io/Space-Game/

主项目在线回归测试：
https://tushan07.github.io/Space-Game/test-runner.html

本仓库独立基线测试页：
https://tushan07.github.io/human-ai-programming-labs/baseline/test-runner.html

---

## 仓库定位

- **共同微实验**：记录意图声明、方案设计、人类审查、差异测试、决策归档等过程。
- **可复现基线**：提供独立的碰撞与边界逻辑测试文件，可在浏览器直接运行。
- **作业映射**：把课程 A1—A8 作业对应到主项目 `Space-Game` 的真实 Issue、PR、Commit、Release 与证据文件。

---

## 目录结构

- `MICRO_EXPERIMENTS.md`：微实验过程记录与 5 阶段证据链
- `docs/A1_A8_EVIDENCE.md`：A1—A8 作业与主项目证据映射表
- `baseline/test.js`：独立回归测试基线
- `baseline/test-runner.html`：独立一键测试页

---

## 如何复现

在线直接打开：
`https://tushan07.github.io/human-ai-programming-labs/baseline/test-runner.html`

预期显示：
- 测试1（正常碰撞）：✅ 通过
- 测试2（边界擦肩）：✅ 通过
- 测试3（火力等级上限 Lv.3）：✅ 通过
- 测试4（Boss三阶段边界）：✅ 通过

---

## 边界与真实性说明

- 本仓库只归档真实发生过的工程操作与可复现基线，不伪造对话或测试结果。
- 主项目坚持三不原则：不引入重型框架、不做联机、不做3D；不改核心碰撞判定公式。
