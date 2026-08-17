# dsh-workspace-dock

DeepSeek Harness Web 插件：在侧边栏左侧渲染工作区（workspace）Dock 栏。

## 功能

- 每个 workspace 一个图标；点击图标过滤主侧边栏为对应工作区的会话
- 再次点击已选中的图标打开工作区菜单（新建会话 / 打开文件夹 / 归档等）
- 运行中 / 待关注会话徽章；可收起为窄栏；图标颜色与字形可自定义
- 挂载在官方 `sidebar.rail` 槽位（ui-layout 内置 list 槽），不修改任何内置文件

## 安装

```bash
dsh plugin --profile web add dsh-workspace-dock
# 或使用 GitHub Release tarball：
# dsh plugin --profile web add https://github.com/qschen86/dsh-workspace-dock/releases/download/v0.1.0/dsh-workspace-dock-0.1.0.tgz
dsh --profile web --dump-config   # 验证条目
# 重启 dsh web（host 半生效），刷新页面（client 半生效）
```

## 卸载

```bash
dsh plugin --profile web remove dsh-workspace-dock
```

## 兼容性

验证于 **dsh 0.1.0-rc.6**；纯槽位 + 服务注入实现，无任何内置文件改动。

## 许可

MIT
