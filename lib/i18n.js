'use strict';

// UI-only dictionary. Terminal output, AI answers, code and editable values are
// deliberately left untouched: localization must not rewrite user data.
const ZH_TO_EN = Object.freeze({
    'AITerminal - AI驱动的智能终端': 'AITerminal - AI-powered terminal',
    '你的智能运维工作台': 'Your intelligent operations workspace',
    '保存当前会话布局': 'Save the current workspace layout', '保存工作区': 'Save workspace',
    '极简模式 (Ctrl/Cmd+Shift+M)': 'Minimal mode (Ctrl/Cmd+Shift+M)', '极简模式': 'Minimal mode',
    '插件中心 (Ctrl/Cmd+Shift+P)': 'Plugin Center (Ctrl/Cmd+Shift+P)', '插件中心': 'Plugin Center',
    '切换明暗主题': 'Toggle light/dark theme', '连接、AI、通知与外观设置': 'Connection, AI, notifications and appearance settings',
    '打开设置': 'Open settings', '会话与工作区': 'Sessions and workspaces', '工作空间': 'Workspace',
    '新建本地终端': 'New local terminal', '查找会话…': 'Find sessions…', '查找会话': 'Find sessions',
    '会话': 'Sessions', '连接': 'Connections', '管理连接': 'Manage connections',
    '已保存的工作区': 'Saved workspaces', '导入布局': 'Import layout', '导出布局': 'Export layout',
    '收起 / 展开侧栏': 'Collapse / expand sidebar', '切换侧栏': 'Toggle sidebar', '终端': 'Terminal',
    '左右分屏': 'Split left/right', '上下分屏': 'Split top/bottom', '放大 / 还原当前窗格': 'Zoom / restore pane',
    '放大或还原当前窗格': 'Zoom or restore pane', '新建标签页': 'New tab', '关闭标签页': 'Close tab',
    '拖拽文件到此处上传': 'Drop files here to upload', '释放文件以上传到远程目录': 'Drop files to upload to the remote directory',
    '调整 AI 侧栏宽度': 'Resize AI sidebar', 'AI 会话面板': 'AI conversation panel', '固定的插件面板': 'Pinned plugin panel',
    'AI 助手': 'AI assistant', '发送至': 'Send to', '接管方式': 'Control mode',
    '当前终端 · 跟随屏幕': 'Current terminal · follow screen', '高级 · 主机与插件': 'Advanced · host and plugins',
    '当前终端读取此窗格并向它输入；高级模式可使用直连主机与插件服务，不保证跟随嵌套 SSH。': 'The current terminal reads and types into this pane. Advanced mode can use the direct host and plugin services; it does not follow nested SSH sessions.',
    '任务绑定提交时的窗格': 'Tasks are bound to the pane active when submitted',
    '描述你想完成的任务，或输入 / 选择命令…': 'Describe a task, or type / to choose a command…', 'AI 消息或特殊命令': 'AI message or special command',
    '发送': 'Send', '将输入框内容作为程序运行，结束或异常停止时发送 Webhook；请在 Shell 提示符下使用': 'Run the input as a program and send a Webhook when it exits or stops unexpectedly. Use at a shell prompt.',
    '运行并通知': 'Run and notify', 'AI 接管': 'AI takeover', '🛑 停止接管': '🛑 Stop takeover',
    '🗜️ 压缩上下文': '🗜️ Compress context', '🔁 重试': '🔁 Retry', '打开AI接管简洁流程面板': 'Open the AI takeover activity panel',
    '任务记录': 'Task history', '🔗 连接SSH': '🔗 Connect SSH', 'AI 回复': 'AI reply', '本地终端': 'Local terminal',
    '工作区': 'Workspace', '导入': 'Import', '导出': 'Export', '左右': 'Left/right', '上下': 'Top/bottom',
    '终端 1': 'Terminal 1', '1 会话 · 1 窗格': '1 session · 1 pane', '会话 ·': 'sessions ·', '窗格': 'pane',
    'AI接管简洁流程': 'AI takeover activity', '搜索历史关键字': 'Search history', '搜索': 'Search', '索引': 'Index',
    '清空': 'Clear', '关闭': 'Close', '插件列表': 'Plugin list', '关闭插件中心': 'Close Plugin Center',
    '搜索名称、用途、标签': 'Search names, purposes or tags', '搜索插件': 'Search plugins', '筛选插件': 'Filter plugins',
    '全部插件': 'All plugins', '已安装': 'Installed', '本标签已启用': 'Enabled for this tab', '已启用': 'Enabled',
    '可安装': 'Available to install', '从文件导入': 'Import from file', '加载开发目录': 'Load development directory',
    'HTTPS 插件包 URL (.json)': 'HTTPS plugin package URL (.json)', '插件清单 URL': 'Plugin manifest URL',
    'SHA-256（可选）': 'SHA-256 (optional)', '期望的 SHA-256': 'Expected SHA-256',
    '预览导入 / 更新': 'Preview import / update', '插件源': 'Plugin sources',
    'HTTPS 索引地址，每行一个': 'HTTPS index URLs, one per line', '保存插件源': 'Save plugin sources', '刷新在线目录': 'Refresh online catalog',
    '简体中文': '简体中文', 'English': 'English', '界面语言': 'Interface language',
    '新建连接': 'New connection', '新建窗口': 'New window', '新增标签': 'New tab', '断开连接': 'Disconnect connection',
    '清屏': 'Clear terminal', '重置终端': 'Reset terminal', '退出': 'Quit', 'AI配置': 'AI settings',
    '清除对话历史': 'Clear conversation history', '文件': 'Files', '上传文件': 'Upload files', '下载文件': 'Download file',
    '保存会话': 'Save session', '加载会话': 'Load session', '工具': 'Tools', '系统监控': 'System monitor',
    '端口扫描': 'Port scanner', '开发者工具': 'Developer tools', '帮助': 'Help', '使用指南': 'User guide',
    'AI命令帮助': 'AI command help', '关于AITerminal': 'About AITerminal', '剪切': 'Cut', '撤销': 'Undo',
    '重做': 'Redo', '全选': 'Select All', '隐藏AITerminal': 'Hide AITerminal', '隐藏其他': 'Hide Others',
    '显示全部': 'Show All', '提示': 'Notice', '请先建立SSH连接': 'Connect to SSH first', '选择要上传的文件': 'Choose files to upload',

    // Connection and configuration dialog
    'SSH连接配置': 'SSH connection settings', 'SSH 连接配置': 'SSH connection settings', '连接配置': 'Connection settings',
    '连接名称': 'Connection name', '主机地址': 'Host', '主机': 'Host', '端口': 'Port', '用户名': 'Username',
    '密码': 'Password', '记住密码': 'Remember password', '认证方式': 'Authentication method', '密码认证': 'Password authentication',
    '私钥认证': 'Private key authentication', '私钥文件': 'Private key file', '选择文件': 'Choose file', '口令': 'Passphrase',
    '配置方案': 'Configuration profile', '选择配置方案...': 'Select a configuration profile...', '保存方案': 'Save profile',
    '删除方案': 'Delete profile', '连接(保存)': 'Connect (save)', '取消': 'Cancel', '保存': 'Save',
    '🤖 AI助手配置': '🤖 AI assistant settings', 'AI助手配置': 'AI assistant settings', '启用AI助手功能': 'Enable AI assistant',
    'AI回答显示方式:': 'AI response display:', '分屏显示 (推荐)': 'Show in split pane (recommended)', '终端显示': 'Show in terminal',
    'API密钥:': 'API key:', '输入所选服务的 API Key': 'Enter the API key for the selected provider',
    '请使用与 API 地址对应的服务商密钥。': 'Use the API key issued by the provider for this API URL.',
    'API 格式:': 'API format:', '自动（根据完整 URL 识别，默认 Chat Completions）': 'Auto (detect from full URL; defaults to Chat Completions)',
    'API 地址:': 'API URL:', '支持基础地址、/v1 前缀或完整接口 URL。Messages 可填写 https://api.anthropic.com；请同时填写该服务的模型名称和 API Key。': 'Accepts a base URL, /v1 prefix or full endpoint URL. For Messages, use https://api.anthropic.com and enter the provider model name and API key.',
    'AI模型:': 'AI model:', '自定义...': 'Custom...', '自定义': 'Custom', '最大Token数:': 'Maximum tokens:',
    '温度值 (0-2):': 'Temperature (0–2):', '我的要求:': 'Custom instructions:',
    '输入对AI回复的特殊要求，例如：回答简短一点、使用中文回复、专业术语解释等': 'Add instructions for AI responses, e.g. be concise, reply in English, or explain technical terms',
    '这些要求将会附加到每个AI请求中，帮助AI更好地理解您的需求': 'These instructions are appended to each AI request to help the AI understand your needs.',
    '显示完整对话': 'Show full conversation', '勾选后将在AI回复中显示完整的对话历史': 'Show the full conversation history in AI responses.',
    '🔍 测试AI连接': '🔍 Test AI connection', '测试AI连接': 'Test AI connection', '🖥️ 终端配置': '🖥️ Terminal settings',
    '终端配置': 'Terminal settings', '字体大小:': 'Font size:', '字体族:': 'Font family:', '终端主题:': 'Terminal theme:',
    '光标样式:': 'Cursor style:', '方块': 'Block', '下划线': 'Underline', '竖线': 'Bar', '滚动行数:': 'Scrollback lines:',
    '光标闪烁': 'Cursor blink', '⚡ 常用命令配置': '⚡ Common command settings', '常用命令:': 'Common commands:',
    '每行输入一个常用SSH命令，例如：': 'Enter one common SSH command per line, for example:',
    '在命令输入框中输入 / 可快速调用这些命令': 'Type / in the command box to quickly use these commands',
    '🔔 Webhook 通知': '🔔 Webhook notifications', '启用 Webhook': 'Enable Webhook', 'HTTPS URL:': 'HTTPS URL:', '清除': 'Clear',
    '通知事件:': 'Notification events:', '任务开始': 'Task started', '高危确认': 'High-risk confirmation', '任务完成': 'Task completed',
    '任务错误': 'Task error', 'SSH 断开': 'SSH disconnected', '程序停止（正常结束、异常退出、被停止）': 'Program stopped (normal exit, unexpected exit or stopped)',
    '终端输出匹配': 'Terminal output match', '匹配关键词（每行一条）:': 'Match keywords (one per line):',
    '最多 20 条，每条最多 200 字符，按字面文本匹配。支持彩色输出和分批到达的文本；规则分别作用于每个标签的本地、SSH 和 AI/插件程序输出。': 'Up to 20 keywords, 200 characters each; matched literally. Colored and streamed output is supported. Rules apply per tab to local, SSH, and AI/plugin program output.',
    '匹配时忽略大小写': 'Ignore case when matching', '同一输出来源、同一关键词的通知间隔（秒）:': 'Notification cooldown for the same keyword and output source (seconds):',
    '通知中附带匹配附近的输出片段': 'Include nearby output in notifications',
    'AI/插件启动的程序自动监听退出。手动运行时，在底部输入命令（如 codex），点击“运行并通知”；请在 Shell 提示符下使用。SSH 断线会通知退出状态未知。': 'Programs started by AI/plugins are monitored automatically. To run one manually, enter a command (e.g. codex) below and click “Run and notify” at a shell prompt. SSH disconnects report the exit status as unknown.',
    '通知中包含命令文本': 'Include the command in notifications', '超时 (毫秒):': 'Timeout (ms):', '测试': 'Test',

    // Common workspace/plugin controls and feedback
    '新建终端': 'New terminal', '连接 SSH': 'Connect SSH', '断开连接': 'Disconnect', '连接中': 'Connecting', '已连接': 'Connected',
    '未连接': 'Disconnected', '本地': 'Local', '远程': 'Remote', '正在连接': 'Connecting', '连接失败': 'Connection failed',
    '连接成功': 'Connected successfully', '复制': 'Copy', '粘贴': 'Paste', '执行': 'Run', '运行': 'Run', '停止': 'Stop',
    '重试': 'Retry', '编辑': 'Edit', '删除': 'Delete', '确认': 'Confirm', '确定': 'OK', '返回': 'Back',
    '加载中...': 'Loading...', '加载中': 'Loading', '请稍候': 'Please wait', '发生错误': 'An error occurred', '操作失败': 'Operation failed',
    '操作成功': 'Operation completed', '保存成功': 'Saved successfully', '保存失败': 'Failed to save',
    '配置已保存': 'Settings saved', '配置保存失败': 'Failed to save settings', '配置无效': 'Invalid configuration',
    '没有匹配的插件。可调整搜索，或从文件 / HTTPS URL 导入。': 'No matching plugins. Adjust your search or import from a file / HTTPS URL.',
    '选择插件查看指引、权限和完整命令。': 'Select a plugin to view its guide, permissions and full commands.',
    '插件配置': 'Plugin settings', '依赖：': 'Dependencies: ', '能力：': 'Capabilities: ', '许可证：': 'License: ', '来源：': 'Source: ',
    '运行状态：': 'Runtime status: ', '运行中': 'Running', '按需启动': 'On demand', '已停用': 'Disabled', '已停止': 'Stopped',
    '错误': 'Error', '未安装': 'Not installed', 'MCP 服务': 'MCP service', '代码插件': 'Code plugin', '内置': 'Built-in',
    '保存本标签配置': 'Save tab settings', '保存当前连接配置': 'Save connection settings', '保存为用户默认': 'Save as user default',
    '固定到工作区': 'Pin to workspace', '任务与输出': 'Tasks and output', '取消任务': 'Cancel task', '运行工具': 'Run tool',
    '没有可显示的 AI 回复': 'No AI response to display', '收起回复': 'Hide reply', '本地终端启动失败: ': 'Failed to start local terminal: ',
    '极简模式已切换，但无法保存偏好': 'Minimal mode changed, but the preference could not be saved',
    '系统菜单切换失败，请重试': 'Failed to switch from the system menu. Please try again.',
    '此窗格等待 SSH 连接；点击“连接 SSH”选择目标。': 'This pane is waiting for an SSH connection. Click “Connect SSH” to choose a target.',
    '正在测试...': 'Testing...', '🔄 测试中...': '🔄 Testing...', '🔍 测试AI连接': '🔍 Test AI connection',
    '💬 输入并继续': '💬 Enter and continue', '加载更多': 'Load more', '确定要清空吗？': 'Are you sure you want to clear this?',
    '打开文件': 'Open file', '上传文件': 'Upload file', '选择文件': 'Choose file', '会话已关闭': 'Session closed',
    '插件中心': 'Plugin Center', '关闭': 'Close'
});

const EN_TO_ZH = (() => {
    const candidates = new Map();
    for (const [zh, en] of Object.entries(ZH_TO_EN)) {
        if (!candidates.has(en)) candidates.set(en, zh);
    }
    return Object.freeze(Object.fromEntries(candidates));
})();

const MATCHERS = {
    'zh-CN': Object.entries(EN_TO_ZH).sort(([a], [b]) => b.length - a.length),
    'en-US': Object.entries(ZH_TO_EN).sort(([a], [b]) => b.length - a.length)
};

function normalizeLanguage(value) {
    return value === 'en' || value === 'en-US' || value === 'en-GB' ? 'en-US' : 'zh-CN';
}

function translateText(value, language = 'zh-CN') {
    let text = String(value ?? '');
    for (const [source, target] of MATCHERS[normalizeLanguage(language)]) {
        if (text.includes(source)) text = text.split(source).join(target);
    }
    return text;
}

const ATTRIBUTES = ['title', 'placeholder', 'aria-label', 'aria-description'];
const PROTECTED_TEXT = 'input, textarea, script, style, code, pre, [contenteditable="true"], [data-no-translate], [data-no-translate-text], .terminal-container, .xterm, .ai-result-content, .ai-response-content';
const PROTECTED_ATTRIBUTES = '[data-no-translate], .terminal-container, .xterm, .ai-result-content, .ai-response-content';

function isProtectedText(node) {
    const element = node?.nodeType === 1 ? node : node?.parentElement;
    return !!element?.closest?.(PROTECTED_TEXT);
}

function isProtectedAttribute(element) {
    return !!element?.closest?.(PROTECTED_ATTRIBUTES);
}

function translateElement(root, language = 'zh-CN') {
    if (!root) return;
    const doc = root.ownerDocument || (root.nodeType === 9 ? root : null);
    if (root.nodeType === 3 && !isProtectedText(root)) {
        const translated = translateText(root.nodeValue, language);
        if (translated !== root.nodeValue) root.nodeValue = translated;
        return;
    }
    if (root.nodeType === 1 && !isProtectedAttribute(root)) {
        for (const attr of ATTRIBUTES) {
            if (root.hasAttribute(attr)) {
                const value = root.getAttribute(attr);
                const translated = translateText(value, language);
                if (translated !== value) root.setAttribute(attr, translated);
            }
        }
    }
    if (!doc?.createTreeWalker) return;
    const showText = doc.defaultView?.NodeFilter?.SHOW_TEXT ?? 4;
    const walker = doc.createTreeWalker(root, showText);
    let node;
    while ((node = walker.nextNode())) {
        if (isProtectedText(node)) continue;
        const translated = translateText(node.nodeValue, language);
        if (translated !== node.nodeValue) node.nodeValue = translated;
    }
    if (root.querySelectorAll) {
        for (const element of root.querySelectorAll('[title], [placeholder], [aria-label], [aria-description]')) {
            if (isProtectedAttribute(element)) continue;
            for (const attr of ATTRIBUTES) {
                if (!element.hasAttribute(attr)) continue;
                const value = element.getAttribute(attr);
                const translated = translateText(value, language);
                if (translated !== value) element.setAttribute(attr, translated);
            }
        }
    }
}

function createI18n({ storage, document: doc, MutationObserver: Observer } = {}) {
    let language = 'zh-CN';
    try { language = normalizeLanguage(storage?.getItem('uiLanguage')); } catch {}

    const apply = () => {
        if (!doc) return;
        doc.documentElement.lang = language;
        translateElement(doc, language);
        const selector = doc.getElementById('languageSelect');
        if (selector) selector.value = language;
        try { window.electronAPI?.setUiLanguage?.(language)?.catch?.(() => {}); } catch {}
    };
    const setLanguage = value => {
        language = normalizeLanguage(value);
        try { storage?.setItem('uiLanguage', language); } catch {}
        apply();
        if (doc) doc.dispatchEvent(new doc.defaultView.CustomEvent('aiterminal:languagechange', { detail: { language } }));
        return language;
    };
    const observer = doc && Observer ? new Observer(records => {
        for (const record of records) {
            if (record.type === 'childList') for (const node of record.addedNodes) translateElement(node, language);
            else if (record.type === 'characterData') translateElement(record.target, language);
            else if (record.type === 'attributes') translateElement(record.target, language);
        }
    }) : null;
    if (doc) {
        apply();
        observer?.observe(doc.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRIBUTES });
        doc.addEventListener('change', event => {
            if (event.target?.id === 'languageSelect') setLanguage(event.target.value);
        });
    }
    return Object.freeze({ getLanguage: () => language, setLanguage, translate: text => translateText(text, language), apply });
}

const api = Object.freeze({ normalizeLanguage, translateText, translateElement, createI18n, dictionary: ZH_TO_EN });
if (typeof module !== 'undefined' && module.exports) module.exports = api;
if (typeof window !== 'undefined') {
    window.AITerminalI18n = api;
    let storage;
    try { storage = window.localStorage; } catch {}
    window.aiterminalI18n = api.createI18n({ storage, document, MutationObserver: window.MutationObserver });
}
