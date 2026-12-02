# 共建路线图 / Community roadmap

AITerminal 已开放桌面终端、AI 执行链和插件宿主源码。欢迎将真实需求变成小而完整的贡献；以下是协作方向，不是交付日期承诺。提出方案时请给出可重现问题、实现边界和验收方法。

1.7.0 已实现 [HexHub 对比评估](HEXHUB_ASSESSMENT.md) 中的原生分屏、会话搜索、布局保存/恢复、SFTP 文件面板及绑定会话的固定插件面板，并更新主界面。操作见 [使用手册](USER_GUIDE.md#多会话工作区)，范围与证据见 [工作区验证](WORKSPACE_VERIFICATION.md)。主机树、完整命令批量执行、跨会话 AI 编排和对外 MCP 服务端仍待实现；持续高输出的背压、内存预算与长时间负载测量仍是可靠性方向。

Version 1.7.0 implements native splits, session search, saved layouts, SFTP file panes and session-bound pinned plugin panels, with updated UI. Host trees, batch commands, cross-session AI orchestration and an external MCP server remain planned. See [verification](WORKSPACE_VERIFICATION.md) for actual coverage; sustained-output backpressure and resource budgets remain open work.

| 方向 / Area | 可以贡献什么 / Opportunities | 验收关注点 / Evidence |
| --- | --- | --- |
| 会话工作区 / Session workspaces | 主机分组、收藏、OpenSSH 配置导入、批量命令、目录恢复 / Host groups, favorites, OpenSSH import, batch commands and directory restore | 目标与取消独立；恢复不重放命令；真实 PTY/SSH 与负载验证 / Target ownership, safe restore and real backend checks |
| 插件入门 / Plugin onboarding | 英文 API 示例、小型离线插件、错误诊断说明 / English examples, small offline plugins, actionable diagnostics | 从干净目录生成、加载、运行、打包；无 Key 可复现 / Works from a clean checkout |
| 运维工具 / Operations plugins | Kubernetes、日志分析、备份校验、交互式 CLI 助手 / Kubernetes, log analysis, backup verification, CLI helpers | 明确目标与权限；只读优先；写操作审计、取消和清理 / Explicit targets, audited writes, cancellation |
| 模型与 MCP / Models and MCP | 协议适配、MCP OAuth 设计、Schema 兼容性、真实服务样例 / Protocol adapters, OAuth design, schema compatibility | 不向插件暴露宿主 Key；失败诊断、超时与标签隔离 / Credential boundaries, failures and isolation |
| 插件分发 / Distribution | 社区插件索引、来源与兼容性展示、更新体验 / Community catalogs, provenance, compatibility and updates | 内容摘要、可审查源码、更新失败保留旧版 / Integrity and recoverable updates |
| 插件界面 / Plugin UI | 更清晰的任务进度、面板可访问性、配置说明 / Progress, panel accessibility and configuration help | 纯文本/声明式渲染、键盘操作、多标签测试 / Safe rendering, keyboard and tab behavior |
| 终端可靠性 / Terminal reliability | Windows WSL、SSH 重连、tmux、Unicode、resize 与 Codex 交互回归 / WSL, SSH, tmux, Unicode, resize and CLI regressions | 真实 PTY、屏幕或输入证据；关闭标签后清理 / Real PTY evidence and cleanup |
| 发布与架构 / Releases and architecture | 安装体验、签名方案、模块拆分、可复现构建 / Installation, signing, modularity and reproducible builds | 三平台启动门禁、源包一致、可定位的失败 / Three-platform startup and traceability |

适合作为首次贡献：补充一个 SDK 英文示例；为运维闯关增加一题并验证计分；给已有插件完善参数解释；为一个已复现的终端问题补充回归步骤。涉及执行权限、持久化状态、插件市场或新 UI 协议的变更，请先讨论设计。

Good first contributions include an SDK example, a tested Ops Quest puzzle, clearer plugin parameter descriptions, or a reproducible terminal regression. Discuss changes to execution permissions, persistent state, catalogs or UI protocols before implementation.

在 [Discussions](https://github.com/Amo-Zeng/AITerminal/discussions) 交流想法，用 [插件提案](https://github.com/Amo-Zeng/AITerminal/issues/new?template=plugin_proposal.yml) 描述新插件，用 [Issues](https://github.com/Amo-Zeng/AITerminal/issues) 跟踪具体问题。开始代码贡献前阅读 [CONTRIBUTING.md](CONTRIBUTING.md)。

### Issue follow-up (2026-12-02)

以下状态已在 GitHub 同步：[#1](https://github.com/Amo-Zeng/AITerminal/issues/1) 已标记完成；[#2](https://github.com/Amo-Zeng/AITerminal/issues/2) 保持开放等待设计；[#6](https://github.com/Amo-Zeng/AITerminal/issues/6) 的英文示例更新仍待提交与维护者审查。

- [#1](https://github.com/Amo-Zeng/AITerminal/issues/1)（已完成）：当前发布目标覆盖 Windows、Linux 和 macOS；本地终端使用对应系统 Shell（Windows 使用 WSL Ubuntu），可运行目标环境已安装的命令行程序。该能力已有实现与跨平台发布/测试，不需要额外的二进制启动器。
- [#6](https://github.com/Amo-Zeng/AITerminal/issues/6)（部分完成，保持开放）：英文 Plugin API 入门现含事件、取消信号、资源清理和禁用嵌套工具的模型请求片段，详见 [Plugin Quickstart](PLUGIN_QUICKSTART.md)。已回复贡献者可继续主题二的完整可运行示例；Issue 在完整示例审查前保持开放。
- [#2](https://github.com/Amo-Zeng/AITerminal/issues/2)（开放，待设计）：应用部署式一键安装仍需单独设计。实现前应确定可信软件来源、目标环境（本地/WSL/SSH）、提权边界、卸载/回滚、凭据安全保存和结果反馈；插件中心不是系统软件包管理器，也不应隐式执行来源不明的安装脚本。

### Current issue follow-up (2026-12-02)

The GitHub statuses are synchronized: [#1](https://github.com/Amo-Zeng/AITerminal/issues/1) is closed as completed; [#2](https://github.com/Amo-Zeng/AITerminal/issues/2) remains open for design; the English examples for [#6](https://github.com/Amo-Zeng/AITerminal/issues/6) are still pending submission and maintainer review.

- [#1](https://github.com/Amo-Zeng/AITerminal/issues/1) (completed): Current releases target Windows, Linux and macOS. The local terminal uses the platform shell (WSL Ubuntu on Windows) and can run command-line programs installed in that environment. This is covered by the implementation and cross-platform release/tests; no separate binary launcher is needed.
- [#6](https://github.com/Amo-Zeng/AITerminal/issues/6) (partially addressed, remains open): The English Plugin API quickstart now includes snippets for events, cancellation, resource cleanup and model requests without nested tools; see [Plugin Quickstart](PLUGIN_QUICKSTART.md). The contributor has been invited to continue with a complete runnable example for topic 2. Keep the issue open until that example is reviewed.
- [#2](https://github.com/Amo-Zeng/AITerminal/issues/2) (open, design needed): One-click application deployment needs separate design. Define trusted catalog sources, target environments (local/WSL/SSH), privilege boundaries, uninstall/rollback, secure credential storage and result reporting before implementation. The Plugin Center is not an OS package manager and must not silently run untrusted install scripts.
