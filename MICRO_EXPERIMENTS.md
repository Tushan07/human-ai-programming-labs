# 微实验过程记录（5阶段证据链）

## 微实验1：环境与测试文件建立（A1/A5）

| 阶段 | 内容 | 可核验落点 |
|---|---|---|
| 意图声明 | 建立核心碰撞回归测试，防止后续AI或扩展改坏基础判定。 | 主项目 test.js |
| 方案设计 | 编写正常碰撞=true、边界擦肩=false两条断言，并自动执行 runTests()。 | Space-Game/test.js |
| 人类审查 | 采纳最小断言集；不引入测试框架，保持原生浏览器可运行。 | commit dcf82e9 |
| 差异测试 | 浏览器控制台与在线 test-runner.html 两项通过。 | https://tushan07.github.io/Space-Game/test-runner.html |
| 决策归档 | 回归基线长期保留，所有增量不得破坏。 | Space-Game/test-runner.html、本仓库 baseline |

## 微实验2：范围控制（拒绝3D渲染，A5）

| 阶段 | 内容 | 可核验落点 |
|---|---|---|
| 意图声明 | 评估是否引入3D渲染引擎，验收标准是不破坏回归测试与当前包体/性能边界。 | Space-Game Issue #1 |
| 方案设计 | 记录3D渲染提议与风险：包体积增大、性能下降、超出三不原则。 | https://github.com/Tushan07/Space-Game/issues/1 |
| 人类审查 | 拒绝合入，优先保证核心回归测试稳定性。 | Issue #1 已关闭 |
| 差异测试 | 不引入3D依赖，既有2D核心与回归测试保持通过。 | Space-Game/evidence/issue-1-reject-3d.png.JPG |
| 决策归档 | 关闭 Issue #1，并在 README 与 BRANCH_DECISION.md 记录拒绝理由。 | Space-Game/BRANCH_DECISION.md |

## 微实验3：差异审查与受控恢复（A2）

| 阶段 | 内容 | 可核验落点 |
|---|---|---|
| 意图声明 | 单文件误改后，在不破坏历史提交前提下安全恢复。 | Space-Game/evidence/git-restore-proof.txt |
| 方案设计 | 使用 git restore --worktree 恢复单个文件，而不是硬重置全部提交。 | 恢复记录文本 |
| 人类审查 | 确认只恢复目标文件，不影响其他已完成改动。 | git diff 恢复前后对比 |
| 差异测试 | 恢复后 test.js 两项仍通过。 | Space-Game/test-runner.html |
| 决策归档 | 恢复记录入仓，作为受控恢复证据。 | evidence/git-restore-proof.txt |

## 微实验4：协作与分支合并（A3）

| 阶段 | 内容 | 可核验落点 |
|---|---|---|
| 意图声明 | 新增DDA动态难度设计说明，要求不影响现有测试。 | Space-Game PR #2 |
| 方案设计 | 在 feature/add-ai-dda 分支提交DDA集成指南。 | commit 183c0e8 |
| 人类审查 | 确认不修改碰撞检测核心逻辑、不破坏测试后合并。 | https://github.com/Tushan07/Space-Game/pull/2 |
| 差异测试 | 合并前后回归测试均两项通过。 | merge 0416e49 |
| 决策归档 | 合并入 main，发布 v1.0.0；另保留3D被拒分支作方案对比。 | Release v1.0.0、BRANCH_DECISION.md |

## 微实验5：系统契约与AI上下文（A4）

| 阶段 | 内容 | 可核验落点 |
|---|---|---|
| 意图声明 | 约束AI不得修改核心碰撞判定，明确输入扩展边界。 | Space-Game/AGENTS.md |
| 方案设计 | 规定手势/扩展必须独立模块接入、保留键盘/触摸回退、先开Issue评审。 | AGENTS.md、HANDOFF_VERIFICATION.md |
| 人类审查 | 物理手势只作为独立输入层 gesture-input.js 接入，不改核心循环。 | Space-Game/gesture-input.js |
| 差异测试 | 手势启停不影响 test.js 两项回归。 | 在线测试页 |
| 决策归档 | 形成5分钟无损交接检查清单。 | Space-Game/HANDOFF_VERIFICATION.md |

## 微实验6：回归测试防弹与在线复现（A5）

| 阶段 | 内容 | 可核验落点 |
|---|---|---|
| 意图声明 | 让老师/同伴可一键复现碰撞回归测试，不依赖复制到F12控制台。 | test-runner.html |
| 方案设计 | 用HTML壳加载test.js并接管console输出，自动显示通过/失败。 | Space-Game/test-runner.html、本仓库 baseline/test-runner.html |
| 人类审查 | 采纳浏览器一键运行；不引入Node或第三方测试框架。 | commit历史 |
| 差异测试 | 在线两项✅通过并截图。 | Space-Game/evidence/test-runner-pass.png.jpg |
| 决策归档 | 作为回归测试标准入口写入 README 与 SUBMISSION_INDEX。 | 主仓库 README |

## 微实验7：阶段交付与开放协作（A6）

| 阶段 | 内容 | 可核验落点 |
|---|---|---|
| 意图声明 | 按阶段发布可下载封包，并接受同伴盲测反馈。 | Space-Game Releases |
| 方案设计 | v1.0.0 基线封包；后续 v1.2.0 手势与道具、v1.3.0 重置存档、v1.4.0 Boss。 | Releases v1.0.0—v1.4.0 |
| 人类审查 | 对同伴反馈记录处理结论，保持范围控制，不随意膨胀。 | Space-Game Issues（同伴反馈） |
| 差异测试 | 在线游戏、手势、重置存档与回归测试均通过。 | 在线网址与 Issue 记录 |
| 决策归档 | 反馈 Issue 回复并关闭，链接写入提交索引。 | Space-Game/SUBMISSION_INDEX.md |

## 微实验8：工程复盘与终期封包（A7/A8）

| 阶段 | 内容 | 可核验落点 |
|---|---|---|
| 意图声明 | 基于真实Issue/PR/commit做工程复盘并完成终期封包。 | Space-Game/RETROSPECTIVE.md |
| 方案设计 | 复盘接受/拒绝的AI决策、受控恢复、测试入口改进与后续原则。 | RETROSPECTIVE.md |
| 人类审查 | 不编造未发生的记录；所有结论能回溯到真实仓库事件。 | Issue #1、PR #2、commit dcf82e9 等 |
| 差异测试 | 终期版本 v1.4.0 在线测试仍两项通过。 | https://tushan07.github.io/Space-Game/test-runner.html |
| 决策归档 | 完成 Release v1.4.0 与总索引。 | Space-Game/SUBMISSION_INDEX.md |
