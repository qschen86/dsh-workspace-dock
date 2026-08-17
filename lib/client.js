window.__ModuleLoader__.load({
  id: "dsh-workspace-dock",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });

    var react = require("react");
    var react_jsx_runtime = require("react/jsx-runtime");
    var _deepseek_ai_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");

    // ── styles ────────────────────────────────────────────────────────────────
    var css = ".wd_rail{box-sizing:border-box;height:100%;width:100%;background:var(--dsw-specific-sidebar-fill);flex-direction:column;align-items:center;gap:6px;padding:10px 0 12px;display:flex;overflow-x:hidden}.wd_rail.wd_expanded{align-items:stretch;padding:10px 8px 12px}.wd_logo{cursor:pointer;position:relative;box-sizing:border-box;width:36px;height:36px;color:var(--dsw-alias-label-primary);background:0 0;border:none;border-radius:10px;flex:none;justify-content:center;align-items:center;padding:0;display:flex;margin-bottom:4px}.wd_rail.wd_expanded .wd_logo{width:100%;height:40px;padding:0;justify-content:flex-start}.wd_logo:hover{background:var(--dsw-alias-interactive-bg-hover)}.wd_logo .wd_fish{width:22px;height:22px;display:block}.wd_logo .wd_wordmark{display:block;flex:none}.wd_icon{cursor:pointer;box-sizing:border-box;width:36px;height:36px;color:var(--dsw-alias-label-secondary);background:0 0;border:none;border-radius:10px;flex:none;justify-content:center;align-items:center;padding:0;display:flex;position:relative}.wd_rail.wd_expanded .wd_icon{width:100%;justify-content:flex-start;gap:8px;padding:0 8px}.wd_icon:hover{background:var(--dsw-alias-interactive-bg-hover)}.wd_icon.wd_active{background:var(--dsw-alias-button-ghost-active-fill);color:var(--dsw-alias-label-primary)}.wd_icon.wd_active:hover{background:color-mix(in srgb,var(--dsw-alias-button-ghost-active-fill) 55%,var(--dsw-alias-interactive-bg-hover))}.wd_icon.wd_active:before{content:\"\";width:3px;height:16px;border-radius:2px;background:var(--dsw-alias-state-business-primary);position:absolute;left:-8px}.wd_icon.wd_active .wd_tile{box-shadow:0 0 0 2px var(--dsw-alias-state-business-primary)}.wd_icon.wd_active .wd_name{color:var(--dsw-alias-label-primary)}.wd_rail.wd_expanded .wd_icon.wd_active:before{left:-8px}.wd_tile{box-sizing:border-box;width:24px;height:24px;border-radius:7px;color:#fff;justify-content:center;align-items:center;display:flex;font-size:13px;font-weight:600;line-height:1;flex:none}.wd_iconBadgeWrap{position:relative;display:inline-flex;flex:none}.wd_badge{position:absolute;box-sizing:border-box;min-width:16px;height:16px;border-radius:999px;padding:0 4px;font-size:10px;font-weight:600;line-height:16px;text-align:center;pointer-events:none;z-index:2}.wd_badgeRunning{top:-5px;right:-5px;background:var(--dsw-alias-state-business-primary);color:#fff}.wd_badgeAttention{bottom:-5px;right:-5px;background:var(--dsw-alias-state-error-primary);color:#fff;display:inline-flex;align-items:center;gap:2px;padding:0 4px 0 3px}.wd_badgeDot{width:5px;height:5px;border-radius:50%;background:#fff;flex:none}.wd_name{text-overflow:ellipsis;white-space:nowrap;min-width:0;overflow:hidden;font-size:13px;line-height:20px;display:none}.wd_rail.wd_expanded .wd_name{display:block}.wd_iconBtn{cursor:pointer;box-sizing:border-box;width:36px;height:36px;color:var(--dsw-alias-label-secondary);background:0 0;border:none;border-radius:10px;flex:none;justify-content:center;align-items:center;padding:0;display:flex}.wd_rail.wd_expanded .wd_iconBtn{width:100%;justify-content:flex-start;gap:8px;padding:0 8px}.wd_iconBtn:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-hover)}.wd_iconBtn svg{width:18px;height:18px;display:block}.wd_btnLabel{font-size:13px;line-height:20px;white-space:nowrap;display:none}.wd_rail.wd_expanded .wd_btnLabel{display:block}.wd_spacer{flex:1;min-height:8px;width:100%}.wd_footer{box-sizing:border-box;flex:none;width:100%;flex-direction:column;align-items:center;gap:6px;padding-top:6px;display:flex}.wd_rail.wd_expanded .wd_footer{align-items:stretch}.wd_hint{box-sizing:border-box;width:36px;color:var(--dsw-alias-label-tertiary);text-align:center;font-size:11px;line-height:15px;padding:4px 0 0;flex:none}.wd_logo.wd_active{background:var(--dsw-alias-button-ghost-active-fill);color:var(--dsw-alias-label-primary)}.wd_logo.wd_active:hover{background:color-mix(in srgb,var(--dsw-alias-button-ghost-active-fill) 55%,var(--dsw-alias-interactive-bg-hover))}.wd_logo.wd_active:before{content:\"\";width:3px;height:16px;border-radius:2px;background:var(--dsw-alias-state-business-primary);position:absolute;left:-8px}.wd_expandBtn{margin-top:2px}.wd_menuOpenRow{display:flex;align-items:center;gap:10px;width:100%;min-width:0}.wd_menuPath{flex:1;min-width:0;white-space:normal;word-break:break-all;line-height:1.45;color:var(--dsw-alias-state-business-primary)}button:hover .wd_menuPath{text-decoration:underline;text-underline-offset:2px}.wd_menuCopy{flex:none;display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:7px;color:var(--dsw-alias-label-tertiary);cursor:pointer}.wd_menuCopy:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-hover)}.wd_menuCopy svg{width:14px;height:14px;display:block}.wd_archiveSection{box-sizing:border-box;flex-direction:column;width:100%;display:flex;gap:10px}.wd_archiveNote{font-size:13px;line-height:20px;color:var(--dsw-alias-label-secondary)}.wd_archiveEmpty{font-size:13px;line-height:20px;color:var(--dsw-alias-label-tertiary)}.wd_archiveRow{box-sizing:border-box;width:100%;flex-direction:row;align-items:center;justify-content:space-between;gap:12px;display:flex;padding:10px 12px;border:1px solid var(--dsw-alias-border-l2);border-radius:10px;background:var(--dsw-alias-bg-l1)}.wd_archiveInfo{flex:1;min-width:0;flex-direction:column;gap:2px;display:flex}.wd_archiveTitle{font-size:14px;font-weight:600;line-height:20px;color:var(--dsw-alias-label-primary)}.wd_archivePath{font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary);word-break:break-all}.wd_archiveWhen{font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary)}.wd_home{box-sizing:border-box;height:100%;width:100%;flex-direction:column;align-items:center;justify-content:center;gap:10px;display:flex;padding:32px;text-align:center;overflow:auto}.wd_home .wd_fish{width:44px;height:44px;display:block}.wd_homeTitle{font-size:20px;font-weight:600;line-height:1.4;color:var(--dsw-alias-label-primary)}.wd_homeNote{font-size:13px;line-height:1.7;color:var(--dsw-alias-label-secondary);max-width:440px}.wd_iconRow{position:relative;box-sizing:border-box;width:100%;flex:none;align-items:center;justify-content:center;display:flex}.wd_rail.wd_expanded .wd_iconRow{justify-content:flex-start}.wd_rail.wd_expanded .wd_icon{flex:1 1 auto;min-width:0;width:auto}.wd_iconMenuBtn{cursor:pointer;box-sizing:border-box;width:20px;height:20px;flex:none;color:var(--dsw-alias-label-secondary);background:0 0;border:none;border-radius:6px;justify-content:center;align-items:center;padding:0;display:flex;opacity:0;transition:opacity .12s var(--ds-ease-in-out)}.wd_iconRow:hover .wd_iconMenuBtn,.wd_iconMenuBtn:focus-visible{opacity:1}.wd_iconMenuBtn:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-hover)}.wd_iconMenuBtn svg{width:14px;height:14px;display:block}.wd_iconBody{align-items:flex-start;gap:8px;display:flex}.wd_iconFieldLabel{font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary);margin-top:4px}.wd_iconColors{flex-wrap:wrap;gap:8px;margin-top:8px;display:flex}.wd_swatch{cursor:pointer;box-sizing:border-box;width:24px;height:24px;border-radius:50%;flex:none;padding:0;border:2px solid transparent;display:inline-flex}.wd_swatch:hover{border-color:var(--dsw-alias-label-tertiary)}.wd_swatch.wd_selected{border-color:var(--dsw-alias-label-primary);box-shadow:0 0 0 1px var(--dsw-specific-sidebar-fill) inset}.wd_iconFields{flex:1 1 auto;min-width:0}.wd_iconGlyphInput{box-sizing:border-box;border:1px solid var(--dsw-alias-border-l2);width:100%;height:36px;color:var(--dsw-alias-label-primary);background:0 0;border-radius:10px;outline:none;margin-top:4px;padding:5px 10px;font-size:13px;font-weight:400;line-height:22px}.wd_iconGlyphInput:focus{border-color:var(--dsw-alias-state-business-primary)}.wd_iconPreview{flex:none}.wd_iconPreview .wd_tile{width:36px;height:36px;border-radius:10px;font-size:20px}.wd_modalHint{font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary);margin-top:6px}.wd_modalError{font-size:12px;line-height:18px;color:var(--dsw-alias-state-error-primary);margin-top:8px}.wd_home{box-sizing:border-box;height:100%;width:100%;background:var(--dsw-alias-bg-base);overflow-x:hidden;overflow-y:auto;text-align:left;padding:0}.wd_homeInner{box-sizing:border-box;max-width:1080px;margin:0 auto;flex-direction:column;gap:16px;padding:26px 30px 56px;display:flex}.wd_homeHead{flex:none;justify-content:space-between;align-items:flex-end;gap:12px;display:flex}.wd_homeTitle{font-size:22px;font-weight:700;line-height:1.3;color:var(--dsw-alias-label-primary)}.wd_homeSub{font-size:13px;line-height:20px;color:var(--dsw-alias-label-tertiary);margin-top:3px}.wd_quickRow{flex:none;gap:8px;display:flex;flex-wrap:wrap}.wd_quickBtn{cursor:pointer;box-sizing:border-box;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-button-ghost-active-fill);border:1px solid var(--dsw-alias-border-l2);border-radius:12px;align-items:center;gap:8px;padding:8px 14px;display:flex;font-size:13px;line-height:18px;font-family:inherit;transition:background-color .12s var(--ds-ease-in-out)}.wd_quickBtn:hover{background:var(--dsw-alias-interactive-bg-hover)}.wd_quickBtn svg{width:18px;height:18px;display:block}.wd_cardsRow{flex:none;gap:16px;display:flex;align-items:stretch;flex-wrap:wrap}.wd_card{box-sizing:border-box;border:1px solid var(--dsw-alias-border-l2);border-radius:16px;background:var(--dsw-alias-bg-layer-1);flex-direction:column;gap:12px;padding:16px 18px;display:flex;min-width:0}.wd_cardGrow{flex:1 1 0;min-width:320px}.wd_cardHead{flex:none;justify-content:space-between;align-items:center;gap:8px;display:flex}.wd_cardTitle{font-size:15px;font-weight:600;line-height:22px;color:var(--dsw-alias-label-primary)}.wd_iconBtnSm{cursor:pointer;box-sizing:border-box;width:26px;height:26px;color:var(--dsw-alias-label-tertiary);background:0 0;border:none;border-radius:8px;flex:none;justify-content:center;align-items:center;padding:0;display:inline-flex}.wd_iconBtnSm:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-hover)}.wd_iconBtnSm svg{width:15px;height:15px;display:block}.wd_balMain{flex:none;align-items:baseline;gap:10px;display:flex}.wd_balLabel{font-size:13px;line-height:20px;color:var(--dsw-alias-label-tertiary)}.wd_balValue{font-size:30px;font-weight:700;line-height:1.2;color:var(--dsw-alias-label-primary);font-variant-numeric:tabular-nums}.wd_balValue.wd_red{color:var(--dsw-alias-state-error-primary)}.wd_balLow{box-sizing:border-box;font-size:11px;line-height:16px;color:var(--dsw-alias-state-error-primary);border:1px solid var(--dsw-alias-state-error-primary);border-radius:999px;padding:0 8px;flex:none}.wd_balStats{flex:none;gap:8px;display:flex;flex-wrap:wrap}.wd_balStat{box-sizing:border-box;border:1px solid var(--dsw-alias-border-l2);border-radius:12px;background:var(--dsw-alias-bg-base);flex-direction:column;gap:2px;min-width:104px;padding:8px 12px;display:flex}.wd_balStatLabel{font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary)}.wd_balStatValue{font-size:15px;font-weight:600;line-height:22px;color:var(--dsw-alias-label-primary);font-variant-numeric:tabular-nums}.wd_balStatValue.wd_red{color:var(--dsw-alias-state-error-primary)}.wd_balState{font-size:13px;line-height:20px;color:var(--dsw-alias-label-tertiary);padding:6px 0}.wd_calLegend{flex:none;align-items:center;gap:5px;display:flex;font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary);justify-content:flex-end}.wd_calLegend .wd_calCell{display:inline-block;vertical-align:middle}.wd_calMonths{flex:none;display:flex;gap:3px;padding-left:23px;margin-bottom:4px;overflow:visible}.wd_calMonth{width:13px;flex:none;font-size:10px;line-height:14px;color:var(--dsw-alias-label-tertiary);white-space:nowrap;overflow:visible}.wd_calBody{flex:none;display:flex;gap:5px;align-items:flex-start}.wd_calWeekdays{flex:none;flex-direction:column;gap:3px;display:flex;padding-top:1px}.wd_calWeekday{width:18px;height:13px;flex:none;font-size:10px;line-height:13px;text-align:center;color:var(--dsw-alias-label-tertiary)}.wd_calCols{flex:none;gap:3px;display:flex}.wd_calCol{flex:none;flex-direction:column;gap:3px;display:flex}.wd_calCell{box-sizing:border-box;width:13px;height:13px;border-radius:3px;background:var(--dsw-alias-interactive-bg-hover);flex:none}.wd_calFuture{opacity:.35}.wd_cal_l1{background:rgba(65,118,230,.32)}.wd_cal_l2{background:rgba(65,118,230,.55)}.wd_cal_l3{background:rgba(65,118,230,.78)}.wd_cal_l4{background:#4176e6}.wd_wsList{flex:none;flex-direction:column;gap:10px;display:flex}.wd_wsRow{box-sizing:border-box;border:1px solid var(--dsw-alias-border-l2);border-radius:14px;background:var(--dsw-alias-bg-base);flex-direction:column;gap:8px;padding:12px 14px;display:flex}.wd_wsHead{flex:none;align-items:center;gap:10px;display:flex;min-width:0}.wd_wsTile{box-sizing:border-box;width:30px;height:30px;border-radius:9px;color:#fff;justify-content:center;align-items:center;display:flex;font-size:15px;font-weight:600;line-height:1;flex:none}.wd_wsInfo{flex:1;min-width:0;flex-direction:column;gap:1px;display:flex}.wd_wsName{font-size:14px;font-weight:600;line-height:20px;color:var(--dsw-alias-label-primary);text-overflow:ellipsis;white-space:nowrap;overflow:hidden;cursor:pointer}.wd_wsName:hover{color:var(--dsw-alias-state-business-primary)}.wd_wsPath{font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary);text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.wd_wsNew{cursor:pointer;box-sizing:border-box;flex:none;color:var(--dsw-alias-label-secondary);background:0 0;border:1px solid var(--dsw-alias-border-l2);border-radius:9px;align-items:center;gap:5px;padding:4px 10px;display:flex;font-size:12px;line-height:18px;font-family:inherit}.wd_wsNew:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-hover)}.wd_wsNew svg{width:13px;height:13px;display:block}.wd_sessList{flex:none;flex-direction:column;display:flex}.wd_sessRow{cursor:pointer;box-sizing:border-box;width:100%;border-radius:8px;align-items:center;gap:8px;padding:5px 8px;display:flex;min-width:0}.wd_sessRow:hover{background:var(--dsw-alias-interactive-bg-hover)}.wd_sessDot{box-sizing:border-box;width:6px;height:6px;border-radius:50%;background:var(--dsw-alias-state-success-primary);flex:none}.wd_sessTitle{flex:1;min-width:0;font-size:13px;line-height:20px;color:var(--dsw-alias-label-primary);text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.wd_sessTime{flex:none;font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary);font-variant-numeric:tabular-nums}.wd_empty{font-size:13px;line-height:20px;color:var(--dsw-alias-label-tertiary);padding:4px 2px}.wd_schedGrid{flex:none;gap:8px;display:flex;overflow-x:auto;padding-bottom:2px}.wd_schedDay{box-sizing:border-box;border:1px solid var(--dsw-alias-border-l2);border-radius:12px;background:var(--dsw-alias-bg-base);flex:none;flex-direction:column;gap:6px;width:132px;min-height:118px;padding:10px 12px;display:flex}.wd_schedDay.wd_schedToday{border-color:var(--dsw-alias-state-business-primary)}.wd_schedDayLabel{font-size:12px;font-weight:600;line-height:18px;color:var(--dsw-alias-label-primary)}.wd_schedDaySub{font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary)}.wd_schedItem{box-sizing:border-box;border-radius:8px;background:var(--dsw-alias-interactive-bg-hover);font-size:12px;line-height:18px;color:var(--dsw-alias-label-primary);padding:4px 8px;display:flex;gap:6px;align-items:flex-start;min-width:0}.wd_schedItemTime{flex:none;font-size:11px;line-height:18px;color:var(--dsw-alias-state-business-primary);font-variant-numeric:tabular-nums}.wd_schedItemText{min-width:0;flex:1;word-break:break-all}.wd_schedTodo{border:1px dashed var(--dsw-alias-border-l2);background:0 0;color:var(--dsw-alias-label-secondary)}.wd_schedTodo.wd_overdue{border-color:var(--dsw-alias-state-error-primary);color:var(--dsw-alias-state-error-primary)}.wd_schedNone{font-size:13px;line-height:20px;color:var(--dsw-alias-label-tertiary)}.wd_logoRow{box-sizing:border-box;width:100%;flex:none;align-items:center;justify-content:center;gap:2px;margin-bottom:4px;display:flex}.wd_logoRow .wd_logo{margin-bottom:0}.wd_rail.wd_expanded .wd_logoRow{justify-content:flex-start}.wd_rail.wd_expanded .wd_logoRow .wd_logo{flex:1 1 auto;min-width:0;width:auto}.wd_logoRow:hover .wd_iconMenuBtn,.wd_logoRow .wd_iconMenuBtn:focus-visible{opacity:1}.wd_rail.wd_expanded .wd_logoRow{position:relative}.wd_rail.wd_expanded .wd_logoRow .wd_logo{flex:1 1 100%;min-width:0;width:auto;padding:0 22px 0 8px}.wd_rail.wd_expanded .wd_logo .wd_wordmark{width:100%;height:auto}.wd_rail.wd_expanded .wd_logoRow .wd_iconMenuBtn{position:absolute;right:2px;top:50%;transform:translateY(-50%);z-index:2}.wd_rail.wd_expanded .wd_iconRow{position:relative}.wd_rail.wd_expanded .wd_iconRow .wd_icon{flex:1 1 100%;min-width:0;width:auto;padding:0 22px 0 8px}.wd_rail.wd_expanded .wd_iconRow .wd_iconMenuBtn{position:absolute;right:2px;top:50%;transform:translateY(-50%);z-index:2}.wd_home{justify-content:flex-start;align-items:stretch}.wd_statusPill{box-sizing:border-box;flex:none;display:inline-flex;align-items:stretch;height:16px;border-radius:999px;overflow:hidden}.wd_statusSeg{box-sizing:border-box;min-width:20px;padding:0 4px;font-size:10px;font-weight:600;line-height:16px;text-align:center;color:#fff;white-space:nowrap}.wd_statusRunning{background:var(--dsw-alias-state-business-primary)}.wd_statusAttention{background:var(--dsw-alias-state-error-primary)}.wd_statusAttention:not(:first-child){box-shadow:inset 1px 0 0 rgba(255,255,255,.4)}";
    var tagId = "dsh-workspace-dock/Rail.module.css";
    if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
      var tag = document.createElement("style");
      tag.dataset.plugin = "dsh-workspace-dock";
      tag.dataset.pluginCss = tagId;
      tag.textContent = css;
      document.head.appendChild(tag);
    }

    // ── locale ────────────────────────────────────────────────────────────────
    var NS = "workspace-dock";
    var zh = {
      "rail.empty": "暂无\n工作区",
      "rail.clear": "显示全部工作区",
      "rail.search": "搜索对话",
      "rail.add": "新增工作区",
      "rail.expand": "展开侧边栏",
      "rail.collapse": "收起",
      "rail.home": "首页",
      "rail.homeExit": "返回对话",
      "home.title": "首页",
      "home.note": "首页内容将在后续单独定义，不限于当前的对话模式。",
      "home.date": "{y}年{m}月{d}日 {wd}",
      "home.wd.0": "星期日",
      "home.wd.1": "星期一",
      "home.wd.2": "星期二",
      "home.wd.3": "星期三",
      "home.wd.4": "星期四",
      "home.wd.5": "星期五",
      "home.wd.6": "星期六",
      "date.short": "{m}月{d}日",
      "home.quick.new": "新建会话",
      "home.quick.search": "搜索对话",
      "home.quick.add": "新增工作区",
      "home.quick.calendar": "日程待办",
      "home.comp.balance": "余额统计",
      "home.balance.label": "当前余额",
      "home.balance.today": "今日预估",
      "home.balance.todayTokens": "今日 Tokens",
      "home.balance.d30": "近 30 日 Tokens",
      "home.balance.cost30": "近 30 日消费",
      "home.balance.low": "余额不足",
      "home.balance.refresh": "刷新余额",
      "home.balance.loading": "加载中…",
      "home.balance.error": "余额获取失败",
      "home.comp.calendar": "活跃消耗日历",
      "home.cal.none": "近 {days} 天暂无活跃记录",
      "home.cal.legend": "少",
      "home.cal.legendMore": "多",
      "home.cal.sessions": "{n} 个活跃会话",
      "home.cal.tokens": "{tokens} Tokens",
      "home.cal.cost": "消费 {cost}",
      "home.comp.workspaces": "最近活跃工作区",
      "home.ws.empty": "暂无活跃工作区，新建会话后这里会显示工作区动态。",
      "home.ws.recents": "最近会话",
      "home.ws.new": "新会话",
      "home.comp.schedule": "最近 7 天日程",
      "home.sched.today": "今天",
      "home.sched.tomorrow": "明天",
      "home.sched.week": "周{w}",
      "home.sched.allDay": "全天",
      "home.sched.overdue": "逾期",
      "home.sched.none": "未来 7 天暂无日程安排",
      "home.sched.loading": "日程加载中…",
      "home.sched.error": "日程获取失败",
      "home.time.justNow": "刚刚",
      "home.time.minutes": "{n} 分钟前",
      "home.time.hours": "{n} 小时前",
      "home.time.days": "{n} 天前",
      "home.menu.title": "首页菜单",
      "home.menu.folder": "dsh 安装目录：",
      "home.menu.openFolder": "打开 dsh 安装目录",
      "close": "关闭",
      "cancel": "取消",
      "save": "保存",
      "menu.actions": "工作区操作：{name}",
      "menu.rename": "修改名字",
      "menu.icon": "修改图标",
      "menu.folder": "文件夹：",
      "menu.copyPath": "复制路径",
      "menu.copied": "已复制",
      "menu.archive": "归档",
      "archive.nav": "已归档工作区",
      "archive.note": "已归档的工作区会从侧边栏隐藏，工作区记录仍会保留。点击「恢复」即可重新显示，也可以直接通过「新增文件夹」重新添加。",
      "archive.empty": "没有已归档的工作区",
      "archive.restore": "恢复",
      "rail.archivedEmpty": "已全部\n归档",
      "rename.title": "修改工作区名称",
      "field.workspaceName": "工作区名称",
      "rename.conflict": "已存在同名工作区「{name}」",
      "icon.title": "修改工作区图标",
      "icon.color": "颜色",
      "icon.glyph": "字符",
      "icon.glyphHint": "留空则使用名称首字母，可输入文字或 emoji",
      "icon.reset": "恢复默认"
    };
    var en = {
      "rail.empty": "No\nworkspaces",
      "rail.clear": "Show all workspaces",
      "rail.search": "Search conversations",
      "rail.add": "Add workspace",
      "rail.expand": "Expand sidebar",
      "rail.collapse": "Collapse",
      "rail.home": "Home",
      "rail.homeExit": "Back to conversation",
      "home.title": "Home",
      "home.note": "Home page content will be defined separately later, not limited to the conversation mode.",
      "home.date": "{wd}, {m}/{d}/{y}",
      "home.wd.0": "Sunday",
      "home.wd.1": "Monday",
      "home.wd.2": "Tuesday",
      "home.wd.3": "Wednesday",
      "home.wd.4": "Thursday",
      "home.wd.5": "Friday",
      "home.wd.6": "Saturday",
      "date.short": "{m}/{d}",
      "home.quick.new": "New session",
      "home.quick.search": "Search",
      "home.quick.add": "Add workspace",
      "home.quick.calendar": "Calendar & todos",
      "home.comp.balance": "Balance",
      "home.balance.label": "Balance",
      "home.balance.today": "Today est.",
      "home.balance.todayTokens": "Today tokens",
      "home.balance.d30": "Tokens · 30d",
      "home.balance.cost30": "Cost · 30d",
      "home.balance.low": "Low balance",
      "home.balance.refresh": "Refresh",
      "home.balance.loading": "Loading…",
      "home.balance.error": "Unavailable",
      "home.comp.calendar": "Activity & consumption",
      "home.cal.none": "No activity in the last {days} days",
      "home.cal.legend": "Less",
      "home.cal.legendMore": "More",
      "home.cal.sessions": "{n} active sessions",
      "home.cal.tokens": "{tokens} tokens",
      "home.cal.cost": "cost {cost}",
      "home.comp.workspaces": "Recent workspaces",
      "home.ws.empty": "No active workspaces yet.",
      "home.ws.recents": "Recent sessions",
      "home.ws.new": "New session",
      "home.comp.schedule": "Schedule · next 7 days",
      "home.sched.today": "Today",
      "home.sched.tomorrow": "Tomorrow",
      "home.sched.week": "{w}",
      "home.sched.allDay": "All day",
      "home.sched.overdue": "Overdue",
      "home.sched.none": "Nothing scheduled in the next 7 days",
      "home.sched.loading": "Loading schedule…",
      "home.sched.error": "Schedule unavailable",
      "home.time.justNow": "just now",
      "home.time.minutes": "{n}m ago",
      "home.time.hours": "{n}h ago",
      "home.time.days": "{n}d ago",
      "home.menu.title": "Home menu",
      "home.menu.folder": "dsh install folder: ",
      "home.menu.openFolder": "Open dsh install folder",
      "close": "Close",
      "cancel": "Cancel",
      "save": "Save",
      "menu.actions": "Workspace actions: {name}",
      "menu.rename": "Rename",
      "menu.icon": "Change icon",
      "menu.folder": "Folder: ",
      "menu.copyPath": "Copy path",
      "menu.copied": "Copied",
      "menu.archive": "Archive",
      "archive.nav": "Archived workspaces",
      "archive.note": "Archived workspaces are hidden from the sidebar; their records are kept. Click Restore to show them again, or re-add the same folder via the Add workspace flow.",
      "archive.empty": "No archived workspaces",
      "archive.restore": "Restore",
      "rail.archivedEmpty": "All\narchived",
      "rename.title": "Rename workspace",
      "field.workspaceName": "Workspace name",
      "rename.conflict": "A workspace named \u201c{name}\u201d already exists",
      "icon.title": "Change workspace icon",
      "icon.color": "Color",
      "icon.glyph": "Glyph",
      "icon.glyphHint": "Leave empty to use the first letter of the name; letters or emoji allowed",
      "icon.reset": "Reset to default"
    };

    // ── cross-bundle channels ─────────────────────────────────────────────────
    // Patched ui-workspace / ui-layout listen for these; no cross-plugin import.
    var SELECT_EVENT = "dsh:workspace-dock:select";
    var SEARCH_EVENT = "dsh:workspace-browser:search";
    var ADD_EVENT = "dsh:workspace-browser:add";
    var RAIL_EVENT = "dsh:workspace-dock:rail";
    var HOME_EVENT = "dsh:workspace-dock:home";
    var STORAGE_KEY = "dsh.workspaceDock.selection";
    var EXPAND_STORAGE_KEY = "dsh.workspaceDock.expanded";
    var HOME_STORAGE_KEY = "dsh.workspaceDock.home";
    // Where dsh itself is installed — the folder the home app menu links to.
    // Override without code edits via localStorage "dsh.home.installDir".
    var HOME_INSTALL_DIR = "/Users/kisen/.npm/_npx/6c7f445d1bf61956/";
    var INSTALL_DIR_STORAGE_KEY = "dsh.home.installDir";
    function readInstallDir() {
      try {
        var custom = window.localStorage.getItem(INSTALL_DIR_STORAGE_KEY);
        if (custom) return custom;
      } catch (e) {}
      return HOME_INSTALL_DIR;
    }

    function readStoredSelection() {
      try {
        return window.localStorage.getItem(STORAGE_KEY) || null;
      } catch {
        return null;
      }
    }

    function readStoredExpanded() {
      try {
        return window.localStorage.getItem(EXPAND_STORAGE_KEY) === "1";
      } catch {
        return false;
      }
    }

    function readStoredHome() {
      try {
        return window.localStorage.getItem(HOME_STORAGE_KEY) === "1";
      } catch {
        return false;
      }
    }

    // ── archived workspaces ────────────────────────────────────────────────────
    // Archiving only hides a workspace from the rail (local state); the durable
    // registry entry stays, so restoring re-shows it, and re-adding the same
    // folder through the add flow (host create is path-idempotent) automatically
    // drops the archive mark. Shared between the rail and the settings section.
    var ARCHIVED_STORAGE_KEY = "dsh.workspaceDock.archived";
    var ARCHIVED_EVENT = "dsh:workspace-dock:archived";
    var archivedListeners = [];
    var archivedCache = null;

    function readStoredArchived() {
      try {
        var raw = window.localStorage.getItem(ARCHIVED_STORAGE_KEY);
        var parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
      } catch (e) {
        return [];
      }
    }

    function archivedSnapshot() {
      if (archivedCache === null) archivedCache = readStoredArchived();
      return archivedCache;
    }

    function subscribeArchived(fn) {
      archivedListeners.push(fn);
      return function () {
        archivedListeners = archivedListeners.filter(function (f) { return f !== fn; });
      };
    }

    function writeArchived(next) {
      archivedCache = next;
      try {
        window.localStorage.setItem(ARCHIVED_STORAGE_KEY, JSON.stringify(next));
      } catch (e) {}
      var listeners = archivedListeners;
      for (var i = 0; i < listeners.length; i += 1) {
        try { listeners[i](); } catch (e) {}
      }
      window.dispatchEvent(new CustomEvent(ARCHIVED_EVENT));
    }

    // ── folder icon ───────────────────────────────────────────────────────────
    function FolderIcon() {
      return react_jsx_runtime.jsx("svg", {
        viewBox: "0 0 16 16",
        "aria-hidden": true,
        children: react_jsx_runtime.jsx("path", {
          fill: "currentColor",
          d: "M1.75 3.5h4.29c.4 0 .78.16 1.06.44l.86.86h6.29c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H1.75A.75.75 0 0 1 1 12.55v-8.3c0-.41.34-.75.75-.75Z"
        })
      });
    }

    // ── default icon content: a letter tile with a stable color per workspace ──
    var WD_TILE_COLORS = ["#4176e6", "#0e9f6e", "#d97706", "#db2777", "#7c3aed", "#0891b2", "#65a30d", "#ea580c"];
    function tileColor(seed) {
      var h = 0;
      for (var i = 0; i < seed.length; i += 1) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
      return WD_TILE_COLORS[h % WD_TILE_COLORS.length];
    }
    function workspaceLetter(title) {
      var trimmed = (title || "").trim();
      if (trimmed === "") return "?";
      var ch = Array.from(trimmed)[0];
      return ch.toUpperCase();
    }

    // ── per-workspace icon overrides (color + glyph), persisted browser-side ──
    // Keyed by workspaceId so renames never reset a user-chosen icon; the
    // durable workspace record itself stays untouched (its schema is core-owned).
    var ICON_STORAGE_KEY = "dsh.workspaceDock.icons";
    function readStoredIcons() {
      try {
        var raw = window.localStorage.getItem(ICON_STORAGE_KEY);
        if (!raw) return {};
        var parsed = JSON.parse(raw);
        return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
      } catch (e) {
        return {};
      }
    }
    function writeStoredIcons(icons) {
      try {
        window.localStorage.setItem(ICON_STORAGE_KEY, JSON.stringify(icons));
      } catch (e) {}
    }
    function iconOverrideFor(icons, workspaceId) {
      var o = icons[workspaceId];
      return o && typeof o === "object" ? o : null;
    }
    function tileColorFor(workspace, icons) {
      var o = iconOverrideFor(icons, workspace.workspaceId);
      return (o && o.color) || tileColor(workspace.title || workspace.workspaceId);
    }
    function glyphFor(workspace, icons) {
      var o = iconOverrideFor(icons, workspace.workspaceId);
      if (o && o.glyph) return o.glyph;
      return workspaceLetter(workspace.title);
    }
    function clampGlyph(value) {
      return Array.from((value || "").trim()).slice(0, 2).join("");
    }

    // ── the rail ──────────────────────────────────────────────────────────────
    function WorkspaceDockRail({ workspacesSubscribe, workspacesGetSnapshot, sessionsSubscribe, sessionsGetSnapshot, renderSlot, renameWorkspace, t, openPath }) {
      var snapshot = react.useSyncExternalStore(workspacesSubscribe, workspacesGetSnapshot);
      var items = (snapshot && snapshot.items) || [];
      var phase = snapshot ? snapshot.phase : "pending";
      // The calendar-todo app's data folder is registered as a workspace for
      // its sessions, but it is internal to the app — never show it as a
      // user workspace icon in the rail.
      var [folderTick, setFolderTick] = react.useState(0);
      react.useEffect(function () {
        function onFolder() { setFolderTick(function (v) { return v + 1; }); }
        window.addEventListener("dsh:calendar-todo:folder-changed", onFolder);
        return function () { window.removeEventListener("dsh:calendar-todo:folder-changed", onFolder); };
      }, []);
      var hiddenFolders = null;
      try {
        hiddenFolders = (window.__dshCalendarTodoFolderPaths && window.__dshCalendarTodoFolderPaths.length > 0)
          ? window.__dshCalendarTodoFolderPaths
          : (window.__dshCalendarTodoFolderPath ? [window.__dshCalendarTodoFolderPath] : null);
      } catch (e) {}
      function norm(p) { return String(p || "").replace(/[/\\]+$/, ""); }
      var hiddenNorms = hiddenFolders === null ? null : hiddenFolders.map(norm);
      var archived = react.useSyncExternalStore(subscribeArchived, archivedSnapshot);
      var archivedIds = {};
      for (var ai = 0; ai < archived.length; ai += 1) archivedIds[archived[ai].workspaceId] = true;
      var visibleItems = items.filter(function (w) {
        if (hiddenNorms !== null && hiddenNorms.indexOf(norm(w.path)) !== -1) return false;
        if (archivedIds[w.workspaceId]) return false;
        return true;
      });
      var sessionsSnapshot = react.useSyncExternalStore(sessionsSubscribe, sessionsGetSnapshot);
      var sessions = (sessionsSnapshot && sessionsSnapshot.byId) || {};
      var selectedRef = react.useRef(null);
      var [selected, setSelected] = react.useState(function () {
        // On reload the home level is always active (see apply), so no
        // workspace icon may render selected next to it: ignore any persisted
        // selection in that case.
        var initial = window.__dshWorkspaceDockHomeActive === true
          ? null
          : (window.__dshWorkspaceDockSelection || readStoredSelection() || null);
        selectedRef.current = initial;
        return initial;
      });
      var [expanded, setExpanded] = react.useState(function () {
        return window.__dshWorkspaceDockExpanded === true || readStoredExpanded();
      });
      var [homeActive, setHomeActive] = react.useState(function () {
        return window.__dshWorkspaceDockHomeActive === true || readStoredHome();
      });
      // home app menu (calendar-icon-like interaction): left-click while active,
      // right-click, or the expanded-rail ellipsis open it.
      var [homeMenuAnchor, setHomeMenuAnchor] = react.useState(null);
      var [homeCopied, setHomeCopied] = react.useState(false);

      function publishSelection(id) {
        selectedRef.current = id;
        window.__dshWorkspaceDockSelection = id;
        window.dispatchEvent(new CustomEvent(SELECT_EVENT, { detail: { workspaceId: id } }));
        try {
          window.localStorage.setItem(STORAGE_KEY, id || "");
        } catch {}
      }

      function toggleExpanded() {
        var next = !expanded;
        setExpanded(next);
        window.__dshWorkspaceDockExpanded = next;
        window.dispatchEvent(new CustomEvent(RAIL_EVENT, { detail: { expanded: next } }));
        try {
          window.localStorage.setItem(EXPAND_STORAGE_KEY, next ? "1" : "");
        } catch {}
      }

      // home is a top-level level of the rail, on par with the workspace icons:
      // activating it clears any workspace filter and tells the patched ui-layout
      // to render the home page in the center column.
      function publishHome(active) {
        window.__dshWorkspaceDockHomeActive = active;
        window.dispatchEvent(new CustomEvent(HOME_EVENT, { detail: { active: active } }));
        try {
          window.localStorage.setItem(HOME_STORAGE_KEY, active ? "1" : "");
        } catch {}
      }

      // Home icon interaction mirrors the calendar app icon: a click enters
      // the home level; clicking the already-active icon (or right-clicking,
      // or the expanded-rail ellipsis) opens the home app menu instead of
      // leaving — no sidebar collapse, no exit.
      function toggleHome(event) {
        if (homeActive) {
          if (homeMenuAnchor !== null) {
            setHomeMenuAnchor(null);
          } else {
            openHomeMenuAt(event);
          }
          return;
        }
        exitCalendarMode();
        setHomeActive(true);
        setSelected(null);
        publishSelection(null);
        publishHome(true);
      }

      function openHomeMenuAt(event) {
        event.preventDefault();
        event.stopPropagation();
        var rect = event.currentTarget.getBoundingClientRect();
        setHomeMenuAnchor({ x: rect.left, y: rect.top + rect.height / 2 });
      }
      function openHomeMenuAtPointer(event) {
        event.preventDefault();
        event.stopPropagation();
        setHomeMenuAnchor({ x: event.clientX, y: event.clientY });
      }
      function copyInstallDir() {
        _deepseek_ai_dsh_client_ui_primitives.writeClipboard(readInstallDir()).then(function (ok) {
          if (!ok) return;
          setHomeCopied(true);
          window.setTimeout(function () { setHomeCopied(false); }, 1200);
        });
      }
      function handleHomeMenuSelect(id) {
        setHomeMenuAnchor(null);
        if (id === "open") {
          openPath(readInstallDir()).catch(function (reason) {
            console.warn("open dsh install folder failed:", reason);
          });
        }
      }

      // calendar-todo app level (dsh-calendar-todo): entering it leaves the
      // home level and clears any workspace selection, so only the calendar
      // app stays active and the center column switches to the calendar layout.
      react.useEffect(function () {
        function onMode(e) {
          if (e.detail && e.detail.active === true) {
            setHomeActive(false);
            publishHome(false);
            setSelected(null);
            publishSelection(null);
          }
        }
        window.addEventListener("dsh:calendar-todo:mode", onMode);
        return function () { window.removeEventListener("dsh:calendar-todo:mode", onMode); };
      }, []);

      // keep the rail's own highlight in sync with external publishers (the home
      // page leaves the home level when opening a session / picking a workspace).
      react.useEffect(function () {
        function onHome(e) {
          setHomeActive(e.detail && e.detail.active === true);
        }
        function onSelect(e) {
          var id = e.detail && e.detail.workspaceId !== undefined ? e.detail.workspaceId : null;
          setSelected(id);
        }
        window.addEventListener(HOME_EVENT, onHome);
        window.addEventListener(SELECT_EVENT, onSelect);
        return function () {
          window.removeEventListener(HOME_EVENT, onHome);
          window.removeEventListener(SELECT_EVENT, onSelect);
        };
      }, []);

      function exitCalendarMode() {
        window.__dshCalendarTodoActive = false;
        window.dispatchEvent(new CustomEvent("dsh:calendar-todo:mode", { detail: { active: false } }));
      }

      // Mirror the rail selection as the session ids of the selected workspace
      // (null for show-all / no selection). dsh-client-runtime reads this to
      // arm completion red-dots: a session completing outside the selected
      // workspace counts as unvisited even when the center still renders it.
      function syncDockSessionIds(id) {
        var ids = null;
        if (id !== null && id !== "") {
          for (var i = 0; i < items.length; i += 1) {
            if (items[i].workspaceId === id) {
              ids = items[i].sessionIds || [];
              break;
            }
          }
        }
        window.__dshWorkspaceDockSessionIds = ids;
      }
      react.useEffect(function () {
        syncDockSessionIds(selected);
      }, [selected, items]);

      // ── per-workspace edit state: context menu, rename, icon picker ──────────
      var [icons, setIcons] = react.useState(readStoredIcons);
      // { workspaceId, x, y } — the pointer/anchor position the context menu opens at.
      var [menuAnchor, setMenuAnchor] = react.useState(null);
      // { workspaceId, currentTitle }
      var [renameTarget, setRenameTarget] = react.useState(null);
      var [renameDraft, setRenameDraft] = react.useState("");
      var [renaming, setRenaming] = react.useState(false);
      var [renameError, setRenameError] = react.useState(null);
      // { workspaceId, currentTitle }
      var [iconTarget, setIconTarget] = react.useState(null);
      var [iconColor, setIconColor] = react.useState(null);
      var [iconGlyph, setIconGlyph] = react.useState("");
      var [savingIcon, setSavingIcon] = react.useState(false);
      var composingRef = react.useRef(false);
      // { workspaceId } — whose path was just copied (in-menu feedback).
      var [copiedId, setCopiedId] = react.useState(null);

      function openContextMenu(workspace, event) {
        event.preventDefault();
        event.stopPropagation();
        setMenuAnchor({ workspaceId: workspace.workspaceId, x: event.clientX, y: event.clientY });
      }

      function openMenuAt(workspace, event) {
        event.preventDefault();
        event.stopPropagation();
        var rect = event.currentTarget.getBoundingClientRect();
        setMenuAnchor({ workspaceId: workspace.workspaceId, x: rect.left, y: rect.top + rect.height / 2 });
      }

      function handleWorkspaceMenuSelect(id) {
        if (menuAnchor === null) return;
        var workspace = null;
        for (var i = 0; i < items.length; i += 1) {
          if (items[i].workspaceId === menuAnchor.workspaceId) {
            workspace = items[i];
            break;
          }
        }
        if (workspace === null) return;
        setMenuAnchor(null);
        if (id === "open") openWorkspaceFolder(workspace);
        else if (id === "rename") openRename(workspace);
        else if (id === "icon") openIconPicker(workspace);
        else if (id === "archive") archiveWorkspace(workspace);
      }

      // archive hides the workspace from the rail; the registry entry stays so
      // the workspace can be restored from the sidebar settings or re-added via
      // the add-workspace flow (both un-archive it).
      function archiveWorkspace(workspace) {
        var next = archivedSnapshot().filter(function (e) { return e.workspaceId !== workspace.workspaceId; });
        next.push({
          workspaceId: workspace.workspaceId,
          path: workspace.path,
          title: workspace.title,
          archivedAt: Date.now()
        });
        writeArchived(next);
      }

      // click the folder address row: open the folder with the system's default
      // application (host.openPath — Finder / Explorer / the OS file manager).
      function openWorkspaceFolder(workspace) {
        openPath(workspace.path).catch(function (reason) {
          console.warn("open workspace folder failed:", reason);
        });
      }

      // click the copy row: write the folder address to the clipboard and show
      // a brief copied confirmation in the menu row.
      function copyPath(path, id) {
        _deepseek_ai_dsh_client_ui_primitives.writeClipboard(path).then(function (ok) {
          if (!ok) return;
          setCopiedId(id);
          window.setTimeout(function () {
            setCopiedId(function (cur) { return cur === id ? null : cur; });
          }, 1200);
        });
      }

      function openRename(workspace) {
        setRenameTarget({ workspaceId: workspace.workspaceId, currentTitle: workspace.title });
        setRenameDraft(workspace.title);
        setRenameError(null);
      }
      var renameTrimmed = renameDraft.trim();
      var renameDuplicate = renameTarget !== null && renameTrimmed !== "" && renameTrimmed !== renameTarget.currentTitle && items.some(function (w) { return w.title === renameTrimmed; });
      var renameBlocked = renaming || renameTrimmed === "" || renameTarget === null || renameTrimmed === renameTarget.currentTitle || renameDuplicate;
      function closeRename() {
        if (renaming) return;
        setRenameTarget(null);
        setRenameError(null);
      }
      function confirmRename() {
        if (renameBlocked) return;
        setRenaming(true);
        setRenameError(null);
        renameWorkspace(renameTarget.workspaceId, renameTrimmed).then(function () {
          setRenaming(false);
          setRenameTarget(null);
        }).catch(function (reason) {
          setRenaming(false);
          setRenameError(reason instanceof Error ? reason.message : String(reason));
        });
      }

      function openIconPicker(workspace) {
        var o = iconOverrideFor(icons, workspace.workspaceId);
        setIconTarget({ workspaceId: workspace.workspaceId, currentTitle: workspace.title });
        setIconColor(o && o.color ? o.color : null);
        setIconGlyph(o && o.glyph ? o.glyph : "");
        setSavingIcon(false);
      }
      function closeIconPicker() {
        if (savingIcon) return;
        setIconTarget(null);
      }
      function resetIconPicker() {
        setIconColor(null);
        setIconGlyph("");
      }
      function confirmIcon() {
        if (iconTarget === null || savingIcon) return;
        var next = Object.assign({}, icons);
        var entry = {};
        var color = iconColor || null;
        var glyph = clampGlyph(iconGlyph);
        if (color !== null) entry.color = color;
        if (glyph !== "") entry.glyph = glyph;
        if (color === null && glyph === "") delete next[iconTarget.workspaceId];
        else next[iconTarget.workspaceId] = entry;
        writeStoredIcons(next);
        setIcons(next);
        setIconTarget(null);
      }

      // keep the selection honest when a workspace disappears (deleted / renamed
      // id) or gets archived (hidden from the rail).
      react.useEffect(function () {
        if (selectedRef.current === null) return;
        var stillThere = items.some(function (w) { return w.workspaceId === selectedRef.current; });
        if (archivedIds[selectedRef.current]) stillThere = false;
        if (!stillThere && phase === "ready") {
          setSelected(null);
          publishSelection(null);
        }
      }, [items, phase, archived]);

      var railWidth = expanded ? 200 : 52;

      // the workspace the context menu is open for: read-only folder address
      // info rows on top, then the rename / change-icon actions below.
      var menuWorkspace = null;
      if (menuAnchor !== null) {
        for (var i = 0; i < items.length; i += 1) {
          if (items[i].workspaceId === menuAnchor.workspaceId) {
            menuWorkspace = items[i];
            break;
          }
        }
      }
      var menuItems = menuAnchor === null ? [] : [
        { type: "label", id: "info-title", text: menuWorkspace === null ? "" : menuWorkspace.title },
        {
          id: "open",
          label: react_jsx_runtime.jsxs("span", {
            className: "wd_menuOpenRow",
            children: [
              react_jsx_runtime.jsx("span", {
                className: "wd_menuPath",
                children: menuWorkspace === null ? "" : t("menu.folder") + (menuWorkspace.path || "")
              }),
              react_jsx_runtime.jsx("span", {
                className: "wd_menuCopy",
                role: "button",
                title: t("menu.copyPath"),
                "aria-label": copiedId === (menuWorkspace === null ? null : menuWorkspace.workspaceId) ? t("menu.copied") : t("menu.copyPath"),
                onClick: function (event) {
                  event.stopPropagation();
                  if (menuWorkspace !== null) copyPath(menuWorkspace.path, menuWorkspace.workspaceId);
                },
                children: copiedId === (menuWorkspace === null ? null : menuWorkspace.workspaceId)
                  ? react_jsx_runtime.jsx(_deepseek_ai_dsh_client_ui_primitives.IconCheckOutline16, { size: 14 })
                  : react_jsx_runtime.jsx(_deepseek_ai_dsh_client_ui_primitives.IconCopyOutline16, { size: 14 })
              })
            ]
          }),
          icon: react_jsx_runtime.jsx(_deepseek_ai_dsh_client_ui_primitives.IconFolderOpenOutline16, {})
        },
        { type: "separator", id: "info-sep" },
        {
          id: "rename",
          label: t("menu.rename"),
          icon: react_jsx_runtime.jsx(_deepseek_ai_dsh_client_ui_primitives.IconEditOutline16, {})
        },
        {
          id: "icon",
          label: t("menu.icon"),
          icon: react_jsx_runtime.jsx(_deepseek_ai_dsh_client_ui_primitives.IconSparkle16, {})
        },
        {
          id: "archive",
          label: t("menu.archive"),
          icon: react_jsx_runtime.jsx(_deepseek_ai_dsh_client_ui_primitives.IconArchiveOutline20, {})
        }
      ];

      return react_jsx_runtime.jsx("div", {
        className: "wd_rail" + (expanded ? " wd_expanded" : ""),
        "data-phase": phase,
        "data-expanded": expanded || void 0,
        "data-home": homeActive || void 0,
        // double-clicking a blank part of the rail expands / collapses it
        onDoubleClick: function (event) {
          var target = event.target;
          if (target && target.closest && target.closest("button")) return;
          toggleExpanded();
        },
        children: [
          // 1. home entry (click opens the home level; clicking again while
          // active, right-clicking, or the expanded-rail ellipsis opens the
          // home app menu — same interaction as the calendar app icon).
          react_jsx_runtime.jsx("div", {
            className: "wd_logoRow",
            children: [
              react_jsx_runtime.jsx("button", {
                type: "button",
                className: "wd_logo" + (homeActive ? " wd_active" : ""),
                title: homeActive ? t("home.menu.title") : t("rail.home"),
                "aria-label": homeActive ? t("home.menu.title") : t("rail.home"),
                "aria-pressed": homeActive,
                onPointerDown: function (event) {
                  // Keep the Menu's document-level outside-click close from
                  // firing on pointerdown (it would close the menu, then the
                  // click below would reopen it). The click decides.
                  if (homeActive && homeMenuAnchor !== null) {
                    event.stopPropagation();
                  }
                },
                onClick: toggleHome,
                onContextMenu: openHomeMenuAtPointer,
                children: expanded
                  ? react_jsx_runtime.jsx(_deepseek_ai_dsh_client_ui_primitives.BrandWordmark, { size: 24, className: "wd_wordmark" })
                  : react_jsx_runtime.jsx(_deepseek_ai_dsh_client_ui_primitives.FishLogo, { size: 22, className: "wd_fish" })
              }, "logo"),
              expanded ? react_jsx_runtime.jsx("button", {
                type: "button",
                className: "wd_iconMenuBtn",
                title: t("home.menu.title"),
                "aria-label": t("home.menu.title"),
                onPointerDown: function (event) {
                  if (homeMenuAnchor !== null) {
                    event.stopPropagation();
                  }
                },
                onClick: openHomeMenuAt,
                children: react_jsx_runtime.jsx(_deepseek_ai_dsh_client_ui_primitives.IconEllipsisOutline16, {})
              }, "home-menu") : null
            ]
          }, "logo-row"),
          // 1b. app icons slot (dsh-calendar-todo): app-level entries live here,
          // on par with the logo/home level.
          react_jsx_runtime.jsx("div", {
            style: { display: "flex", flexDirection: "column", alignItems: expanded ? "stretch" : "center", gap: "4px", width: "100%", flex: "none", marginBottom: "2px" },
            children: [
              renderSlot("sidebar.rail.apps", { railExpanded: expanded }),
              // visual separation between app-level icons and workspace icons
              react_jsx_runtime.jsx("div", {
                style: { flex: "none", width: expanded ? "100%" : "20px", height: "1px", background: "var(--dsw-alias-border-l2)", margin: expanded ? "6px 0 4px" : "4px 0 2px" }
              })
            ]
          }, "apps"),
          // 2. workspace app icons (name shown when expanded)
          phase === "ready" && visibleItems.length === 0
            ? react_jsx_runtime.jsx("div", {
                className: "wd_hint",
                children: items.length > 0 ? t("rail.archivedEmpty") : t("rail.empty")
              }, "empty")
            : null,
          visibleItems.map(function (workspace) {
            var active = selected === workspace.workspaceId;
            var runningCount = 0;
            var attentionCount = 0;
            // Membership follows the workspace's sessionIds (host canonical-cwd
            // index) — the same source the sidebar list uses — so the badge
            // always matches what the user sees. cwd string equality would miss
            // sessions whose path spelling differs from the workspace path
            // (trailing slash, symlink, case, ...).
            var sessionIds = workspace.sessionIds || [];
            // Same visibility rules as the sidebar list: hide blank rows, subagent
            // sessions and archived sessions — the badge then counts exactly the
            // rows the user sees.
            var archivedSet = {};
            var archivedIds = (snapshot && snapshot.archivedSessionIds) || [];
            for (var ar = 0; ar < archivedIds.length; ar += 1) archivedSet[archivedIds[ar]] = true;
            for (var i = 0; i < sessionIds.length; i += 1) {
              var summary = sessions[sessionIds[i]];
              if (summary && summary.blank === false && summary.origin !== "subagent" && !archivedSet[sessionIds[i]]) {
                if (summary.running) runningCount += 1;
                if (summary.completed || summary.pendingInteraction) attentionCount += 1;
              }
            }
            // right-click opens the per-workspace menu (rename / change icon);
            // in the expanded rail a hover ellipsis exposes the same menu.
            return react_jsx_runtime.jsx("div", {
              className: "wd_iconRow",
              onContextMenu: function (event) {
                openContextMenu(workspace, event);
              },
              children: [
                react_jsx_runtime.jsx("button", {
                  type: "button",
                  className: "wd_icon" + (active ? " wd_active" : ""),
                  title: workspace.title + (workspace.path ? "\n" + workspace.path : ""),
                  "aria-pressed": active,
                  "aria-label": workspace.title,
                  onPointerDown: function (event) {
                    // Keep the Menu's document-level outside-click close from
                    // firing on pointerdown (it would close the menu, then the
                    // click below would reopen it). The click decides.
                    if (menuAnchor !== null && menuAnchor.workspaceId === workspace.workspaceId) {
                      event.stopPropagation();
                    }
                  },
                  onClick: function (event) {
                    // Clicking the already-selected icon toggles its workspace
                    // menu (rename / icon / folder / copy path / archive):
                    // open it when closed, close it when open — never deselect.
                    if (selected === workspace.workspaceId) {
                      if (menuAnchor !== null && menuAnchor.workspaceId === workspace.workspaceId) {
                        setMenuAnchor(null);
                      } else {
                        openMenuAt(workspace, event);
                      }
                      return;
                    }
                    exitCalendarMode();
                    if (homeActive) {
                      setHomeActive(false);
                      publishHome(false);
                    }
                    setSelected(workspace.workspaceId);
                    publishSelection(workspace.workspaceId);
                  },
                  children: [
                    react_jsx_runtime.jsx("span", {
                      className: "wd_iconBadgeWrap",
                      children: [
                        react_jsx_runtime.jsx("span", {
                          className: "wd_tile",
                          style: { backgroundColor: tileColorFor(workspace, icons) },
                          children: glyphFor(workspace, icons)
                        }),
                        !expanded && runningCount > 0 ? react_jsx_runtime.jsx("span", {
                          className: "wd_badge wd_badgeRunning",
                          "aria-hidden": true,
                          children: runningCount > 99 ? "99+" : String(runningCount)
                        }, "running") : null,
                        !expanded && attentionCount > 0 ? react_jsx_runtime.jsx("span", {
                          className: "wd_badge wd_badgeAttention",
                          "aria-hidden": true,
                          children: [
                            react_jsx_runtime.jsx("span", { className: "wd_badgeDot" }),
                            attentionCount > 99 ? "99+" : String(attentionCount)
                          ]
                        }, "attention") : null
                      ]
                    }),
                    react_jsx_runtime.jsx("span", { className: "wd_name", children: workspace.title }),
                    expanded && (runningCount > 0 || attentionCount > 0) ? react_jsx_runtime.jsx("span", {
                      className: "wd_statusPill",
                      "aria-hidden": true,
                      children: [
                        runningCount > 0 ? react_jsx_runtime.jsx("span", {
                          className: "wd_statusSeg wd_statusRunning",
                          children: runningCount > 99 ? "99" : String(runningCount)
                        }, "running") : null,
                        attentionCount > 0 ? react_jsx_runtime.jsx("span", {
                          className: "wd_statusSeg wd_statusAttention",
                          children: attentionCount > 99 ? "99" : String(attentionCount)
                        }, "attention") : null
                      ]
                    }, "status") : null
                  ]
                }, "icon"),
                expanded ? react_jsx_runtime.jsx("button", {
                  type: "button",
                  className: "wd_iconMenuBtn",
                  title: t("menu.actions", { name: workspace.title }),
                  "aria-label": t("menu.actions", { name: workspace.title }),
                  onPointerDown: function (event) {
                    if (menuAnchor !== null && menuAnchor.workspaceId === workspace.workspaceId) {
                      event.stopPropagation();
                    }
                  },
                  onClick: function (event) {
                    openMenuAt(workspace, event);
                  },
                  children: react_jsx_runtime.jsx(_deepseek_ai_dsh_client_ui_primitives.IconEllipsisOutline16, {})
                }, "menu") : null
              ]
            }, workspace.workspaceId);
          }),
          // spacer pushes the bottom cluster down
          react_jsx_runtime.jsx("div", { className: "wd_spacer" }, "spacer"),
          // 3. search — ask the patched ui-workspace to open the same search flow
          // used by the old sidebar.
          react_jsx_runtime.jsx("button", {
            type: "button",
            className: "wd_iconBtn",
            title: t("rail.search"),
            "aria-label": t("rail.search"),
            onClick: function (event) {
              event.stopPropagation();
              window.dispatchEvent(new CustomEvent(SEARCH_EVENT));
            },
            children: [
              react_jsx_runtime.jsx(_deepseek_ai_dsh_client_ui_primitives.IconSearchOutline16, { size: 18 }),
              react_jsx_runtime.jsx("span", { className: "wd_btnLabel", children: t("rail.search") })
            ]
          }, "search"),
          // 4. add workspace — ask the patched ui-workspace to open the
          // directory-picker flow.
          react_jsx_runtime.jsx("button", {
            type: "button",
            className: "wd_iconBtn",
            title: t("rail.add"),
            "aria-label": t("rail.add"),
            onClick: function (event) {
              event.stopPropagation();
              window.dispatchEvent(new CustomEvent(ADD_EVENT));
            },
            children: [
              react_jsx_runtime.jsx(_deepseek_ai_dsh_client_ui_primitives.IconProjectAddOutline16, { size: 18 }),
              react_jsx_runtime.jsx("span", { className: "wd_btnLabel", children: t("rail.add") })
            ]
          }, "add"),
          // 5. footer slot: settings + balance (registered by their own plugins)
          react_jsx_runtime.jsx("div", {
            className: "wd_footer",
            children: renderSlot("sidebar.rail.footer", { width: railWidth, wide: expanded })
          }, "footer"),
          // 6. expand / collapse entry at the bottom of the rail — the behavior
          // the logo used to have before it became the home entry.
          react_jsx_runtime.jsx("button", {
            type: "button",
            className: "wd_iconBtn wd_expandBtn",
            title: expanded ? t("rail.collapse") : t("rail.expand"),
            "aria-label": expanded ? t("rail.collapse") : t("rail.expand"),
            onClick: function (event) {
              event.stopPropagation();
              toggleExpanded();
            },
            children: [
              expanded
                ? react_jsx_runtime.jsx(_deepseek_ai_dsh_client_ui_primitives.IconChevronLeftOutline14, { size: 18 })
                : react_jsx_runtime.jsx(_deepseek_ai_dsh_client_ui_primitives.IconChevronRightOutline14, { size: 18 }),
              react_jsx_runtime.jsx("span", { className: "wd_btnLabel", children: expanded ? t("rail.collapse") : t("rail.expand") })
            ]
          }, "expand"),
          // 7. per-workspace context menu (right-click on an icon, or the hover
          // ellipsis in the expanded rail): read-only folder address info on
          // top (display-only, not editable), then rename / change icon actions.
          react_jsx_runtime.jsx(_deepseek_ai_dsh_client_ui_primitives.Menu, {
            open: menuAnchor !== null,
            anchor: null,
            portal: true,
            items: menuItems,
            getAnchorRect: function () {
              if (menuAnchor === null) return null;
              return new DOMRect(menuAnchor.x, menuAnchor.y, 0, 0);
            },
            onSelect: handleWorkspaceMenuSelect,
            onClose: function () {
              setMenuAnchor(null);
            }
          }, "workspace-menu"),
          // 7b. home app menu (calendar-icon-like): the dsh install folder
          // address with a copy action and an open-folder action.
          react_jsx_runtime.jsx(_deepseek_ai_dsh_client_ui_primitives.Menu, {
            open: homeMenuAnchor !== null,
            anchor: null,
            portal: true,
            items: homeMenuAnchor === null ? [] : [
              { type: "label", id: "home-info-title", text: t("home.title") },
              {
                id: "open",
                label: react_jsx_runtime.jsxs("span", {
                  className: "wd_menuOpenRow",
                  children: [
                    react_jsx_runtime.jsx("span", { className: "wd_menuPath", children: t("home.menu.folder") + readInstallDir() }),
                    react_jsx_runtime.jsx("span", {
                      className: "wd_menuCopy",
                      role: "button",
                      title: t("menu.copyPath"),
                      "aria-label": homeCopied ? t("menu.copied") : t("menu.copyPath"),
                      onClick: function (event) {
                        event.stopPropagation();
                        copyInstallDir();
                      },
                      children: homeCopied
                        ? react_jsx_runtime.jsx(_deepseek_ai_dsh_client_ui_primitives.IconCheckOutline16, { size: 14 })
                        : react_jsx_runtime.jsx(_deepseek_ai_dsh_client_ui_primitives.IconCopyOutline16, { size: 14 })
                    })
                  ]
                }),
                icon: react_jsx_runtime.jsx(_deepseek_ai_dsh_client_ui_primitives.IconFolderOpenOutline16, {})
              }
            ],
            getAnchorRect: function () {
              if (homeMenuAnchor === null) return null;
              return new DOMRect(homeMenuAnchor.x, homeMenuAnchor.y, 0, 0);
            },
            onSelect: handleHomeMenuSelect,
            onClose: function () {
              setHomeMenuAnchor(null);
            }
          }, "home-menu"),
          // 8. rename dialog — durably renames through the workspaces service, so
          // the main sidebar and every other surface follow.
          react_jsx_runtime.jsx(_deepseek_ai_dsh_client_ui_primitives.Modal, {
            open: renameTarget !== null,
            onClose: closeRename,
            closeLabel: t("close"),
            title: t("rename.title"),
            footer: react_jsx_runtime.jsxs(react_jsx_runtime.Fragment, {
              children: [
                react_jsx_runtime.jsx(_deepseek_ai_dsh_client_ui_primitives.Button, {
                  variant: "outline",
                  disabled: renaming,
                  onClick: closeRename,
                  children: t("cancel")
                }),
                react_jsx_runtime.jsx(_deepseek_ai_dsh_client_ui_primitives.Button, {
                  variant: "primary",
                  disabled: renameBlocked,
                  onClick: confirmRename,
                  children: t("save")
                })
              ]
            }),
            children: [
              react_jsx_runtime.jsx("input", {
                className: "wd_iconGlyphInput",
                value: renameDraft,
                "aria-label": t("field.workspaceName"),
                autoFocus: true,
                disabled: renaming,
                onFocus: function (e) {
                  e.target.select();
                },
                onChange: function (e) {
                  setRenameDraft(e.target.value);
                  setRenameError(null);
                },
                onCompositionStart: function () {
                  composingRef.current = true;
                },
                onCompositionEnd: function () {
                  composingRef.current = false;
                },
                onKeyDown: function (e) {
                  if (e.key === "Enter" && !composingRef.current) {
                    e.preventDefault();
                    confirmRename();
                  }
                }
              }),
              renameDuplicate ? react_jsx_runtime.jsx("div", {
                className: "wd_modalError",
                role: "alert",
                children: t("rename.conflict", { name: renameTrimmed })
              }) : null,
              renameError !== null ? react_jsx_runtime.jsx("div", {
                className: "wd_modalError",
                role: "alert",
                children: renameError
              }) : null
            ]
          }, "rename-modal"),
          // 9. icon dialog — per-workspace color + glyph override, persisted in
          // localStorage (the durable workspace record schema is core-owned).
          react_jsx_runtime.jsx(_deepseek_ai_dsh_client_ui_primitives.Modal, {
            open: iconTarget !== null,
            onClose: closeIconPicker,
            closeLabel: t("close"),
            title: t("icon.title"),
            footer: react_jsx_runtime.jsxs(react_jsx_runtime.Fragment, {
              children: [
                react_jsx_runtime.jsx(_deepseek_ai_dsh_client_ui_primitives.Button, {
                  variant: "outline",
                  disabled: savingIcon,
                  onClick: closeIconPicker,
                  children: t("cancel")
                }),
                react_jsx_runtime.jsx(_deepseek_ai_dsh_client_ui_primitives.Button, {
                  variant: "outline",
                  disabled: savingIcon,
                  onClick: resetIconPicker,
                  children: t("icon.reset")
                }),
                react_jsx_runtime.jsx(_deepseek_ai_dsh_client_ui_primitives.Button, {
                  variant: "primary",
                  disabled: savingIcon,
                  onClick: confirmIcon,
                  children: t("save")
                })
              ]
            }),
            children: iconTarget === null ? null : react_jsx_runtime.jsx("div", {
              className: "wd_iconBody",
              children: [
                react_jsx_runtime.jsx("div", {
                  className: "wd_iconFields",
                  children: [
                    react_jsx_runtime.jsx("div", { className: "wd_iconFieldLabel", children: t("icon.color") }),
                    react_jsx_runtime.jsx("div", {
                      className: "wd_iconColors",
                      children: WD_TILE_COLORS.map(function (color) {
                        return react_jsx_runtime.jsx("button", {
                          type: "button",
                          className: "wd_swatch" + (iconColor === color ? " wd_selected" : ""),
                          style: { backgroundColor: color },
                          "aria-label": t("icon.color") + ": " + color,
                          "aria-pressed": iconColor === color,
                          onClick: function () {
                            setIconColor(iconColor === color ? null : color);
                          }
                        }, color);
                      })
                    }),
                    react_jsx_runtime.jsx("div", { className: "wd_iconFieldLabel", children: t("icon.glyph") }),
                    react_jsx_runtime.jsx("input", {
                      className: "wd_iconGlyphInput",
                      value: iconGlyph,
                      placeholder: workspaceLetter(iconTarget.currentTitle),
                      "aria-label": t("icon.glyph"),
                      disabled: savingIcon,
                      onChange: function (e) {
                        setIconGlyph(e.target.value);
                      }
                    }),
                    react_jsx_runtime.jsx("div", { className: "wd_modalHint", children: t("icon.glyphHint") })
                  ]
                }),
                react_jsx_runtime.jsx("div", {
                  className: "wd_iconPreview",
                  children: react_jsx_runtime.jsx("span", {
                    className: "wd_tile",
                    style: { backgroundColor: iconColor || tileColor(iconTarget.currentTitle) },
                    children: iconGlyph.trim() !== "" ? clampGlyph(iconGlyph) : workspaceLetter(iconTarget.currentTitle)
                  })
                })
              ]
            })
          }, "icon-modal")
        ]
      });
    }

    // ── home page ─────────────────────────────────────────────────────────────
    // Rendered into the `shell.home` slot (patched ui-layout) whenever the home
    // level is active: a row of quick entries plus three components — balance
    // stats + a GitHub-style activity/consumption calendar, recently active
    // workspaces with their 3 latest sessions, and the next 7 days of schedule.
    var HOME_ACTIVITY_DAYS = 91; // 13 weeks, GitHub-style strip

    function homeWdShort(i, t) {
      var full = t("home.wd." + i) || "";
      var chars = Array.from(full);
      // zh weekday names are "星期一" — strip the "星期"/"周" prefix to get "一";
      // other locales keep the initial letter (e.g. "M" for Monday).
      if (chars.length >= 2 && (full.indexOf("星期") === 0 || full.indexOf("周") === 0)) {
        return chars[chars.length - 1];
      }
      return chars[0] || "";
    }

    function homePad2(n) { return (n < 10 ? "0" : "") + n; }
    function homeDayKey(d) { return d.getFullYear() + "-" + homePad2(d.getMonth() + 1) + "-" + homePad2(d.getDate()); }
    function homeCurrency(currency) {
      if (currency === "CNY") return "¥";
      if (currency === "USD") return "$";
      return currency || "";
    }
    function homeFmtTokens(total) {
      if (!(total > 0)) return "0";
      if (total >= 1e8) return (total / 1e8).toFixed(2) + "亿";
      if (total >= 1e4) return (total / 1e4).toFixed(1) + "万";
      return String(Math.round(total));
    }
    function homeRelative(ts, now, t) {
      if (!ts) return "";
      var diff = Math.max(0, now - ts);
      var min = Math.floor(diff / 60000);
      if (min < 1) return t("home.time.justNow");
      if (min < 60) return t("home.time.minutes", { n: min });
      var h = Math.floor(min / 60);
      if (h < 24) return t("home.time.hours", { n: h });
      var d = Math.floor(h / 24);
      if (d < 7) return t("home.time.days", { n: d });
      var dt = new Date(ts);
      return t("date.short", { m: dt.getMonth() + 1, d: dt.getDate() });
    }

    /** GitHub-style heatmap: last HOME_ACTIVITY_DAYS days, 7 weekday rows x weeks. */
    function ActivityCalendar({ t, days, sessions, now }) {
      var byDay = {};
      if (Array.isArray(days)) {
        for (var i = 0; i < days.length; i += 1) {
          var d = days[i];
          byDay[d.day] = {
            tokens: Number(d.tokensTotal) || 0,
            consumed: d.consumed !== null && d.consumed !== undefined && Number.isFinite(d.consumed) ? d.consumed : null,
            cur: d.consumedCurrency || "CNY",
            count: 0
          };
        }
      }
      Object.keys(sessions).forEach(function (id) {
        var s = sessions[id];
        if (!s || !s.updatedAt || s.origin === "subagent") return;
        var key = homeDayKey(new Date(s.updatedAt));
        var cell = byDay[key];
        if (cell === void 0) cell = byDay[key] = { tokens: 0, consumed: null, cur: "CNY", count: 0 };
        cell.count += 1;
      });

      var today = new Date(now);
      today.setHours(0, 0, 0, 0);
      var start = new Date(today);
      start.setDate(start.getDate() - (HOME_ACTIVITY_DAYS - 1));
      var firstWeek = new Date(start);
      // weeks run Monday → Sunday (CN convention)
      firstWeek.setDate(firstWeek.getDate() - ((firstWeek.getDay() + 6) % 7));
      var weeks = [];
      var w = new Date(firstWeek);
      var guard = 0;
      while (w <= today && guard < 60) {
        var days7 = [];
        for (var r = 0; r < 7; r += 1) {
          var cellDate = new Date(w);
          cellDate.setDate(w.getDate() + r);
          var key = homeDayKey(cellDate);
          var info = byDay[key];
          var level = 0;
          var count = info ? info.count : 0;
          var tokens = info ? info.tokens : 0;
          var consumed = info ? info.consumed : null;
          var cur = info && info.cur ? info.cur : "CNY";
          if (info) {
            if (tokens >= 1e8) level = 4;
            else if (tokens >= 5e7) level = 3;
            else if (tokens >= 1e7) level = 2;
            else if (tokens > 0) level = 1;
            if (count >= 4) level = 4;
            else if (count >= 2) level = Math.max(level, 2);
            else if (count >= 1) level = Math.max(level, 1);
          }
          days7.push({ key: key, date: new Date(cellDate), level: level, count: count, tokens: tokens, consumed: consumed, cur: cur, future: cellDate > today });
        }
        weeks.push({ days: days7 });
        w.setDate(w.getDate() + 7);
        guard += 1;
      }

      // month labels: one per week column that contains the 1st..7th of a month.
      var months = [];
      var lastMonth = -1;
      for (var wi = 0; wi < weeks.length; wi += 1) {
        var label = "";
        for (var ri = 0; ri < 7; ri += 1) {
          var cd = weeks[wi].days[ri].date;
          if (cd.getDate() <= 7 && cd.getMonth() !== lastMonth) {
            label = (cd.getMonth() + 1) + "月";
            lastMonth = cd.getMonth();
            break;
          }
        }
        months.push(label);
      }

      var activeDays = 0;
      for (var wi2 = 0; wi2 < weeks.length; wi2 += 1) {
        for (var ri2 = 0; ri2 < 7; ri2 += 1) {
          var cell = weeks[wi2].days[ri2];
          if (!cell.future && (cell.count > 0 || cell.tokens > 0)) activeDays += 1;
        }
      }

      return react_jsx_runtime.jsxs("div", {
        className: "wd_cal",
        children: [
          activeDays === 0 ? react_jsx_runtime.jsx("div", { className: "wd_empty", children: t("home.cal.none", { days: HOME_ACTIVITY_DAYS }) })
            : react_jsx_runtime.jsxs(react_jsx_runtime.Fragment, {
                children: [
                  react_jsx_runtime.jsx("div", {
                    className: "wd_calMonths",
                    children: months.map(function (label, mi) {
                      return react_jsx_runtime.jsx("div", { className: "wd_calMonth", children: label }, "m" + mi);
                    })
                  }),
                  react_jsx_runtime.jsx("div", {
                    className: "wd_calBody",
                    children: [
                      react_jsx_runtime.jsx("div", {
                        className: "wd_calWeekdays",
                        children: [1, 2, 3, 4, 5, 6, 0].map(function (ri3) {
                          return react_jsx_runtime.jsx("div", { className: "wd_calWeekday", children: homeWdShort(ri3, t) }, "wd" + ri3);
                        })
                      }),
                      react_jsx_runtime.jsx("div", {
                        className: "wd_calCols",
                        children: weeks.map(function (week, wi3) {
                          return react_jsx_runtime.jsx("div", {
                            className: "wd_calCol",
                            children: week.days.map(function (cell2) {
                              var parts = [cell2.key];
                              if (cell2.count > 0) parts.push(t("home.cal.sessions", { n: cell2.count }));
                              if (cell2.tokens > 0) parts.push(t("home.cal.tokens", { tokens: homeFmtTokens(cell2.tokens) }));
                              if (cell2.consumed !== null) parts.push(t("home.cal.cost", { cost: homeCurrency(cell2.cur) + cell2.consumed.toFixed(2) }));
                              var tip = parts.join(" · ");
                              return react_jsx_runtime.jsx("div", {
                                className: "wd_calCell wd_cal_l" + cell2.level + (cell2.future ? " wd_calFuture" : ""),
                                title: tip,
                                "aria-label": tip
                              }, cell2.key);
                            })
                          }, "w" + wi3);
                        })
                      })
                    ]
                  }),
                  react_jsx_runtime.jsx("div", {
                    className: "wd_calLegend",
                    children: [
                      react_jsx_runtime.jsx("span", { children: t("home.cal.legend") }),
                      react_jsx_runtime.jsx("span", { className: "wd_calCell wd_cal_l0", "aria-hidden": true }),
                      react_jsx_runtime.jsx("span", { className: "wd_calCell wd_cal_l1", "aria-hidden": true }),
                      react_jsx_runtime.jsx("span", { className: "wd_calCell wd_cal_l2", "aria-hidden": true }),
                      react_jsx_runtime.jsx("span", { className: "wd_calCell wd_cal_l3", "aria-hidden": true }),
                      react_jsx_runtime.jsx("span", { className: "wd_calCell wd_cal_l4", "aria-hidden": true }),
                      react_jsx_runtime.jsx("span", { children: t("home.cal.legendMore") })
                    ]
                  })
                ]
              })
        ]
      });
    }

    /** Component 1a: current balance + today's estimate + 30-day totals. */
    function BalanceCard({ t, state, onRefresh }) {
      var data = state.status === "ok" ? state.data : null;
      var primary = data && data.balance && data.balance.primary ? data.balance.primary : null;
      var sym = primary ? homeCurrency(primary.currency) : "¥";
      var low = primary !== null && Number.isFinite(parseFloat(primary.total)) && parseFloat(primary.total) < 5;
      var balanceText = primary ? sym + primary.total : null;
      var todayText = data && data.today && data.today.consumed !== null && data.today.consumed !== undefined
        ? sym + Math.max(0, data.today.consumed).toFixed(2) : null;
      var days = data && Array.isArray(data.days) ? data.days : [];
      var tokens30 = 0;
      var cost30 = 0;
      var costDays = 0;
      for (var i = 0; i < days.length; i += 1) {
        tokens30 += Number(days[i].tokensTotal) || 0;
        if (days[i].consumed !== null && days[i].consumed !== undefined && Number.isFinite(days[i].consumed)) {
          cost30 += days[i].consumed;
          costDays += 1;
        }
      }
      var loading = state.status === "loading";
      var error = state.status === "error";
      return react_jsx_runtime.jsxs("div", {
        className: "wd_card wd_cardGrow",
        children: [
          react_jsx_runtime.jsx("div", {
            className: "wd_cardHead",
            children: [
              react_jsx_runtime.jsx("div", { className: "wd_cardTitle", children: t("home.comp.balance") }),
              react_jsx_runtime.jsx("button", {
                type: "button",
                className: "wd_iconBtnSm",
                title: t("home.balance.refresh"),
                "aria-label": t("home.balance.refresh"),
                onClick: onRefresh,
                children: react_jsx_runtime.jsx(_deepseek_ai_dsh_client_ui_primitives.IconRefreshOutline14, {})
              })
            ]
          }),
          loading ? react_jsx_runtime.jsx("div", { className: "wd_balState", children: t("home.balance.loading") })
            : error ? react_jsx_runtime.jsx("div", { className: "wd_balState", children: t("home.balance.error") })
            : react_jsx_runtime.jsxs(react_jsx_runtime.Fragment, {
                children: [
                  react_jsx_runtime.jsx("div", {
                    className: "wd_balMain",
                    children: [
                      react_jsx_runtime.jsx("span", { className: "wd_balLabel", children: t("home.balance.label") }),
                      react_jsx_runtime.jsx("span", { className: "wd_balValue" + (low ? " wd_red" : ""), children: balanceText !== null ? balanceText : "—" }),
                      low ? react_jsx_runtime.jsx("span", { className: "wd_balLow", children: t("home.balance.low") }) : null
                    ]
                  }),
                  react_jsx_runtime.jsx("div", {
                    className: "wd_balStats",
                    children: [
                      react_jsx_runtime.jsx("div", {
                        className: "wd_balStat",
                        children: [
                          react_jsx_runtime.jsx("span", { className: "wd_balStatLabel", children: t("home.balance.today") }),
                          react_jsx_runtime.jsx("span", { className: "wd_balStatValue", children: todayText !== null ? "−" + todayText : "—" })
                        ]
                      }),
                      react_jsx_runtime.jsx("div", {
                        className: "wd_balStat",
                        children: [
                          react_jsx_runtime.jsx("span", { className: "wd_balStatLabel", children: t("home.balance.todayTokens") }),
                          react_jsx_runtime.jsx("span", { className: "wd_balStatValue", children: data && data.today && Number.isFinite(Number(data.today.tokensTotal)) ? homeFmtTokens(Number(data.today.tokensTotal)) : "—" })
                        ]
                      }),
                      react_jsx_runtime.jsx("div", {
                        className: "wd_balStat",
                        children: [
                          react_jsx_runtime.jsx("span", { className: "wd_balStatLabel", children: t("home.balance.d30") }),
                          react_jsx_runtime.jsx("span", { className: "wd_balStatValue", children: homeFmtTokens(tokens30) })
                        ]
                      }),
                      react_jsx_runtime.jsx("div", {
                        className: "wd_balStat",
                        children: [
                          react_jsx_runtime.jsx("span", { className: "wd_balStatLabel", children: t("home.balance.cost30") }),
                          react_jsx_runtime.jsx("span", { className: "wd_balStatValue" + (costDays > 0 ? "" : " wd_red"), children: costDays > 0 ? sym + cost30.toFixed(2) : "—" })
                        ]
                      })
                    ]
                  })
                ]
              })
        ]
      });
    }

    /** Component 1b wrapper: balance + activity calendar side by side. */
    function BalanceActivityRow({ t, balance, calendarDays, sessions, now, onRefresh }) {
      return react_jsx_runtime.jsxs("div", {
        className: "wd_cardsRow",
        children: [
          react_jsx_runtime.jsx(BalanceCard, { t: t, state: balance, onRefresh: onRefresh }),
          react_jsx_runtime.jsx("div", {
            className: "wd_card wd_cardGrow",
            children: [
              react_jsx_runtime.jsx("div", { className: "wd_cardTitle", children: t("home.comp.calendar") }),
              react_jsx_runtime.jsx(ActivityCalendar, { t: t, days: calendarDays, sessions: sessions, now: now })
            ]
          })
        ]
      });
    }

    /** Component 2: recently active workspaces and their 3 latest sessions. */
    function RecentWorkspaces({ t, workspaces, sessions, archivedIds, startSession, openSession, selectWorkspace, now }) {
      var hiddenFolders = null;
      try {
        hiddenFolders = (window.__dshCalendarTodoFolderPaths && window.__dshCalendarTodoFolderPaths.length > 0)
          ? window.__dshCalendarTodoFolderPaths
          : (window.__dshCalendarTodoFolderPath ? [window.__dshCalendarTodoFolderPath] : null);
      } catch (e) {}
      function norm(p) { return String(p || "").replace(/[/\\]+$/, ""); }
      var hiddenNorms = hiddenFolders === null ? null : hiddenFolders.map(norm);

      var icons = readStoredIcons();
      var rows = [];
      for (var i = 0; i < workspaces.length; i += 1) {
        var w = workspaces[i];
        if (archivedIds[w.workspaceId]) continue;
        if (hiddenNorms !== null && hiddenNorms.indexOf(norm(w.path)) !== -1) continue;
        var sessionIds = (w.sessionIds || []).filter(function (id) {
          var s = sessions[id];
          return s && !s.blank && s.origin !== "subagent";
        });
        var recent = 0;
        for (var si = 0; si < sessionIds.length; si += 1) {
          var s = sessions[sessionIds[si]];
          if (s.updatedAt > recent) recent = s.updatedAt;
        }
        if (recent <= 0) continue;
        var top = sessionIds.slice().sort(function (a, b) { return sessions[b].updatedAt - sessions[a].updatedAt; }).slice(0, 3);
        rows.push({ workspace: w, recent: recent, top: top });
      }
      rows.sort(function (a, b) { return b.recent - a.recent; });
      rows = rows.slice(0, 6);

      return react_jsx_runtime.jsx("div", {
        className: "wd_card",
        children: [
          react_jsx_runtime.jsx("div", { className: "wd_cardTitle", children: t("home.comp.workspaces") }),
          rows.length === 0
            ? react_jsx_runtime.jsx("div", { className: "wd_empty", children: t("home.ws.empty") })
            : react_jsx_runtime.jsx("div", {
                className: "wd_wsList",
                children: rows.map(function (row) {
                  var w = row.workspace;
                  return react_jsx_runtime.jsxs("div", {
                    className: "wd_wsRow",
                    children: [
                      react_jsx_runtime.jsx("div", {
                        className: "wd_wsHead",
                        children: [
                          react_jsx_runtime.jsx("span", {
                            className: "wd_wsTile",
                            style: { backgroundColor: tileColorFor(w, icons) },
                            children: glyphFor(w, icons)
                          }),
                          react_jsx_runtime.jsx("div", {
                            className: "wd_wsInfo",
                            children: [
                              react_jsx_runtime.jsx("div", {
                                className: "wd_wsName",
                                title: t("menu.folder") + (w.path || ""),
                                onClick: function () { selectWorkspace(w.workspaceId); },
                                children: w.title
                              }),
                              react_jsx_runtime.jsx("div", { className: "wd_wsPath", children: w.path || "" })
                            ]
                          }),
                          react_jsx_runtime.jsx("button", {
                            type: "button",
                            className: "wd_wsNew",
                            onClick: function () { startSession(w.workspaceId); },
                            children: [
                              react_jsx_runtime.jsx(_deepseek_ai_dsh_client_ui_primitives.IconPlusOutline16, {}),
                              react_jsx_runtime.jsx("span", { children: t("home.ws.new") })
                            ]
                          })
                        ]
                      }),
                      react_jsx_runtime.jsx("div", {
                        className: "wd_sessList",
                        children: row.top.map(function (id) {
                          var s = sessions[id];
                          return react_jsx_runtime.jsx("div", {
                            className: "wd_sessRow",
                            onClick: function () { openSession(id); },
                            children: [
                              s.running ? react_jsx_runtime.jsx("span", { className: "wd_sessDot", "aria-hidden": true }) : null,
                              react_jsx_runtime.jsx("span", { className: "wd_sessTitle", children: s.displayTitle || s.title || id }),
                              react_jsx_runtime.jsx("span", { className: "wd_sessTime", children: homeRelative(s.updatedAt, now, t) })
                            ]
                          }, id);
                        })
                      })
                    ]
                  }, w.workspaceId);
                })
              })
        ]
      });
    }

    /** Component 3: the next 7 days of schedule (events + open todos). */
    function Schedule7({ t, state, now }) {
      var data = state.status === "ok" ? state.data : null;
      var todos = data && Array.isArray(data.todos) ? data.todos : [];
      var events = data && Array.isArray(data.events) ? data.events : [];
      var today = new Date(now);
      today.setHours(0, 0, 0, 0);
      var days = [];
      for (var i = 0; i < 7; i += 1) {
        var d = new Date(today);
        d.setDate(today.getDate() + i);
        days.push({ key: homeDayKey(d), date: d, events: [], todos: [] });
      }
      events.forEach(function (e) {
        for (var i = 0; i < days.length; i += 1) {
          if (days[i].key === e.date) days[i].events.push(e);
        }
      });
      var openTodos = todos.filter(function (x) { return !x.done; });
      openTodos.forEach(function (x) {
        if (!x.dueDate) return;
        for (var i = 0; i < days.length; i += 1) {
          if (days[i].key === x.dueDate) days[i].todos.push(x);
        }
      });
      var overdue = openTodos.filter(function (x) { return x.dueDate && x.dueDate < days[0].key; });
      days.forEach(function (day) {
        day.events.sort(function (a, b) {
          var ta = a.time || "99:99";
          var tb = b.time || "99:99";
          return ta < tb ? -1 : ta > tb ? 1 : 0;
        });
      });
      var hasAny = overdue.length > 0 || days.some(function (day) { return day.events.length > 0 || day.todos.length > 0; });

      function dayLabel(day, i) {
        if (i === 0) return t("home.sched.today");
        if (i === 1) return t("home.sched.tomorrow");
        return t("home.wd." + day.date.getDay());
      }

      return react_jsx_runtime.jsx("div", {
        className: "wd_card",
        children: [
          react_jsx_runtime.jsx("div", { className: "wd_cardTitle", children: t("home.comp.schedule") }),
          state.status === "loading" ? react_jsx_runtime.jsx("div", { className: "wd_empty", children: t("home.sched.loading") })
            : state.status === "error" ? react_jsx_runtime.jsx("div", { className: "wd_empty", children: t("home.sched.error") })
            : !hasAny ? react_jsx_runtime.jsx("div", { className: "wd_empty", children: t("home.sched.none") })
            : react_jsx_runtime.jsxs(react_jsx_runtime.Fragment, {
                children: [
                  overdue.length > 0 ? react_jsx_runtime.jsx("div", {
                    className: "wd_schedGrid",
                    children: react_jsx_runtime.jsx("div", {
                      className: "wd_schedDay",
                      children: [
                        react_jsx_runtime.jsx("div", { className: "wd_schedDayLabel", children: t("home.sched.overdue") }),
                        overdue.map(function (x) {
                          return react_jsx_runtime.jsx("div", {
                            className: "wd_schedItem wd_schedTodo wd_overdue",
                            title: x.dueDate,
                            children: react_jsx_runtime.jsx("span", { className: "wd_schedItemText", children: x.text })
                          }, x.id);
                        })
                      ]
                    })
                  }) : null,
                  react_jsx_runtime.jsx("div", {
                    className: "wd_schedGrid",
                    children: days.map(function (day, di) {
                      return react_jsx_runtime.jsxs("div", {
                        className: "wd_schedDay" + (di === 0 ? " wd_schedToday" : ""),
                        children: [
                          react_jsx_runtime.jsx("div", { className: "wd_schedDayLabel", children: dayLabel(day, di) }),
                          react_jsx_runtime.jsx("div", { className: "wd_schedDaySub", children: t("date.short", { m: day.date.getMonth() + 1, d: day.date.getDate() }) }),
                          day.events.map(function (e) {
                            return react_jsx_runtime.jsx("div", {
                              className: "wd_schedItem",
                              children: [
                                e.time ? react_jsx_runtime.jsx("span", { className: "wd_schedItemTime", children: e.time }) : react_jsx_runtime.jsx("span", { className: "wd_schedItemTime", children: t("home.sched.allDay") }),
                                react_jsx_runtime.jsx("span", { className: "wd_schedItemText", children: e.title })
                              ]
                            }, e.id);
                          }),
                          day.todos.map(function (x) {
                            return react_jsx_runtime.jsx("div", {
                              className: "wd_schedItem wd_schedTodo",
                              children: react_jsx_runtime.jsx("span", { className: "wd_schedItemText", children: x.text })
                            }, x.id);
                          })
                        ]
                      }, day.key);
                    })
                  })
                ]
              })
        ]
      });
    }

    /** The home page: quick entries + the three components. */
    function HomePage(props) {
      var t = props.t;
      var now = Date.now();
      var wsSnapshot = react.useSyncExternalStore(props.workspacesSubscribe, props.workspacesGetSnapshot);
      var workspaces = (wsSnapshot && wsSnapshot.items) || [];
      var sessSnapshot = react.useSyncExternalStore(props.sessionsSubscribe, props.sessionsGetSnapshot);
      var sessions = (sessSnapshot && sessSnapshot.byId) || {};
      var archived = react.useSyncExternalStore(subscribeArchived, archivedSnapshot);
      var archivedIds = {};
      for (var ai = 0; ai < archived.length; ai += 1) archivedIds[archived[ai].workspaceId] = true;

      var [balance, setBalance] = react.useState({ status: "loading" });
      var [sched, setSched] = react.useState({ status: "loading" });
      var [, setClock] = react.useState(0);

      function loadBalance() {
        fetch("/plugin/deepseek-balance?days=30", { cache: "no-store" })
          .then(function (res) { return res.json(); })
          .then(function (json) {
            if (json && json.ok === true) setBalance({ status: "ok", data: json });
            else setBalance({ status: "error", message: json && json.error ? json.error : "error" });
          })
          .catch(function (error) { setBalance({ status: "error", message: error && error.message ? error.message : String(error) }); });
      }
      function loadSchedule() {
        fetch("/plugin/calendar-todo", { cache: "no-store" })
          .then(function (res) { return res.json(); })
          .then(function (json) {
            if (json && json.ok === true) setSched({ status: "ok", data: json });
            else setSched({ status: "error", message: json && json.error ? json.error : "error" });
          })
          .catch(function (error) { setSched({ status: "error", message: error && error.message ? error.message : String(error) }); });
      }

      react.useEffect(function () {
        loadBalance();
        loadSchedule();
      }, []);

      // refresh the balance card when session activity changes (turn start/end).
      var lastSig = react.useRef("");
      react.useEffect(function () {
        var ids = sessSnapshot && sessSnapshot.ids ? sessSnapshot.ids : [];
        var sig = ids.join(",") + ":" + ids.map(function (id) {
          var s = sessSnapshot.byId[id];
          return s ? (s.running ? "R" : "") + s.updatedAt : "";
        }).join(",");
        if (sig !== lastSig.current) {
          lastSig.current = sig;
          var timer = window.setTimeout(loadBalance, 600);
          return function () { window.clearTimeout(timer); };
        }
      }, [sessSnapshot]);

      // one-minute clock so relative times stay fresh.
      react.useEffect(function () {
        var timer = window.setInterval(function () { setClock(function (v) { return v + 1; }); }, 60000);
        return function () { window.clearInterval(timer); };
      }, []);

      function exitHome() {
        window.__dshWorkspaceDockHomeActive = false;
        window.dispatchEvent(new CustomEvent(HOME_EVENT, { detail: { active: false } }));
        try { window.localStorage.setItem(HOME_STORAGE_KEY, ""); } catch (e) {}
      }
      function openSession(id) {
        exitHome();
        props.openSession(id);
      }
      function newSession(workspaceId) {
        exitHome();
        props.startSession(workspaceId);
      }
      function runSearch() {
        exitHome();
        window.setTimeout(function () { window.dispatchEvent(new CustomEvent(SEARCH_EVENT)); }, 120);
      }
      function runAdd() {
        exitHome();
        window.setTimeout(function () { window.dispatchEvent(new CustomEvent(ADD_EVENT)); }, 120);
      }
      function openCalendar() {
        window.__dshCalendarTodoActive = true;
        window.dispatchEvent(new CustomEvent("dsh:calendar-todo:mode", { detail: { active: true } }));
      }
      function selectWorkspace(workspaceId) {
        exitHome();
        window.__dshWorkspaceDockSelection = workspaceId;
        window.dispatchEvent(new CustomEvent(SELECT_EVENT, { detail: { workspaceId: workspaceId } }));
        try { window.localStorage.setItem(STORAGE_KEY, workspaceId); } catch (e) {}
      }

      var nowDate = new Date(now);
      var dateLine = t("home.date", {
        y: nowDate.getFullYear(),
        m: nowDate.getMonth() + 1,
        d: nowDate.getDate(),
        wd: t("home.wd." + nowDate.getDay())
      });

      var quick = [
        { id: "new", label: t("home.quick.new"), icon: react_jsx_runtime.jsx(_deepseek_ai_dsh_client_ui_primitives.IconNewChatOutline16, { size: 18 }), run: function () { newSession(); } },
        { id: "search", label: t("home.quick.search"), icon: react_jsx_runtime.jsx(_deepseek_ai_dsh_client_ui_primitives.IconSearchOutline16, { size: 18 }), run: runSearch },
        { id: "add", label: t("home.quick.add"), icon: react_jsx_runtime.jsx(_deepseek_ai_dsh_client_ui_primitives.IconProjectAddOutline16, { size: 18 }), run: runAdd },
        { id: "calendar", label: t("home.quick.calendar"), icon: react_jsx_runtime.jsx(_deepseek_ai_dsh_client_ui_primitives.IconChecklistOutline14, { size: 18 }), run: openCalendar }
      ];

      return react_jsx_runtime.jsx("div", {
        className: "wd_home",
        children: react_jsx_runtime.jsx("div", {
          className: "wd_homeInner",
          children: [
            react_jsx_runtime.jsx("div", {
              className: "wd_homeHead",
              children: [
                react_jsx_runtime.jsxs("div", {
                  children: [
                    react_jsx_runtime.jsx("div", { className: "wd_homeTitle", children: t("home.title") }),
                    react_jsx_runtime.jsx("div", { className: "wd_homeSub", children: dateLine })
                  ]
                }),
                react_jsx_runtime.jsx("div", { className: "wd_quickRow", children: quick.map(function (q) {
                  return react_jsx_runtime.jsx("button", {
                    type: "button",
                    className: "wd_quickBtn",
                    onClick: q.run,
                    children: [q.icon, react_jsx_runtime.jsx("span", { children: q.label })]
                  }, q.id);
                }) })
              ]
            }),
            react_jsx_runtime.jsx(BalanceActivityRow, {
              t: t,
              balance: balance,
              calendarDays: balance.status === "ok" && balance.data ? balance.data.days : [],
              sessions: sessions,
              now: now,
              onRefresh: loadBalance
            }),
            react_jsx_runtime.jsx(RecentWorkspaces, {
              t: t,
              workspaces: workspaces,
              sessions: sessions,
              archivedIds: archivedIds,
              startSession: newSession,
              openSession: openSession,
              selectWorkspace: selectWorkspace,
              now: now
            }),
            react_jsx_runtime.jsx(Schedule7, { t: t, state: sched, now: now })
          ]
        })
      });
    }

    // ── archived workspaces settings section ─────────────────────────────────
    // Shown in the sidebar settings: find historical (archived) workspaces and
    // restore them. Restoring only re-shows the icon — the registry entry was
    // never removed; the same folder can also be re-added via the add flow.
    function ArchivedWorkspacesSection({ workspacesSubscribe, workspacesGetSnapshot, t }) {
      var archived = react.useSyncExternalStore(subscribeArchived, archivedSnapshot);
      var live = react.useSyncExternalStore(workspacesSubscribe, workspacesGetSnapshot);
      var liveItems = (live && live.items) || [];
      function restore(workspaceId) {
        writeArchived(archivedSnapshot().filter(function (e) { return e.workspaceId !== workspaceId; }));
      }
      var rows = archived.slice().sort(function (a, b) { return b.archivedAt - a.archivedAt; });
      return react_jsx_runtime.jsxs("div", {
        className: "wd_archiveSection",
        children: [
          react_jsx_runtime.jsx("div", { className: "wd_archiveNote", children: t("archive.note") }),
          rows.length === 0
            ? react_jsx_runtime.jsx("div", { className: "wd_archiveEmpty", children: t("archive.empty") })
            : rows.map(function (entry) {
              var liveW = null;
              for (var i = 0; i < liveItems.length; i += 1) {
                if (liveItems[i].workspaceId === entry.workspaceId) { liveW = liveItems[i]; break; }
              }
              var title = liveW ? liveW.title : entry.title;
              var path = liveW ? liveW.path : entry.path;
              return react_jsx_runtime.jsxs("div", {
                className: "wd_archiveRow",
                children: [
                  react_jsx_runtime.jsx("div", {
                    className: "wd_archiveInfo",
                    children: [
                      react_jsx_runtime.jsx("div", { className: "wd_archiveTitle", children: title }),
                      react_jsx_runtime.jsx("div", { className: "wd_archivePath", children: path }),
                      react_jsx_runtime.jsx("div", {
                        className: "wd_archiveWhen",
                        children: new Date(entry.archivedAt).toLocaleString()
                      })
                    ]
                  }),
                  react_jsx_runtime.jsx(_deepseek_ai_dsh_client_ui_primitives.Button, {
                    variant: "outline",
                    size: "sm",
                    onClick: function () { restore(entry.workspaceId); },
                    children: t("archive.restore")
                  })
                ]
              }, entry.workspaceId);
            })
        ]
      });
    }

    // ── plugin body ───────────────────────────────────────────────────────────
    function apply(ctx) {
      // Home is always the landing page after a reload, so never restore a
      // previously selected workspace icon: restoring it here (while home is
      // published active below) would highlight both the home icon and the
      // workspace icon at once.
      window.__dshWorkspaceDockSelection = null;

      // mark the dock as live so the patched ui-workspace hides the workspace
      // folder rows (workspaces now live only in the rail) and shows a flat
      // conversation list.
      window.__dshWorkspaceDockActive = true;
      window.dispatchEvent(new CustomEvent("dsh:workspace-dock:active"));

      // publish the persisted rail-expansion state for the patched ui-layout.
      window.__dshWorkspaceDockExpanded = readStoredExpanded();

      // Always land on the home page after a page reload: a refresh resets to
      // the home dashboard no matter what was active before (calendar mode, a
      // selected workspace, or an explicit exit from home). Both the window
      // flag (read at AppFrame mount) and the event (for an already-mounted
      // frame) are set so the home page renders either way.
      window.__dshWorkspaceDockHomeActive = true;
      window.dispatchEvent(new CustomEvent(HOME_EVENT, { detail: { active: true } }));

      ctx.effect(function () {
        return ctx.locale.register(NS, { zh: zh, en: en });
      }, "dsh-workspace-dock: dictionaries");

      ctx.slots.inject("sidebar.rail", function () {
        return ctx.slots.register({
          name: "sidebar.rail",
          id: "workspace-dock",
          locale: NS,
          children: {
            "sidebar.rail.apps": {
              kind: "single",
              scope: "root"
            },
            "sidebar.rail.footer": {
              kind: "list",
              scope: "root"
            }
          },
          inject: function () {
            return {
              workspacesSubscribe: function (fn) {
                return ctx.workspaces.list.subscribe(fn);
              },
              workspacesGetSnapshot: function () {
                return ctx.workspaces.list.getSnapshot();
              },
              sessionsSubscribe: function (fn) {
                return ctx.sessions.list.subscribe(fn);
              },
              sessionsGetSnapshot: function () {
                return ctx.sessions.list.getSnapshot();
              },
              renameWorkspace: function (workspaceId, title) {
                return ctx.workspaces.rename(workspaceId, title);
              },
              openPath: function (path) {
                return ctx.workspaces.openPath(path);
              }
            };
          }
        }, WorkspaceDockRail);
      });

      ctx.slots.inject("shell.home", function () {
        return ctx.slots.register({
          name: "shell.home",
          id: "workspace-dock-home",
          locale: NS,
          inject: function () {
            return {
              workspacesSubscribe: function (fn) {
                return ctx.workspaces.list.subscribe(fn);
              },
              workspacesGetSnapshot: function () {
                return ctx.workspaces.list.getSnapshot();
              },
              sessionsSubscribe: function (fn) {
                return ctx.sessions.list.subscribe(fn);
              },
              sessionsGetSnapshot: function () {
                return ctx.sessions.list.getSnapshot();
              },
              startSession: function (workspaceId) {
                ctx.workspaces.startSession(workspaceId);
              },
              openSession: function (sessionId) {
                ctx.sessions.open(sessionId);
              }
            };
          }
        }, HomePage);
      });

      // sidebar settings section: find archived workspaces and restore them.
      var settingsT = ctx.locale.bind(NS);
      ctx.slots.inject("settings.section", function () {
        return ctx.slots.register({
          name: "settings.section",
          id: "workspace-archive",
          order: 60,
          label: function () { return settingsT("archive.nav"); },
          locale: NS,
          inject: function () {
            return {
              workspacesSubscribe: function (fn) {
                return ctx.workspaces.list.subscribe(fn);
              },
              workspacesGetSnapshot: function () {
                return ctx.workspaces.list.getSnapshot();
              }
            };
          }
        }, ArchivedWorkspacesSection);
      });

      // re-adding an archived folder through the add-workspace flow brings the
      // workspace back (host create is path-idempotent → same workspace id):
      // drop the archive mark so the icon reappears in the rail.
      window.addEventListener("dsh:workspace-dock:workspace-added", function (event) {
        var id = event.detail && event.detail.workspaceId;
        if (!id) return;
        var cur = archivedSnapshot();
        var next = cur.filter(function (e) { return e.workspaceId !== id; });
        if (next.length !== cur.length) writeArchived(next);
      });
    }

    exports.apply = apply;
    exports.inject = ["slots", "workspaces", "sessions", "locale"];
    return module.exports;
  }
});
