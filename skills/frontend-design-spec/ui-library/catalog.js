// Generated from index.json and variants.json for file:// use.
window.galleryData={
 "groups": [
  {
   "key": "sidebar",
   "name": "侧边栏",
   "aliases": [
    "sidebar",
    "侧边菜单栏",
    "侧边栏菜单",
    "菜单侧边栏",
    "侧栏",
    "左侧菜单",
    "左侧导航",
    "侧边导航",
    "左边菜单",
    "左侧栏",
    "side-nav",
    "侧边菜单",
    "菜单栏"
   ],
   "description": "比较菜单占用的宽度、层级与切换方式。",
   "variants": "navigation/sidebar/variants.json",
   "mobile": "560px 及以下改用菜单按钮和抽屉，关闭后焦点回到入口。",
   "comparison": "navigation/sidebar/compare.png"
  },
  {
   "key": "modal",
   "name": "弹窗",
   "aliases": [
    "modal",
    "dialog",
    "弹窗",
    "对话框",
    "模态框",
    "弹出框",
    "弹层"
   ],
   "description": "从简单确认到多步操作，比较空间和操作负担。",
   "variants": "feedback/modal/variants.json",
   "mobile": "窄屏限制面板宽度和高度，内容可滚动，保留关闭入口。",
   "comparison": "feedback/modal/compare.png"
  },
  {
   "key": "breadcrumb",
   "name": "面包屑",
   "aliases": [
    "breadcrumb",
    "breadcrumbs",
    "面包屑",
    "层级路径",
    "路径导航"
   ],
   "description": "比较层级深度、路径压缩与同级跳转。",
   "variants": "navigation/breadcrumb/variants.json",
   "mobile": "允许路径换行，保留当前位置全称和可触达的上级。",
   "comparison": "navigation/breadcrumb/compare.png"
  },
  {
   "key": "accordion",
   "name": "手风琴",
   "aliases": [
    "accordion",
    "手风琴",
    "折叠面板",
    "手风琴菜单",
    "展开收起",
    "折叠列表",
    "FAQ"
   ],
   "description": "比较展开规则、层级和内容密度。",
   "variants": "disclosure/accordion/variants.json",
   "mobile": "整行可点，标题换行，展开内容沿页面滚动。",
   "comparison": "disclosure/accordion/compare.png"
  },
  {
   "key": "tooltip",
   "name": "提示浮层",
   "aliases": [
    "tips",
    "tip",
    "tooltip",
    "气泡提示",
    "提示浮层",
    "文字提示",
    "悬停提示",
    "工具提示"
   ],
   "description": "比较图标、字段和指标的补充说明。",
   "variants": "feedback/tooltip/variants.json",
   "mobile": "点按或聚焦触发器显示，点空白或 Escape 收起。",
   "comparison": "feedback/tooltip/compare.png"
  },
  {
   "key": "table",
   "name": "数据表格",
   "aliases": [
    "table",
    "数据表格",
    "表格",
    "数据清单",
    "明细表"
   ],
   "description": "比较行高、对齐和多选操作。",
   "variants": "data/table/variants.json",
   "mobile": "表格区域内横向滚动，保留列名、金额和键盘操作。",
   "comparison": "data/table/compare.png"
  },
  {
   "key": "filter",
   "name": "筛选栏",
   "aliases": [
    "filter",
    "filters",
    "筛选",
    "搜索栏",
    "筛选区域",
    "筛选器"
   ],
   "description": "比较即时检索与组合查询。",
   "variants": "forms/filter/variants.json",
   "mobile": "输入与按钮自动换行，保留清空和恢复路径。",
   "comparison": "forms/filter/compare.png"
  },
  {
   "key": "topbar",
   "name": "顶部导航",
   "aliases": [
    "顶部菜单",
    "顶栏导航",
    "顶栏",
    "顶部导航栏",
    "横向菜单",
    "水平菜单",
    "横向导航",
    "水平导航",
    "navbar",
    "topbar",
    "header"
   ],
   "description": "比较横向入口的层次、位置和扩展方式。",
   "mobile": "窄屏保留文字，入口换行或分层，展开菜单可关闭。",
   "variants": "navigation/topbar/variants.json",
   "comparison": "navigation/topbar/compare.png"
  },
  {
   "key": "bottom",
   "name": "底部导航",
   "aliases": [
    "底部菜单",
    "底部导航栏",
    "底栏导航",
    "底栏",
    "底部标签栏",
    "tabbar",
    "bottomnav",
    "bottomnavigation",
    "底部栏",
    "底部按钮栏"
   ],
   "description": "比较手机主入口、强调操作和选中态。",
   "mobile": "固定在底部，为内容和安全区预留空间，始终保留可访问名称。",
   "variants": "navigation/bottom/variants.json",
   "comparison": "navigation/bottom/compare.png"
  },
  {
   "key": "tabs",
   "name": "页签",
   "aliases": [
    "标签页",
    "标签栏",
    "选项卡",
    "标签切换",
    "tabs",
    "tab",
    "分段控件",
    "页签切换",
    "选项页"
   ],
   "description": "比较同一位置的多组内容切换。",
   "mobile": "横排入口保持可点，竖排页签在小屏改为横排。",
   "variants": "navigation/tabs/variants.json",
   "comparison": "navigation/tabs/compare.png"
  },
  {
   "key": "pager",
   "name": "分页",
   "aliases": [
    "翻页",
    "分页器",
    "pagination",
    "pager",
    "加载更多"
   ],
   "description": "对比固定页码、逐页浏览和连续追加。",
   "mobile": "首尾边界禁用无效操作，翻页后读出当前范围。",
   "variants": "navigation/pager/variants.json",
   "comparison": "navigation/pager/compare.png"
  },
  {
   "key": "steps",
   "name": "步骤条",
   "aliases": [
    "步骤器",
    "进度步骤",
    "stepper",
    "steps",
    "流程条"
   ],
   "description": "比较多步任务的当前位置和返回方式。",
   "mobile": "允许退回已完成步骤，当前步骤用文字和进度共同标识。",
   "variants": "navigation/steps/variants.json",
   "comparison": "navigation/steps/compare.png"
  },
  {
   "key": "button",
   "name": "按钮",
   "aliases": [
    "操作按钮",
    "主按钮",
    "button",
    "buttons",
    "按钮组"
   ],
   "description": "比较动作优先级、分支操作和等待反馈。",
   "mobile": "允许按钮组换行，移动端操作高度至少 44px。",
   "variants": "actions/button/variants.json",
   "comparison": "actions/button/compare.png"
  },
  {
   "key": "input",
   "name": "输入框",
   "aliases": [
    "文本框",
    "输入栏",
    "文本输入",
    "input",
    "textarea",
    "搜索框"
   ],
   "description": "比较清空、计数、单位及输入校验。",
   "mobile": "输入文字至少 16px，错误就近显示并保留用户输入。",
   "variants": "forms/input/variants.json",
   "comparison": "forms/input/compare.png"
  },
  {
   "key": "choice",
   "name": "选择器",
   "aliases": [
    "下拉选择",
    "单选框",
    "单选",
    "多选框",
    "复选框",
    "多选",
    "下拉框",
    "下拉菜单",
    "select",
    "radio",
    "checkbox",
    "combobox"
   ],
   "description": "比较可见选项、搜索和复选反馈。",
   "mobile": "整行可点，允许键盘选择，当前结果始终可见。",
   "variants": "forms/choice/variants.json",
   "comparison": "forms/choice/compare.png"
  },
  {
   "key": "switch",
   "name": "开关",
   "aliases": [
    "切换开关",
    "开关组",
    "toggle",
    "switch",
    "偏好设置"
   ],
   "description": "展示二元设置、主从依赖及保存结果。",
   "mobile": "点击标签即可切换，开关有明确的开关状态和可访问名称。",
   "variants": "forms/switch/variants.json",
   "comparison": "forms/switch/compare.png"
  },
  {
   "key": "calendar",
   "name": "日期选择",
   "aliases": [
    "日期",
    "日期选择器",
    "日历",
    "日期范围",
    "月份",
    "calendar",
    "datepicker"
   ],
   "description": "比较单日、时间区间、月份和快捷范围。",
   "mobile": "日历随屏幕压缩，选中日期以文字复述，可跨月操作。",
   "variants": "forms/calendar/variants.json",
   "comparison": "forms/calendar/compare.png"
  },
  {
   "key": "upload",
   "name": "文件上传",
   "aliases": [
    "上传",
    "上传文件",
    "附件",
    "拖拽上传",
    "图片上传",
    "upload",
    "uploader"
   ],
   "description": "演示选择、拖放、预览和文件校验，全程保留在本地。",
   "mobile": "手机支持点击选择，校验失败时可重新选择或移除文件。",
   "variants": "forms/upload/variants.json",
   "comparison": "forms/upload/compare.png"
  },
  {
   "key": "notice",
   "name": "消息提示",
   "aliases": [
    "轻提示",
    "消息条",
    "通知",
    "消息通知",
    "toast",
    "snackbar",
    "alert",
    "横幅",
    "警告提示",
    "通知提示"
   ],
   "description": "比较短反馈、撤销、常驻告警和通知详情。",
   "mobile": "不遮挡主要操作，可手动关闭，重要消息不自动消失。",
   "variants": "feedback/notice/variants.json",
   "comparison": "feedback/notice/compare.png"
  },
  {
   "key": "empty",
   "name": "空状态",
   "aliases": [
    "空白页",
    "空页面",
    "暂无数据",
    "无结果",
    "错误页",
    "缺省页",
    "empty",
    "empty state"
   ],
   "description": "比较首次进入、无结果、无权限与连接中断。",
   "mobile": "保留清晰原因和首选恢复操作，避免空白屏幕。",
   "variants": "feedback/empty/variants.json",
   "comparison": "feedback/empty/compare.png"
  },
  {
   "key": "loading",
   "name": "加载状态",
   "aliases": [
    "加载",
    "加载中",
    "等待状态",
    "骨架屏",
    "进度条",
    "loading",
    "skeleton",
    "spinner"
   ],
   "description": "比较占位、等待、进度和局部刷新。",
   "mobile": "提供文字反馈和重试入口，适配减少动态效果偏好。",
   "variants": "feedback/loading/variants.json",
   "comparison": "feedback/loading/compare.png"
  },
  {
   "key": "card",
   "name": "卡片",
   "aliases": [
    "卡片列表",
    "信息卡",
    "指标卡",
    "作品卡",
    "项目卡",
    "card",
    "cards"
   ],
   "description": "比较媒体封面、进度、统计和人员信息。",
   "mobile": "卡片内容自适应，主要动作与次要动作分别可触达。",
   "variants": "data/card/variants.json",
   "comparison": "data/card/compare.png"
  },
  {
   "key": "chart",
   "name": "图表",
   "aliases": [
    "数据可视化",
    "数据图表",
    "折线图",
    "柱状图",
    "环形图",
    "饼图",
    "条形图",
    "chart",
    "charts"
   ],
   "description": "比较趋势、实际与目标、占比和排名，支持查阅明细。",
   "mobile": "窄屏保持文字可读，提供可展开的原始数据。",
   "variants": "data/chart/variants.json",
   "comparison": "data/chart/compare.png"
  },
  {
   "key": "timeline",
   "name": "时间线",
   "aliases": [
    "时间轴",
    "动态记录",
    "操作日志",
    "时间线",
    "timeline",
    "历程"
   ],
   "description": "比较事件记录、状态跟踪、版本变化与日期分组。",
   "mobile": "压缩时间标签和连接线，展开详情时保持当前顺序。",
   "variants": "data/timeline/variants.json",
   "comparison": "data/timeline/compare.png"
  }
 ],
 "items": [
  {
   "id": "NAV-SIDEBAR-001",
   "code": "S01",
   "name": "常驻图文栏",
   "tags": [
    "常驻",
    "直观",
    "新手",
    "白色",
    "后台"
   ],
   "scene": "常切换模块的管理后台，入口始终可见",
   "tradeoff": "固定占用正文宽度",
   "behavior": "图标旁常显文字，突出当前位置，切换时同步主区标题",
   "parameters": {
    "width": "200px",
    "row": "42px"
   },
   "source": "navigation/sidebar/S01-fixed/component.html",
   "spec": "navigation/sidebar/S01-fixed/spec.md",
   "preview": "navigation/sidebar/S01-fixed/preview.png",
   "mobilePreview": "navigation/sidebar/S01-fixed/mobile.png",
   "component": "sidebar",
   "family": "侧边栏",
   "comparison": "navigation/sidebar/compare.png",
   "mobile": "560px 及以下改用菜单按钮和抽屉，关闭后焦点回到入口。",
   "aliases": [
    "侧边栏",
    "sidebar",
    "侧边菜单栏",
    "侧边栏菜单",
    "菜单侧边栏",
    "侧栏",
    "左侧菜单",
    "左侧导航",
    "侧边导航",
    "左边菜单",
    "左侧栏",
    "side-nav",
    "侧边菜单",
    "菜单栏"
   ]
  },
  {
   "id": "NAV-SIDEBAR-002",
   "code": "S02",
   "name": "可折叠图标栏",
   "tags": [
    "窄图标",
    "紧凑",
    "可折叠",
    "节省空间",
    "宽表格",
    "太占地方",
    "太占空间",
    "挤",
    "医院",
    "医疗管理系统",
    "数据分析"
   ],
   "scene": "表格很宽，仍需快速切换模块",
   "tradeoff": "收起时图标需要文字提示",
   "behavior": "默认收起，悬停和键盘聚焦显示名称，展开后保留选中项",
   "parameters": {
    "width": "64px",
    "expanded": "200px"
   },
   "source": "navigation/sidebar/S02-rail/component.html",
   "spec": "navigation/sidebar/S02-rail/spec.md",
   "preview": "navigation/sidebar/S02-rail/preview.png",
   "mobilePreview": "navigation/sidebar/S02-rail/mobile.png",
   "component": "sidebar",
   "family": "侧边栏",
   "comparison": "navigation/sidebar/compare.png",
   "mobile": "560px 及以下改用菜单按钮和抽屉，关闭后焦点回到入口。",
   "aliases": [
    "侧边栏",
    "sidebar",
    "侧边菜单栏",
    "侧边栏菜单",
    "菜单侧边栏",
    "侧栏",
    "左侧菜单",
    "左侧导航",
    "侧边导航",
    "左边菜单",
    "左侧栏",
    "side-nav",
    "侧边菜单",
    "菜单栏"
   ]
  },
  {
   "id": "NAV-SIDEBAR-003",
   "code": "S03",
   "name": "分组折叠栏",
   "tags": [
    "分组",
    "多级",
    "层级",
    "模块",
    "企业",
    "医院",
    "管理后台"
   ],
   "scene": "入口较多，按业务模块归类",
   "tradeoff": "收起后多一步查找",
   "behavior": "两组独立展开，切换条目后保留各组状态",
   "parameters": {
    "width": "200px",
    "row": "42px"
   },
   "source": "navigation/sidebar/S03-group/component.html",
   "spec": "navigation/sidebar/S03-group/spec.md",
   "preview": "navigation/sidebar/S03-group/preview.png",
   "mobilePreview": "navigation/sidebar/S03-group/mobile.png",
   "component": "sidebar",
   "family": "侧边栏",
   "comparison": "navigation/sidebar/compare.png",
   "mobile": "560px 及以下改用菜单按钮和抽屉，关闭后焦点回到入口。",
   "aliases": [
    "侧边栏",
    "sidebar",
    "侧边菜单栏",
    "侧边栏菜单",
    "菜单侧边栏",
    "侧栏",
    "左侧菜单",
    "左侧导航",
    "侧边导航",
    "左边菜单",
    "左侧栏",
    "side-nav",
    "侧边菜单",
    "菜单栏"
   ]
  },
  {
   "id": "NAV-SIDEBAR-004",
   "code": "S04",
   "name": "按需抽屉",
   "tags": [
    "抽屉",
    "全宽",
    "手机",
    "移动端",
    "太占地方",
    "太占空间",
    "遮罩"
   ],
   "scene": "阅读或编辑为主，偶尔需要导航",
   "tradeoff": "每次导航需要先打开",
   "behavior": "按钮唤起模态抽屉，选中、遮罩或 Escape 关闭，焦点回到菜单按钮",
   "parameters": {
    "width": "248px",
    "max": "86vw"
   },
   "source": "navigation/sidebar/S04-drawer/component.html",
   "spec": "navigation/sidebar/S04-drawer/spec.md",
   "preview": "navigation/sidebar/S04-drawer/preview.png",
   "mobilePreview": "navigation/sidebar/S04-drawer/mobile.png",
   "component": "sidebar",
   "family": "侧边栏",
   "comparison": "navigation/sidebar/compare.png",
   "mobile": "560px 及以下改用菜单按钮和抽屉，关闭后焦点回到入口。",
   "aliases": [
    "侧边栏",
    "sidebar",
    "侧边菜单栏",
    "侧边栏菜单",
    "菜单侧边栏",
    "侧栏",
    "左侧菜单",
    "左侧导航",
    "侧边导航",
    "左边菜单",
    "左侧栏",
    "side-nav",
    "侧边菜单",
    "菜单栏"
   ]
  },
  {
   "id": "NAV-SIDEBAR-005",
   "code": "S05",
   "name": "双层侧边栏",
   "tags": [
    "双层",
    "二级",
    "多层级",
    "大型",
    "平台"
   ],
   "scene": "不同工作区有独立的二级菜单",
   "tradeoff": "两列并排需要更多空间",
   "behavior": "左侧切换工作区，右侧同步显示对应二级入口",
   "parameters": {
    "width": "232px",
    "rail": "56px"
   },
   "source": "navigation/sidebar/S05-double/component.html",
   "spec": "navigation/sidebar/S05-double/spec.md",
   "preview": "navigation/sidebar/S05-double/preview.png",
   "mobilePreview": "navigation/sidebar/S05-double/mobile.png",
   "component": "sidebar",
   "family": "侧边栏",
   "comparison": "navigation/sidebar/compare.png",
   "mobile": "560px 及以下改用菜单按钮和抽屉，关闭后焦点回到入口。",
   "aliases": [
    "侧边栏",
    "sidebar",
    "侧边菜单栏",
    "侧边栏菜单",
    "菜单侧边栏",
    "侧栏",
    "左侧菜单",
    "左侧导航",
    "侧边导航",
    "左边菜单",
    "左侧栏",
    "side-nav",
    "侧边菜单",
    "菜单栏"
   ]
  },
  {
   "id": "NAV-SIDEBAR-006",
   "code": "S06",
   "name": "悬浮胶囊栏",
   "tags": [
    "悬浮",
    "胶囊",
    "圆角",
    "创意工具",
    "编辑器",
    "极简"
   ],
   "scene": "画布和创作工具，需要留出边缘空间",
   "tradeoff": "图标栏适合少量高频入口",
   "behavior": "独立悬浮图标组，悬停或聚焦补充文字，选中项突出",
   "parameters": {
    "width": "64px",
    "radius": "22px"
   },
   "source": "navigation/sidebar/S06-float/component.html",
   "spec": "navigation/sidebar/S06-float/spec.md",
   "preview": "navigation/sidebar/S06-float/preview.png",
   "mobilePreview": "navigation/sidebar/S06-float/mobile.png",
   "component": "sidebar",
   "family": "侧边栏",
   "comparison": "navigation/sidebar/compare.png",
   "mobile": "560px 及以下改用菜单按钮和抽屉，关闭后焦点回到入口。",
   "aliases": [
    "侧边栏",
    "sidebar",
    "侧边菜单栏",
    "侧边栏菜单",
    "菜单侧边栏",
    "侧栏",
    "左侧菜单",
    "左侧导航",
    "侧边导航",
    "左边菜单",
    "左侧栏",
    "side-nav",
    "侧边菜单",
    "菜单栏"
   ]
  },
  {
   "id": "NAV-SIDEBAR-007",
   "code": "S07",
   "name": "文件树导航",
   "tags": [
    "树形",
    "文件夹",
    "知识库",
    "层级",
    "多级",
    "文档"
   ],
   "scene": "项目文档有明确的父子关系",
   "tradeoff": "深层缩进压缩文字空间",
   "behavior": "目录按层缩进，各级可独立展开，保留当前项",
   "parameters": {
    "width": "216px",
    "indent": "16px"
   },
   "source": "navigation/sidebar/S07-tree/component.html",
   "spec": "navigation/sidebar/S07-tree/spec.md",
   "preview": "navigation/sidebar/S07-tree/preview.png",
   "mobilePreview": "navigation/sidebar/S07-tree/mobile.png",
   "component": "sidebar",
   "family": "侧边栏",
   "comparison": "navigation/sidebar/compare.png",
   "mobile": "560px 及以下改用菜单按钮和抽屉，关闭后焦点回到入口。",
   "aliases": [
    "侧边栏",
    "sidebar",
    "侧边菜单栏",
    "侧边栏菜单",
    "菜单侧边栏",
    "侧栏",
    "左侧菜单",
    "左侧导航",
    "侧边导航",
    "左边菜单",
    "左侧栏",
    "side-nav",
    "侧边菜单",
    "菜单栏"
   ]
  },
  {
   "id": "NAV-SIDEBAR-008",
   "code": "S08",
   "name": "深色工作区",
   "tags": [
    "深色",
    "深蓝",
    "暗色",
    "深浅分区",
    "工作台"
   ],
   "scene": "需要明显分隔导航和内容的工作台",
   "tradeoff": "深色背景需单独核对文字对比度",
   "behavior": "常显图文与工作区标记，当前项采用高对比强调色",
   "parameters": {
    "width": "200px",
    "background": "#182338"
   },
   "source": "navigation/sidebar/S08-dark/component.html",
   "spec": "navigation/sidebar/S08-dark/spec.md",
   "preview": "navigation/sidebar/S08-dark/preview.png",
   "mobilePreview": "navigation/sidebar/S08-dark/mobile.png",
   "component": "sidebar",
   "family": "侧边栏",
   "comparison": "navigation/sidebar/compare.png",
   "mobile": "560px 及以下改用菜单按钮和抽屉，关闭后焦点回到入口。",
   "aliases": [
    "侧边栏",
    "sidebar",
    "侧边菜单栏",
    "侧边栏菜单",
    "菜单侧边栏",
    "侧栏",
    "左侧菜单",
    "左侧导航",
    "侧边导航",
    "左边菜单",
    "左侧栏",
    "side-nav",
    "侧边菜单",
    "菜单栏"
   ]
  },
  {
   "id": "FEEDBACK-MODAL-001",
   "code": "M01",
   "name": "轻量确认",
   "tags": [
    "确认",
    "二次确认",
    "居中"
   ],
   "scene": "需要确认一次归档操作",
   "tradeoff": "过度使用会打断流程",
   "behavior": "显示目标名称和影响，取消不改变状态，确认后给出反馈",
   "parameters": {
    "width": "404px"
   },
   "source": "feedback/modal/M01-confirm/component.html",
   "spec": "feedback/modal/M01-confirm/spec.md",
   "preview": "feedback/modal/M01-confirm/preview.png",
   "mobilePreview": "feedback/modal/M01-confirm/mobile.png",
   "component": "modal",
   "family": "弹窗",
   "comparison": "feedback/modal/compare.png",
   "mobile": "窄屏限制面板宽度和高度，内容可滚动，保留关闭入口。",
   "aliases": [
    "弹窗",
    "modal",
    "dialog",
    "弹窗",
    "对话框",
    "模态框",
    "弹出框",
    "弹层"
   ]
  },
  {
   "id": "FEEDBACK-MODAL-002",
   "code": "M02",
   "name": "危险操作确认",
   "tags": [
    "删除",
    "危险",
    "不可逆",
    "警告"
   ],
   "scene": "涉及删除等高风险操作",
   "tradeoff": "输入确认增加操作成本",
   "behavior": "输入指定项目名后才允许确认，取消不执行删除",
   "parameters": {
    "width": "424px"
   },
   "source": "feedback/modal/M02-danger/component.html",
   "spec": "feedback/modal/M02-danger/spec.md",
   "preview": "feedback/modal/M02-danger/preview.png",
   "mobilePreview": "feedback/modal/M02-danger/mobile.png",
   "component": "modal",
   "family": "弹窗",
   "comparison": "feedback/modal/compare.png",
   "mobile": "窄屏限制面板宽度和高度，内容可滚动，保留关闭入口。",
   "aliases": [
    "弹窗",
    "modal",
    "dialog",
    "弹窗",
    "对话框",
    "模态框",
    "弹出框",
    "弹层"
   ]
  },
  {
   "id": "FEEDBACK-MODAL-003",
   "code": "M03",
   "name": "表单弹窗",
   "tags": [
    "输入",
    "表单",
    "创建",
    "新建"
   ],
   "scene": "就地新增一个项目",
   "tradeoff": "字段多时应换完整页面",
   "behavior": "名称必填，拒绝空白，校验失败保留草稿并聚焦",
   "parameters": {
    "width": "440px"
   },
   "source": "feedback/modal/M03-form/component.html",
   "spec": "feedback/modal/M03-form/spec.md",
   "preview": "feedback/modal/M03-form/preview.png",
   "mobilePreview": "feedback/modal/M03-form/mobile.png",
   "component": "modal",
   "family": "弹窗",
   "comparison": "feedback/modal/compare.png",
   "mobile": "窄屏限制面板宽度和高度，内容可滚动，保留关闭入口。",
   "aliases": [
    "弹窗",
    "modal",
    "dialog",
    "弹窗",
    "对话框",
    "模态框",
    "弹出框",
    "弹层"
   ]
  },
  {
   "id": "FEEDBACK-MODAL-004",
   "code": "M04",
   "name": "底部动作面板",
   "tags": [
    "底部",
    "动作",
    "手机",
    "移动端",
    "分享"
   ],
   "scene": "手机上选择少量并列操作",
   "tradeoff": "不适合长流程",
   "behavior": "从底部展示导出格式，选中一项后关闭并反馈",
   "parameters": {
    "width": "492px"
   },
   "source": "feedback/modal/M04-sheet/component.html",
   "spec": "feedback/modal/M04-sheet/spec.md",
   "preview": "feedback/modal/M04-sheet/preview.png",
   "mobilePreview": "feedback/modal/M04-sheet/mobile.png",
   "component": "modal",
   "family": "弹窗",
   "comparison": "feedback/modal/compare.png",
   "mobile": "窄屏限制面板宽度和高度，内容可滚动，保留关闭入口。",
   "aliases": [
    "弹窗",
    "modal",
    "dialog",
    "弹窗",
    "对话框",
    "模态框",
    "弹出框",
    "弹层"
   ]
  },
  {
   "id": "FEEDBACK-MODAL-005",
   "code": "M05",
   "name": "侧滑详情",
   "tags": [
    "抽屉",
    "侧滑",
    "详情",
    "查看"
   ],
   "scene": "从列表快速核对一条记录",
   "tradeoff": "遮罩期间不能同时操作列表",
   "behavior": "右侧展示项目进度与责任人，关闭后回到原记录",
   "parameters": {
    "width": "360px"
   },
   "source": "feedback/modal/M05-panel/component.html",
   "spec": "feedback/modal/M05-panel/spec.md",
   "preview": "feedback/modal/M05-panel/preview.png",
   "mobilePreview": "feedback/modal/M05-panel/mobile.png",
   "component": "modal",
   "family": "弹窗",
   "comparison": "feedback/modal/compare.png",
   "mobile": "窄屏限制面板宽度和高度，内容可滚动，保留关闭入口。",
   "aliases": [
    "弹窗",
    "modal",
    "dialog",
    "弹窗",
    "对话框",
    "模态框",
    "弹出框",
    "弹层"
   ]
  },
  {
   "id": "FEEDBACK-MODAL-006",
   "code": "M06",
   "name": "分步向导",
   "tags": [
    "向导",
    "分步",
    "多步",
    "设置"
   ],
   "scene": "任务需要先选择再复核",
   "tradeoff": "需要额外的返回路径",
   "behavior": "第一步选择模板，第二步复核，返回保留选择，最后确认",
   "parameters": {
    "width": "460px"
   },
   "source": "feedback/modal/M06-wizard/component.html",
   "spec": "feedback/modal/M06-wizard/spec.md",
   "preview": "feedback/modal/M06-wizard/preview.png",
   "mobilePreview": "feedback/modal/M06-wizard/mobile.png",
   "component": "modal",
   "family": "弹窗",
   "comparison": "feedback/modal/compare.png",
   "mobile": "窄屏限制面板宽度和高度，内容可滚动，保留关闭入口。",
   "aliases": [
    "弹窗",
    "modal",
    "dialog",
    "弹窗",
    "对话框",
    "模态框",
    "弹出框",
    "弹层"
   ]
  },
  {
   "id": "NAV-BREADCRUMB-001",
   "code": "B01",
   "name": "斜线层级",
   "tags": [
    "斜线",
    "简约",
    "极简",
    "路径"
   ],
   "scene": "层级少、希望弱化辅助导航",
   "tradeoff": "深层路径占宽",
   "behavior": "斜线分隔，上级可返回，末项标记当前页",
   "parameters": {
    "gap": "10px"
   },
   "source": "navigation/breadcrumb/B01-slash/component.html",
   "spec": "navigation/breadcrumb/B01-slash/spec.md",
   "preview": "navigation/breadcrumb/B01-slash/preview.png",
   "mobilePreview": "navigation/breadcrumb/B01-slash/mobile.png",
   "component": "breadcrumb",
   "family": "面包屑",
   "comparison": "navigation/breadcrumb/compare.png",
   "mobile": "允许路径换行，保留当前位置全称和可触达的上级。",
   "aliases": [
    "面包屑",
    "breadcrumb",
    "breadcrumbs",
    "面包屑",
    "层级路径",
    "路径导航"
   ]
  },
  {
   "id": "NAV-BREADCRUMB-002",
   "code": "B02",
   "name": "图标箭头",
   "tags": [
    "图标",
    "首页",
    "箭头",
    "文件"
   ],
   "scene": "需要快速区分根目录和文件夹",
   "tradeoff": "图标会增加宽度",
   "behavior": "用首页和文件夹图标区分层级，箭头表明方向",
   "parameters": {
    "gap": "10px"
   },
   "source": "navigation/breadcrumb/B02-icon/component.html",
   "spec": "navigation/breadcrumb/B02-icon/spec.md",
   "preview": "navigation/breadcrumb/B02-icon/preview.png",
   "mobilePreview": "navigation/breadcrumb/B02-icon/mobile.png",
   "component": "breadcrumb",
   "family": "面包屑",
   "comparison": "navigation/breadcrumb/compare.png",
   "mobile": "允许路径换行，保留当前位置全称和可触达的上级。",
   "aliases": [
    "面包屑",
    "breadcrumb",
    "breadcrumbs",
    "面包屑",
    "层级路径",
    "路径导航"
   ]
  },
  {
   "id": "NAV-BREADCRUMB-003",
   "code": "B03",
   "name": "折叠长路径",
   "tags": [
    "省略",
    "折叠",
    "长路径",
    "太长",
    "深层"
   ],
   "scene": "目录过深，保留首尾减少占宽",
   "tradeoff": "中间层级需展开查看",
   "behavior": "省略按钮展开隐藏祖先，支持键盘选择和 Escape 收起",
   "parameters": {
    "gap": "10px"
   },
   "source": "navigation/breadcrumb/B03-compact/component.html",
   "spec": "navigation/breadcrumb/B03-compact/spec.md",
   "preview": "navigation/breadcrumb/B03-compact/preview.png",
   "mobilePreview": "navigation/breadcrumb/B03-compact/mobile.png",
   "component": "breadcrumb",
   "family": "面包屑",
   "comparison": "navigation/breadcrumb/compare.png",
   "mobile": "允许路径换行，保留当前位置全称和可触达的上级。",
   "aliases": [
    "面包屑",
    "breadcrumb",
    "breadcrumbs",
    "面包屑",
    "层级路径",
    "路径导航"
   ]
  },
  {
   "id": "NAV-BREADCRUMB-004",
   "code": "B04",
   "name": "同级切换",
   "tags": [
    "下拉",
    "切换",
    "同级",
    "项目"
   ],
   "scene": "经常在同层项目间比较",
   "tradeoff": "需要明确列出当前项",
   "behavior": "末项菜单切换同级对象，更新路径和标题",
   "parameters": {
    "gap": "10px"
   },
   "source": "navigation/breadcrumb/B04-switch/component.html",
   "spec": "navigation/breadcrumb/B04-switch/spec.md",
   "preview": "navigation/breadcrumb/B04-switch/preview.png",
   "mobilePreview": "navigation/breadcrumb/B04-switch/mobile.png",
   "component": "breadcrumb",
   "family": "面包屑",
   "comparison": "navigation/breadcrumb/compare.png",
   "mobile": "允许路径换行，保留当前位置全称和可触达的上级。",
   "aliases": [
    "面包屑",
    "breadcrumb",
    "breadcrumbs",
    "面包屑",
    "层级路径",
    "路径导航"
   ]
  },
  {
   "id": "DISCLOSURE-ACCORDION-001",
   "code": "C01",
   "name": "单开分隔线",
   "tags": [
    "单开",
    "互斥",
    "极简",
    "FAQ",
    "常见问题"
   ],
   "scene": "一次只需阅读一条回答",
   "tradeoff": "跨项比对需要来回展开",
   "behavior": "默认打开首项，新展开时关闭其他项，可全部收起",
   "parameters": {
    "row": "52px"
   },
   "source": "disclosure/accordion/C01-single/component.html",
   "spec": "disclosure/accordion/C01-single/spec.md",
   "preview": "disclosure/accordion/C01-single/preview.png",
   "mobilePreview": "disclosure/accordion/C01-single/mobile.png",
   "component": "accordion",
   "family": "手风琴",
   "comparison": "disclosure/accordion/compare.png",
   "mobile": "整行可点，标题换行，展开内容沿页面滚动。",
   "aliases": [
    "手风琴",
    "accordion",
    "手风琴",
    "折叠面板",
    "手风琴菜单",
    "展开收起",
    "折叠列表",
    "FAQ"
   ]
  },
  {
   "id": "DISCLOSURE-ACCORDION-002",
   "code": "C02",
   "name": "多开卡片",
   "tags": [
    "卡片",
    "多开",
    "圆角",
    "同时",
    "对照"
   ],
   "scene": "同时对照多个问题的答案",
   "tradeoff": "展开后页面可能较长",
   "behavior": "默认展示两项，各项独立开合",
   "parameters": {
    "row": "52px",
    "gap": "10px"
   },
   "source": "disclosure/accordion/C02-cards/component.html",
   "spec": "disclosure/accordion/C02-cards/spec.md",
   "preview": "disclosure/accordion/C02-cards/preview.png",
   "mobilePreview": "disclosure/accordion/C02-cards/mobile.png",
   "component": "accordion",
   "family": "手风琴",
   "comparison": "disclosure/accordion/compare.png",
   "mobile": "整行可点，标题换行，展开内容沿页面滚动。",
   "aliases": [
    "手风琴",
    "accordion",
    "手风琴",
    "折叠面板",
    "手风琴菜单",
    "展开收起",
    "折叠列表",
    "FAQ"
   ]
  },
  {
   "id": "DISCLOSURE-ACCORDION-003",
   "code": "C03",
   "name": "编号步骤",
   "tags": [
    "编号",
    "步骤",
    "流程",
    "帮助"
   ],
   "scene": "按顺序查看操作指引",
   "tradeoff": "编号容易被理解为强制顺序",
   "behavior": "编号不随开合改变，可跳到任一步骤",
   "parameters": {
    "row": "52px"
   },
   "source": "disclosure/accordion/C03-steps/component.html",
   "spec": "disclosure/accordion/C03-steps/spec.md",
   "preview": "disclosure/accordion/C03-steps/preview.png",
   "mobilePreview": "disclosure/accordion/C03-steps/mobile.png",
   "component": "accordion",
   "family": "手风琴",
   "comparison": "disclosure/accordion/compare.png",
   "mobile": "整行可点，标题换行，展开内容沿页面滚动。",
   "aliases": [
    "手风琴",
    "accordion",
    "手风琴",
    "折叠面板",
    "手风琴菜单",
    "展开收起",
    "折叠列表",
    "FAQ"
   ]
  },
  {
   "id": "DISCLOSURE-ACCORDION-004",
   "code": "C04",
   "name": "嵌套目录",
   "tags": [
    "层级",
    "嵌套",
    "多级",
    "子项"
   ],
   "scene": "主题下还有更细的问题",
   "tradeoff": "需要多一次展开",
   "behavior": "父子按钮独立，收起父级时保留子项状态",
   "parameters": {
    "row": "52px",
    "indent": "16px"
   },
   "source": "disclosure/accordion/C04-nested/component.html",
   "spec": "disclosure/accordion/C04-nested/spec.md",
   "preview": "disclosure/accordion/C04-nested/preview.png",
   "mobilePreview": "disclosure/accordion/C04-nested/mobile.png",
   "component": "accordion",
   "family": "手风琴",
   "comparison": "disclosure/accordion/compare.png",
   "mobile": "整行可点，标题换行，展开内容沿页面滚动。",
   "aliases": [
    "手风琴",
    "accordion",
    "手风琴",
    "折叠面板",
    "手风琴菜单",
    "展开收起",
    "折叠列表",
    "FAQ"
   ]
  },
  {
   "id": "DISCLOSURE-ACCORDION-005",
   "code": "C05",
   "name": "摘要提示",
   "tags": [
    "摘要",
    "标签",
    "状态",
    "设置"
   ],
   "scene": "先看摘要再决定是否展开",
   "tradeoff": "窄屏需为摘要留空间",
   "behavior": "收起时仍显示当前设置值，展开后显示完整说明",
   "parameters": {
    "row": "52px"
   },
   "source": "disclosure/accordion/C05-summary/component.html",
   "spec": "disclosure/accordion/C05-summary/spec.md",
   "preview": "disclosure/accordion/C05-summary/preview.png",
   "mobilePreview": "disclosure/accordion/C05-summary/mobile.png",
   "component": "accordion",
   "family": "手风琴",
   "comparison": "disclosure/accordion/compare.png",
   "mobile": "整行可点，标题换行，展开内容沿页面滚动。",
   "aliases": [
    "手风琴",
    "accordion",
    "手风琴",
    "折叠面板",
    "手风琴菜单",
    "展开收起",
    "折叠列表",
    "FAQ"
   ]
  },
  {
   "id": "FEEDBACK-TOOLTIP-001",
   "code": "T01",
   "name": "图标气泡",
   "tags": [
    "图标",
    "深色",
    "悬停",
    "工具栏"
   ],
   "scene": "给陌生图标补充名称",
   "tradeoff": "不适合重要警告",
   "behavior": "图标保留可访问名称，焦点或悬停显示短气泡",
   "parameters": {
    "width": "128px"
   },
   "source": "feedback/tooltip/T01-label/component.html",
   "spec": "feedback/tooltip/T01-label/spec.md",
   "preview": "feedback/tooltip/T01-label/preview.png",
   "mobilePreview": "feedback/tooltip/T01-label/mobile.png",
   "component": "tooltip",
   "family": "提示浮层",
   "comparison": "feedback/tooltip/compare.png",
   "mobile": "点按或聚焦触发器显示，点空白或 Escape 收起。",
   "aliases": [
    "提示浮层",
    "tips",
    "tip",
    "tooltip",
    "气泡提示",
    "提示浮层",
    "文字提示",
    "悬停提示",
    "工具提示"
   ]
  },
  {
   "id": "FEEDBACK-TOOLTIP-002",
   "code": "T02",
   "name": "字段说明",
   "tags": [
    "字段",
    "浅色",
    "表单",
    "问号"
   ],
   "scene": "解释填写规则与用途",
   "tradeoff": "核心规则仍需常显",
   "behavior": "标签旁放说明按钮，气泡说明输入示例",
   "parameters": {
    "width": "224px"
   },
   "source": "feedback/tooltip/T02-field/component.html",
   "spec": "feedback/tooltip/T02-field/spec.md",
   "preview": "feedback/tooltip/T02-field/preview.png",
   "mobilePreview": "feedback/tooltip/T02-field/mobile.png",
   "component": "tooltip",
   "family": "提示浮层",
   "comparison": "feedback/tooltip/compare.png",
   "mobile": "点按或聚焦触发器显示，点空白或 Escape 收起。",
   "aliases": [
    "提示浮层",
    "tips",
    "tip",
    "tooltip",
    "气泡提示",
    "提示浮层",
    "文字提示",
    "悬停提示",
    "工具提示"
   ]
  },
  {
   "id": "FEEDBACK-TOOLTIP-003",
   "code": "T03",
   "name": "指标释义",
   "tags": [
    "指标",
    "解释",
    "数据分析",
    "统计"
   ],
   "scene": "解释仪表盘指标的范围",
   "tradeoff": "详细计算规则需要独立文档",
   "behavior": "指标旁显示提示，解释统计周期和去重口径",
   "parameters": {
    "width": "224px"
   },
   "source": "feedback/tooltip/T03-metric/component.html",
   "spec": "feedback/tooltip/T03-metric/spec.md",
   "preview": "feedback/tooltip/T03-metric/preview.png",
   "mobilePreview": "feedback/tooltip/T03-metric/mobile.png",
   "component": "tooltip",
   "family": "提示浮层",
   "comparison": "feedback/tooltip/compare.png",
   "mobile": "点按或聚焦触发器显示，点空白或 Escape 收起。",
   "aliases": [
    "提示浮层",
    "tips",
    "tip",
    "tooltip",
    "气泡提示",
    "提示浮层",
    "文字提示",
    "悬停提示",
    "工具提示"
   ]
  },
  {
   "id": "DATA-TABLE-001",
   "code": "D01",
   "name": "标准明细表",
   "tags": [
    "标准",
    "金额",
    "排序",
    "清单"
   ],
   "scene": "日常浏览和核对记录",
   "tradeoff": "首屏记录数量一般",
   "behavior": "按金额升降序排序，金额右对齐，保留状态文字",
   "parameters": {
    "row": "54px"
   },
   "source": "data/table/D01-standard/component.html",
   "spec": "data/table/D01-standard/spec.md",
   "preview": "data/table/D01-standard/preview.png",
   "mobilePreview": "data/table/D01-standard/mobile.png",
   "component": "table",
   "family": "数据表格",
   "comparison": "data/table/compare.png",
   "mobile": "表格区域内横向滚动，保留列名、金额和键盘操作。",
   "aliases": [
    "数据表格",
    "table",
    "数据表格",
    "表格",
    "数据清单",
    "明细表"
   ]
  },
  {
   "id": "DATA-TABLE-002",
   "code": "D02",
   "name": "紧凑斑马纹",
   "tags": [
    "紧凑",
    "密集",
    "行高",
    "斑马纹",
    "更多行"
   ],
   "scene": "连续核对多条金额",
   "tradeoff": "文字密集时需要清晰分隔",
   "behavior": "隔行浅底，支持金额排序，保留两位小数",
   "parameters": {
    "row": "44px"
   },
   "source": "data/table/D02-dense/component.html",
   "spec": "data/table/D02-dense/spec.md",
   "preview": "data/table/D02-dense/preview.png",
   "mobilePreview": "data/table/D02-dense/mobile.png",
   "component": "table",
   "family": "数据表格",
   "comparison": "data/table/compare.png",
   "mobile": "表格区域内横向滚动，保留列名、金额和键盘操作。",
   "aliases": [
    "数据表格",
    "table",
    "数据表格",
    "表格",
    "数据清单",
    "明细表"
   ]
  },
  {
   "id": "DATA-TABLE-003",
   "code": "D03",
   "name": "多选操作表",
   "tags": [
    "多选",
    "批量",
    "选择",
    "复选框"
   ],
   "scene": "多条记录一起选择和核查",
   "tradeoff": "需交代选择范围",
   "behavior": "勾选或全选本页，显示选中数量和半选状态，排序保留选择",
   "parameters": {
    "row": "54px"
   },
   "source": "data/table/D03-bulk/component.html",
   "spec": "data/table/D03-bulk/spec.md",
   "preview": "data/table/D03-bulk/preview.png",
   "mobilePreview": "data/table/D03-bulk/mobile.png",
   "component": "table",
   "family": "数据表格",
   "comparison": "data/table/compare.png",
   "mobile": "表格区域内横向滚动，保留列名、金额和键盘操作。",
   "aliases": [
    "数据表格",
    "table",
    "数据表格",
    "表格",
    "数据清单",
    "明细表"
   ]
  },
  {
   "id": "FORM-FILTER-001",
   "code": "F01",
   "name": "即时搜索",
   "tags": [
    "搜索",
    "即时",
    "查询",
    "清空",
    "即时筛选"
   ],
   "scene": "按名称快速定位记录",
   "tradeoff": "大数据量需限制请求频率",
   "behavior": "输入即过滤，忽略首尾空格与大小写，无结果可清空",
   "parameters": {
    "height": "44px"
   },
   "source": "forms/filter/F01-instant/component.html",
   "spec": "forms/filter/F01-instant/spec.md",
   "preview": "forms/filter/F01-instant/preview.png",
   "mobilePreview": "forms/filter/F01-instant/mobile.png",
   "component": "filter",
   "family": "筛选栏",
   "comparison": "forms/filter/compare.png",
   "mobile": "输入与按钮自动换行，保留清空和恢复路径。",
   "aliases": [
    "筛选栏",
    "filter",
    "filters",
    "筛选",
    "搜索栏",
    "筛选区域",
    "筛选器"
   ]
  },
  {
   "id": "FORM-FILTER-002",
   "code": "F02",
   "name": "组合条件栏",
   "tags": [
    "组合",
    "多条件",
    "状态",
    "后台"
   ],
   "scene": "先确定多个条件再查询",
   "tradeoff": "需区分草稿与已应用条件",
   "behavior": "按名称和状态取交集，提交才生效，重置恢复全部",
   "parameters": {
    "height": "44px"
   },
   "source": "forms/filter/F02-combined/component.html",
   "spec": "forms/filter/F02-combined/spec.md",
   "preview": "forms/filter/F02-combined/preview.png",
   "mobilePreview": "forms/filter/F02-combined/mobile.png",
   "component": "filter",
   "family": "筛选栏",
   "comparison": "forms/filter/compare.png",
   "mobile": "输入与按钮自动换行，保留清空和恢复路径。",
   "aliases": [
    "筛选栏",
    "filter",
    "filters",
    "筛选",
    "搜索栏",
    "筛选区域",
    "筛选器"
   ]
  },
  {
   "id": "NAV-TOPBAR-001",
   "code": "H01",
   "name": "下划线导航",
   "tags": [
    "横向",
    "线条",
    "简洁"
   ],
   "scene": "主栏目少且层级平行",
   "tradeoff": "入口过多会换行",
   "behavior": "用下划线和文字颜色标明当前栏目，切换时同步内容",
   "parameters": {
    "线宽": "3px"
   },
   "source": "navigation/topbar/H01-line/component.html",
   "spec": "navigation/topbar/H01-line/spec.md",
   "preview": "navigation/topbar/H01-line/preview.png",
   "mobilePreview": "navigation/topbar/H01-line/mobile.png",
   "component": "topbar",
   "family": "顶部导航",
   "comparison": "navigation/topbar/compare.png",
   "mobile": "窄屏保留文字，入口换行或分层，展开菜单可关闭。",
   "aliases": [
    "顶部导航",
    "顶部菜单",
    "顶栏导航",
    "顶栏",
    "顶部导航栏",
    "横向菜单",
    "水平菜单",
    "横向导航",
    "水平导航",
    "navbar",
    "topbar",
    "header"
   ]
  },
  {
   "id": "NAV-TOPBAR-002",
   "code": "H02",
   "name": "胶囊导航",
   "tags": [
    "圆角",
    "浅色",
    "分段"
   ],
   "scene": "品牌工作室和小型工具站",
   "tradeoff": "圆角高亮需额外留白",
   "behavior": "用填色胶囊突出选中项，入口保持等高",
   "parameters": {
    "圆角": "24px"
   },
   "source": "navigation/topbar/H02-pill/component.html",
   "spec": "navigation/topbar/H02-pill/spec.md",
   "preview": "navigation/topbar/H02-pill/preview.png",
   "mobilePreview": "navigation/topbar/H02-pill/mobile.png",
   "component": "topbar",
   "family": "顶部导航",
   "comparison": "navigation/topbar/compare.png",
   "mobile": "窄屏保留文字，入口换行或分层，展开菜单可关闭。",
   "aliases": [
    "顶部导航",
    "顶部菜单",
    "顶栏导航",
    "顶栏",
    "顶部导航栏",
    "横向菜单",
    "水平菜单",
    "横向导航",
    "水平导航",
    "navbar",
    "topbar",
    "header"
   ]
  },
  {
   "id": "NAV-TOPBAR-003",
   "code": "H03",
   "name": "双层导航",
   "tags": [
    "二级",
    "子菜单",
    "分层",
    "二级导航"
   ],
   "scene": "需要同时查看模块和子栏目",
   "tradeoff": "额外占用一行高度",
   "behavior": "第一行切换模块，第二行独立选择内容范围",
   "parameters": {
    "层数": "2"
   },
   "source": "navigation/topbar/H03-stack/component.html",
   "spec": "navigation/topbar/H03-stack/spec.md",
   "preview": "navigation/topbar/H03-stack/preview.png",
   "mobilePreview": "navigation/topbar/H03-stack/mobile.png",
   "component": "topbar",
   "family": "顶部导航",
   "comparison": "navigation/topbar/compare.png",
   "mobile": "窄屏保留文字，入口换行或分层，展开菜单可关闭。",
   "aliases": [
    "顶部导航",
    "顶部菜单",
    "顶栏导航",
    "顶栏",
    "顶部导航栏",
    "横向菜单",
    "水平菜单",
    "横向导航",
    "水平导航",
    "navbar",
    "topbar",
    "header"
   ]
  },
  {
   "id": "NAV-TOPBAR-004",
   "code": "H04",
   "name": "更多菜单",
   "tags": [
    "收纳",
    "下拉",
    "折叠",
    "更多导航"
   ],
   "scene": "常用入口少且有低频功能",
   "tradeoff": "隐藏项多一步点击",
   "behavior": "把低频项收在更多按钮内，支持 Escape 收起和焦点返回",
   "parameters": {
    "菜单宽": "164px"
   },
   "source": "navigation/topbar/H04-more/component.html",
   "spec": "navigation/topbar/H04-more/spec.md",
   "preview": "navigation/topbar/H04-more/preview.png",
   "mobilePreview": "navigation/topbar/H04-more/mobile.png",
   "component": "topbar",
   "family": "顶部导航",
   "comparison": "navigation/topbar/compare.png",
   "mobile": "窄屏保留文字，入口换行或分层，展开菜单可关闭。",
   "aliases": [
    "顶部导航",
    "顶部菜单",
    "顶栏导航",
    "顶栏",
    "顶部导航栏",
    "横向菜单",
    "水平菜单",
    "横向导航",
    "水平导航",
    "navbar",
    "topbar",
    "header"
   ]
  },
  {
   "id": "NAV-BOTTOM-001",
   "code": "N01",
   "name": "图文底栏",
   "tags": [
    "经典",
    "图标",
    "文字"
   ],
   "scene": "四个同级移动端模块",
   "tradeoff": "常驻占用底部空间",
   "behavior": "图标上方文字下方，当前项同时显示强调色与指示线",
   "parameters": {
    "入口": "4"
   },
   "source": "navigation/bottom/N01-label/component.html",
   "spec": "navigation/bottom/N01-label/spec.md",
   "preview": "navigation/bottom/N01-label/preview.png",
   "mobilePreview": "navigation/bottom/N01-label/mobile.png",
   "component": "bottom",
   "family": "底部导航",
   "comparison": "navigation/bottom/compare.png",
   "mobile": "固定在底部，为内容和安全区预留空间，始终保留可访问名称。",
   "aliases": [
    "底部导航",
    "底部菜单",
    "底部导航栏",
    "底栏导航",
    "底栏",
    "底部标签栏",
    "tabbar",
    "bottomnav",
    "bottomnavigation",
    "底部栏",
    "底部按钮栏"
   ]
  },
  {
   "id": "NAV-BOTTOM-002",
   "code": "N02",
   "name": "悬浮导航岛",
   "tags": [
    "悬浮",
    "深色",
    "胶囊",
    "悬浮底栏"
   ],
   "scene": "轻量作品浏览与探索",
   "tradeoff": "需要避免遮挡末尾内容",
   "behavior": "把文字与线性图标放入深色悬浮底栏，突出当前页",
   "parameters": {
    "圆角": "28px"
   },
   "source": "navigation/bottom/N02-float/component.html",
   "spec": "navigation/bottom/N02-float/spec.md",
   "preview": "navigation/bottom/N02-float/preview.png",
   "mobilePreview": "navigation/bottom/N02-float/mobile.png",
   "component": "bottom",
   "family": "底部导航",
   "comparison": "navigation/bottom/compare.png",
   "mobile": "固定在底部，为内容和安全区预留空间，始终保留可访问名称。",
   "aliases": [
    "底部导航",
    "底部菜单",
    "底部导航栏",
    "底栏导航",
    "底栏",
    "底部标签栏",
    "tabbar",
    "bottomnav",
    "bottomnavigation",
    "底部栏",
    "底部按钮栏"
   ]
  },
  {
   "id": "NAV-BOTTOM-003",
   "code": "N03",
   "name": "中央发布栏",
   "tags": [
    "发布",
    "新增",
    "中间凸起",
    "发布按钮"
   ],
   "scene": "创作工具需要突出新建操作",
   "tradeoff": "中间操作占用一个位置",
   "behavior": "中央加号打开新建对话框，取消回到触发按钮",
   "parameters": {
    "主按钮": "52px"
   },
   "source": "navigation/bottom/N03-create/component.html",
   "spec": "navigation/bottom/N03-create/spec.md",
   "preview": "navigation/bottom/N03-create/preview.png",
   "mobilePreview": "navigation/bottom/N03-create/mobile.png",
   "component": "bottom",
   "family": "底部导航",
   "comparison": "navigation/bottom/compare.png",
   "mobile": "固定在底部，为内容和安全区预留空间，始终保留可访问名称。",
   "aliases": [
    "底部导航",
    "底部菜单",
    "底部导航栏",
    "底栏导航",
    "底栏",
    "底部标签栏",
    "tabbar",
    "bottomnav",
    "bottomnavigation",
    "底部栏",
    "底部按钮栏"
   ]
  },
  {
   "id": "NAV-BOTTOM-004",
   "code": "N04",
   "name": "选中展开栏",
   "tags": [
    "伸缩",
    "选中展开",
    "紧凑",
    "伸缩底栏"
   ],
   "scene": "需要精简低频入口文案",
   "tradeoff": "图标含义必须清楚",
   "behavior": "仅为当前项展示文字与浅色胶囊，其他图标保留无障碍名称",
   "parameters": {
    "高度": "48px"
   },
   "source": "navigation/bottom/N04-active/component.html",
   "spec": "navigation/bottom/N04-active/spec.md",
   "preview": "navigation/bottom/N04-active/preview.png",
   "mobilePreview": "navigation/bottom/N04-active/mobile.png",
   "component": "bottom",
   "family": "底部导航",
   "comparison": "navigation/bottom/compare.png",
   "mobile": "固定在底部，为内容和安全区预留空间，始终保留可访问名称。",
   "aliases": [
    "底部导航",
    "底部菜单",
    "底部导航栏",
    "底栏导航",
    "底栏",
    "底部标签栏",
    "tabbar",
    "bottomnav",
    "bottomnavigation",
    "底部栏",
    "底部按钮栏"
   ]
  },
  {
   "id": "NAV-TABS-001",
   "code": "V01",
   "name": "下划线页签",
   "tags": [
    "线条",
    "极简"
   ],
   "scene": "不同任务状态之间切换",
   "tradeoff": "选中线较细",
   "behavior": "用下划线标识当前页签，方向键切换内容",
   "parameters": {
    "线宽": "3px"
   },
   "source": "navigation/tabs/V01-line/component.html",
   "spec": "navigation/tabs/V01-line/spec.md",
   "preview": "navigation/tabs/V01-line/preview.png",
   "mobilePreview": "navigation/tabs/V01-line/mobile.png",
   "component": "tabs",
   "family": "页签",
   "comparison": "navigation/tabs/compare.png",
   "mobile": "横排入口保持可点，竖排页签在小屏改为横排。",
   "aliases": [
    "页签",
    "标签页",
    "标签栏",
    "选项卡",
    "标签切换",
    "tabs",
    "tab",
    "分段控件",
    "页签切换",
    "选项页"
   ]
  },
  {
   "id": "NAV-TABS-002",
   "code": "V02",
   "name": "分段控件",
   "tags": [
    "分段",
    "segmented",
    "segmentedcontrol"
   ],
   "scene": "互斥的短标签视图",
   "tradeoff": "长标签会压缩内容",
   "behavior": "浅底容器内使用白色选中块，当前面板与页签关联",
   "parameters": {
    "内距": "4px"
   },
   "source": "navigation/tabs/V02-segment/component.html",
   "spec": "navigation/tabs/V02-segment/spec.md",
   "preview": "navigation/tabs/V02-segment/preview.png",
   "mobilePreview": "navigation/tabs/V02-segment/mobile.png",
   "component": "tabs",
   "family": "页签",
   "comparison": "navigation/tabs/compare.png",
   "mobile": "横排入口保持可点，竖排页签在小屏改为横排。",
   "aliases": [
    "页签",
    "标签页",
    "标签栏",
    "选项卡",
    "标签切换",
    "tabs",
    "tab",
    "分段控件",
    "页签切换",
    "选项页"
   ]
  },
  {
   "id": "NAV-TABS-003",
   "code": "V03",
   "name": "计数页签",
   "tags": [
    "数量",
    "徽标",
    "胶囊"
   ],
   "scene": "待处理事项和状态数量",
   "tradeoff": "计数需要与结果同步",
   "behavior": "在标签后显示真实数量，选中项使用高对比底色",
   "parameters": {
    "圆角": "22px"
   },
   "source": "navigation/tabs/V03-count/component.html",
   "spec": "navigation/tabs/V03-count/spec.md",
   "preview": "navigation/tabs/V03-count/preview.png",
   "mobilePreview": "navigation/tabs/V03-count/mobile.png",
   "component": "tabs",
   "family": "页签",
   "comparison": "navigation/tabs/compare.png",
   "mobile": "横排入口保持可点，竖排页签在小屏改为横排。",
   "aliases": [
    "页签",
    "标签页",
    "标签栏",
    "选项卡",
    "标签切换",
    "tabs",
    "tab",
    "分段控件",
    "页签切换",
    "选项页"
   ]
  },
  {
   "id": "NAV-TABS-004",
   "code": "V04",
   "name": "纵向页签",
   "tags": [
    "竖向",
    "垂直"
   ],
   "scene": "宽屏设置或多栏目工作区",
   "tradeoff": "小屏需要调整方向",
   "behavior": "左侧竖排入口配右侧内容区，方向键与布局方向同步",
   "parameters": {
    "栏宽": "120px"
   },
   "source": "navigation/tabs/V04-vertical/component.html",
   "spec": "navigation/tabs/V04-vertical/spec.md",
   "preview": "navigation/tabs/V04-vertical/preview.png",
   "mobilePreview": "navigation/tabs/V04-vertical/mobile.png",
   "component": "tabs",
   "family": "页签",
   "comparison": "navigation/tabs/compare.png",
   "mobile": "横排入口保持可点，竖排页签在小屏改为横排。",
   "aliases": [
    "页签",
    "标签页",
    "标签栏",
    "选项卡",
    "标签切换",
    "tabs",
    "tab",
    "分段控件",
    "页签切换",
    "选项页"
   ]
  },
  {
   "id": "NAV-PAGER-001",
   "code": "P01",
   "name": "数字分页",
   "tags": [
    "页码",
    "直接跳页"
   ],
   "scene": "已知总数的记录列表",
   "tradeoff": "页数多时需压缩页码",
   "behavior": "点击数字定位，突出当前页并同步记录",
   "parameters": {
    "每页": "3条"
   },
   "source": "navigation/pager/P01-number/component.html",
   "spec": "navigation/pager/P01-number/spec.md",
   "preview": "navigation/pager/P01-number/preview.png",
   "mobilePreview": "navigation/pager/P01-number/mobile.png",
   "component": "pager",
   "family": "分页",
   "comparison": "navigation/pager/compare.png",
   "mobile": "首尾边界禁用无效操作，翻页后读出当前范围。",
   "aliases": [
    "分页",
    "翻页",
    "分页器",
    "pagination",
    "pager",
    "加载更多"
   ]
  },
  {
   "id": "NAV-PAGER-002",
   "code": "P02",
   "name": "前后翻页",
   "tags": [
    "上一页",
    "下一页",
    "紧凑"
   ],
   "scene": "按顺序阅读小型清单",
   "tradeoff": "无法直接跨页",
   "behavior": "只显示前后页和当前进度，禁用越界按钮",
   "parameters": {
    "每页": "3条"
   },
   "source": "navigation/pager/P02-simple/component.html",
   "spec": "navigation/pager/P02-simple/spec.md",
   "preview": "navigation/pager/P02-simple/preview.png",
   "mobilePreview": "navigation/pager/P02-simple/mobile.png",
   "component": "pager",
   "family": "分页",
   "comparison": "navigation/pager/compare.png",
   "mobile": "首尾边界禁用无效操作，翻页后读出当前范围。",
   "aliases": [
    "分页",
    "翻页",
    "分页器",
    "pagination",
    "pager",
    "加载更多"
   ]
  },
  {
   "id": "NAV-PAGER-003",
   "code": "P03",
   "name": "输入跳页",
   "tags": [
    "跳转",
    "指定页"
   ],
   "scene": "用户知道目标页号",
   "tradeoff": "需要校验输入",
   "behavior": "校验整数页码，回车跳转，无效输入保留原页",
   "parameters": {
    "范围": "1–5"
   },
   "source": "navigation/pager/P03-jump/component.html",
   "spec": "navigation/pager/P03-jump/spec.md",
   "preview": "navigation/pager/P03-jump/preview.png",
   "mobilePreview": "navigation/pager/P03-jump/mobile.png",
   "component": "pager",
   "family": "分页",
   "comparison": "navigation/pager/compare.png",
   "mobile": "首尾边界禁用无效操作，翻页后读出当前范围。",
   "aliases": [
    "分页",
    "翻页",
    "分页器",
    "pagination",
    "pager",
    "加载更多"
   ]
  },
  {
   "id": "NAV-PAGER-004",
   "code": "P04",
   "name": "追加加载",
   "tags": [
    "加载更多",
    "连续"
   ],
   "scene": "手机浏览灵感列表",
   "tradeoff": "内容增长会拉长页面",
   "behavior": "追加下一组并保留已有记录，到末尾给出已全部加载提示",
   "parameters": {
    "批次": "3条"
   },
   "source": "navigation/pager/P04-more/component.html",
   "spec": "navigation/pager/P04-more/spec.md",
   "preview": "navigation/pager/P04-more/preview.png",
   "mobilePreview": "navigation/pager/P04-more/mobile.png",
   "component": "pager",
   "family": "分页",
   "comparison": "navigation/pager/compare.png",
   "mobile": "首尾边界禁用无效操作，翻页后读出当前范围。",
   "aliases": [
    "分页",
    "翻页",
    "分页器",
    "pagination",
    "pager",
    "加载更多"
   ]
  },
  {
   "id": "NAV-STEPS-001",
   "code": "W01",
   "name": "横向步骤条",
   "tags": [
    "连接线",
    "编号"
   ],
   "scene": "短流程需要预览完整路径",
   "tradeoff": "步骤数量受宽度限制",
   "behavior": "数字节点之间用线连接，完成节点变为勾选",
   "parameters": {
    "步骤": "3"
   },
   "source": "navigation/steps/W01-line/component.html",
   "spec": "navigation/steps/W01-line/spec.md",
   "preview": "navigation/steps/W01-line/preview.png",
   "mobilePreview": "navigation/steps/W01-line/mobile.png",
   "component": "steps",
   "family": "步骤条",
   "comparison": "navigation/steps/compare.png",
   "mobile": "允许退回已完成步骤，当前步骤用文字和进度共同标识。",
   "aliases": [
    "步骤条",
    "步骤器",
    "进度步骤",
    "stepper",
    "steps",
    "流程条"
   ]
  },
  {
   "id": "NAV-STEPS-002",
   "code": "W02",
   "name": "垂直步骤条",
   "tags": [
    "纵向",
    "侧栏"
   ],
   "scene": "表单旁持续展示流程",
   "tradeoff": "需要额外横向空间",
   "behavior": "左列显示步骤，右列显示任务，窄屏上下排列",
   "parameters": {
    "栏宽": "128px"
   },
   "source": "navigation/steps/W02-vertical/component.html",
   "spec": "navigation/steps/W02-vertical/spec.md",
   "preview": "navigation/steps/W02-vertical/preview.png",
   "mobilePreview": "navigation/steps/W02-vertical/mobile.png",
   "component": "steps",
   "family": "步骤条",
   "comparison": "navigation/steps/compare.png",
   "mobile": "允许退回已完成步骤，当前步骤用文字和进度共同标识。",
   "aliases": [
    "步骤条",
    "步骤器",
    "进度步骤",
    "stepper",
    "steps",
    "流程条"
   ]
  },
  {
   "id": "NAV-STEPS-003",
   "code": "W03",
   "name": "进度条步骤",
   "tags": [
    "紧凑",
    "进度条"
   ],
   "scene": "手机逐步配置",
   "tradeoff": "后续阶段不直接可见",
   "behavior": "展示当前步数和完成比例，保留上一步",
   "parameters": {
    "进度高": "8px"
   },
   "source": "navigation/steps/W03-bar/component.html",
   "spec": "navigation/steps/W03-bar/spec.md",
   "preview": "navigation/steps/W03-bar/preview.png",
   "mobilePreview": "navigation/steps/W03-bar/mobile.png",
   "component": "steps",
   "family": "步骤条",
   "comparison": "navigation/steps/compare.png",
   "mobile": "允许退回已完成步骤，当前步骤用文字和进度共同标识。",
   "aliases": [
    "步骤条",
    "步骤器",
    "进度步骤",
    "stepper",
    "steps",
    "流程条"
   ]
  },
  {
   "id": "NAV-STEPS-004",
   "code": "W04",
   "name": "分块步骤条",
   "tags": [
    "色块",
    "卡片"
   ],
   "scene": "依次完成创建与复核",
   "tradeoff": "较长步骤名容易换行",
   "behavior": "分块区分完成、进行和待处理，已完成块允许返回",
   "parameters": {
    "圆角": "10px"
   },
   "source": "navigation/steps/W04-block/component.html",
   "spec": "navigation/steps/W04-block/spec.md",
   "preview": "navigation/steps/W04-block/preview.png",
   "mobilePreview": "navigation/steps/W04-block/mobile.png",
   "component": "steps",
   "family": "步骤条",
   "comparison": "navigation/steps/compare.png",
   "mobile": "允许退回已完成步骤，当前步骤用文字和进度共同标识。",
   "aliases": [
    "步骤条",
    "步骤器",
    "进度步骤",
    "stepper",
    "steps",
    "流程条"
   ]
  },
  {
   "id": "ACTION-BUTTON-001",
   "code": "K01",
   "name": "主次按钮",
   "tags": [
    "主要",
    "次要",
    "取消",
    "保存"
   ],
   "scene": "表单提交及取消",
   "tradeoff": "主动作过多会分散注意力",
   "behavior": "实心主按钮配描边取消按钮，明确反馈本次操作",
   "parameters": {
    "高度": "44px"
   },
   "source": "actions/button/K01-pair/component.html",
   "spec": "actions/button/K01-pair/spec.md",
   "preview": "actions/button/K01-pair/preview.png",
   "mobilePreview": "actions/button/K01-pair/mobile.png",
   "component": "button",
   "family": "按钮",
   "comparison": "actions/button/compare.png",
   "mobile": "允许按钮组换行，移动端操作高度至少 44px。",
   "aliases": [
    "按钮",
    "操作按钮",
    "主按钮",
    "button",
    "buttons",
    "按钮组"
   ]
  },
  {
   "id": "ACTION-BUTTON-002",
   "code": "K02",
   "name": "分裂按钮",
   "tags": [
    "下拉",
    "拆分",
    "分割",
    "分割按钮"
   ],
   "scene": "常用导出格式与其他选项",
   "tradeoff": "下拉入口需要清晰标记",
   "behavior": "主按钮执行默认动作，箭头展开其他格式，Escape 收起",
   "parameters": {
    "箭头宽": "44px"
   },
   "source": "actions/button/K02-split/component.html",
   "spec": "actions/button/K02-split/spec.md",
   "preview": "actions/button/K02-split/preview.png",
   "mobilePreview": "actions/button/K02-split/mobile.png",
   "component": "button",
   "family": "按钮",
   "comparison": "actions/button/compare.png",
   "mobile": "允许按钮组换行，移动端操作高度至少 44px。",
   "aliases": [
    "按钮",
    "操作按钮",
    "主按钮",
    "button",
    "buttons",
    "按钮组"
   ]
  },
  {
   "id": "ACTION-BUTTON-003",
   "code": "K03",
   "name": "图标工具组",
   "tags": [
    "工具栏",
    "图标",
    "toggle"
   ],
   "scene": "高频编辑动作",
   "tradeoff": "图标含义可能不清",
   "behavior": "为收藏、固定和归档提供可切换的图标与名称，暴露按压状态",
   "parameters": {
    "间距": "8px"
   },
   "source": "actions/button/K03-icon/component.html",
   "spec": "actions/button/K03-icon/spec.md",
   "preview": "actions/button/K03-icon/preview.png",
   "mobilePreview": "actions/button/K03-icon/mobile.png",
   "component": "button",
   "family": "按钮",
   "comparison": "actions/button/compare.png",
   "mobile": "允许按钮组换行，移动端操作高度至少 44px。",
   "aliases": [
    "按钮",
    "操作按钮",
    "主按钮",
    "button",
    "buttons",
    "按钮组"
   ]
  },
  {
   "id": "ACTION-BUTTON-004",
   "code": "K04",
   "name": "通栏操作",
   "tags": [
    "全宽",
    "移动端",
    "胶囊"
   ],
   "scene": "移动端单一主要动作",
   "tradeoff": "不利于并列多个操作",
   "behavior": "单一通栏按钮展示动作和方向图标，执行后允许撤回",
   "parameters": {
    "圆角": "24px"
   },
   "source": "actions/button/K04-wide/component.html",
   "spec": "actions/button/K04-wide/spec.md",
   "preview": "actions/button/K04-wide/preview.png",
   "mobilePreview": "actions/button/K04-wide/mobile.png",
   "component": "button",
   "family": "按钮",
   "comparison": "actions/button/compare.png",
   "mobile": "允许按钮组换行，移动端操作高度至少 44px。",
   "aliases": [
    "按钮",
    "操作按钮",
    "主按钮",
    "button",
    "buttons",
    "按钮组"
   ]
  },
  {
   "id": "ACTION-BUTTON-005",
   "code": "K05",
   "name": "加载按钮",
   "tags": [
    "异步",
    "等待",
    "loading"
   ],
   "scene": "需要等待结果的提交操作",
   "tradeoff": "必须处理等待和失败",
   "behavior": "处理中禁用重复提交，模拟失败后保留内容并提供重试，成功后读出结果",
   "parameters": {
    "等待": "800ms"
   },
   "source": "actions/button/K05-busy/component.html",
   "spec": "actions/button/K05-busy/spec.md",
   "preview": "actions/button/K05-busy/preview.png",
   "mobilePreview": "actions/button/K05-busy/mobile.png",
   "component": "button",
   "family": "按钮",
   "comparison": "actions/button/compare.png",
   "mobile": "允许按钮组换行，移动端操作高度至少 44px。",
   "aliases": [
    "按钮",
    "操作按钮",
    "主按钮",
    "button",
    "buttons",
    "按钮组"
   ]
  },
  {
   "id": "FORM-INPUT-001",
   "code": "I01",
   "name": "即时搜索框",
   "tags": [
    "清空",
    "搜索",
    "搜索框",
    "搜索输入框"
   ],
   "scene": "本地检索少量项目",
   "tradeoff": "长列表需控制查询频率",
   "behavior": "输入时更新匹配结果，清空后恢复列表和焦点",
   "parameters": {
    "高度": "46px"
   },
   "source": "forms/input/I01-search/component.html",
   "spec": "forms/input/I01-search/spec.md",
   "preview": "forms/input/I01-search/preview.png",
   "mobilePreview": "forms/input/I01-search/mobile.png",
   "component": "input",
   "family": "输入框",
   "comparison": "forms/input/compare.png",
   "mobile": "输入文字至少 16px，错误就近显示并保留用户输入。",
   "aliases": [
    "输入框",
    "文本框",
    "输入栏",
    "文本输入",
    "input",
    "textarea",
    "搜索框"
   ]
  },
  {
   "id": "FORM-INPUT-002",
   "code": "I02",
   "name": "浮动标签框",
   "tags": [
    "浮动标签",
    "邮箱"
   ],
   "scene": "空间有限的个人设置",
   "tradeoff": "需处理空值和聚焦状态",
   "behavior": "输入或聚焦后标签上移，提交校验邮箱格式并关联错误提示",
   "parameters": {
    "高度": "58px"
   },
   "source": "forms/input/I02-float/component.html",
   "spec": "forms/input/I02-float/spec.md",
   "preview": "forms/input/I02-float/preview.png",
   "mobilePreview": "forms/input/I02-float/mobile.png",
   "component": "input",
   "family": "输入框",
   "comparison": "forms/input/compare.png",
   "mobile": "输入文字至少 16px，错误就近显示并保留用户输入。",
   "aliases": [
    "输入框",
    "文本框",
    "输入栏",
    "文本输入",
    "input",
    "textarea",
    "搜索框"
   ]
  },
  {
   "id": "FORM-INPUT-003",
   "code": "I03",
   "name": "单位输入框",
   "tags": [
    "数字",
    "金额",
    "前缀",
    "后缀"
   ],
   "scene": "预算和数量录入",
   "tradeoff": "需要明确精度范围",
   "behavior": "固定货币前后缀，限制非负金额和两位小数",
   "parameters": {
    "小数": "2位"
   },
   "source": "forms/input/I03-unit/component.html",
   "spec": "forms/input/I03-unit/spec.md",
   "preview": "forms/input/I03-unit/preview.png",
   "mobilePreview": "forms/input/I03-unit/mobile.png",
   "component": "input",
   "family": "输入框",
   "comparison": "forms/input/compare.png",
   "mobile": "输入文字至少 16px，错误就近显示并保留用户输入。",
   "aliases": [
    "输入框",
    "文本框",
    "输入栏",
    "文本输入",
    "input",
    "textarea",
    "搜索框"
   ]
  },
  {
   "id": "FORM-INPUT-004",
   "code": "I04",
   "name": "多行计数框",
   "tags": [
    "字数",
    "多行",
    "描述",
    "textarea",
    "多行输入"
   ],
   "scene": "项目简介和反馈",
   "tradeoff": "字数上限要提前可见",
   "behavior": "多行输入显示已用字符，限制长度并拒绝空白提交",
   "parameters": {
    "上限": "80字符"
   },
   "source": "forms/input/I04-text/component.html",
   "spec": "forms/input/I04-text/spec.md",
   "preview": "forms/input/I04-text/preview.png",
   "mobilePreview": "forms/input/I04-text/mobile.png",
   "component": "input",
   "family": "输入框",
   "comparison": "forms/input/compare.png",
   "mobile": "输入文字至少 16px，错误就近显示并保留用户输入。",
   "aliases": [
    "输入框",
    "文本框",
    "输入栏",
    "文本输入",
    "input",
    "textarea",
    "搜索框"
   ]
  },
  {
   "id": "FORM-CHOICE-001",
   "code": "R01",
   "name": "搜索下拉框",
   "tags": [
    "下拉",
    "搜索",
    "用户选择",
    "下拉选择",
    "下拉框",
    "下拉菜单",
    "select",
    "combobox"
   ],
   "scene": "从较长名单中选择一人",
   "tradeoff": "搜索需要处理无结果",
   "behavior": "展开搜索列表，按名称筛选，支持方向键、回车与 Escape",
   "parameters": {
    "选项高": "44px"
   },
   "source": "forms/choice/R01-select/component.html",
   "spec": "forms/choice/R01-select/spec.md",
   "preview": "forms/choice/R01-select/preview.png",
   "mobilePreview": "forms/choice/R01-select/mobile.png",
   "component": "choice",
   "family": "选择器",
   "comparison": "forms/choice/compare.png",
   "mobile": "整行可点，允许键盘选择，当前结果始终可见。",
   "aliases": [
    "选择器",
    "下拉选择",
    "单选框",
    "单选",
    "多选框",
    "复选框",
    "多选",
    "下拉框",
    "下拉菜单",
    "select",
    "radio",
    "checkbox",
    "combobox"
   ]
  },
  {
   "id": "FORM-CHOICE-002",
   "code": "R02",
   "name": "卡片单选",
   "tags": [
    "单选",
    "单选框",
    "方案",
    "radio"
   ],
   "scene": "互斥选项需要描述",
   "tradeoff": "占用空间较多",
   "behavior": "单选卡同时展示名称和说明，整卡可点击",
   "parameters": {
    "圆角": "12px"
   },
   "source": "forms/choice/R02-radio/component.html",
   "spec": "forms/choice/R02-radio/spec.md",
   "preview": "forms/choice/R02-radio/preview.png",
   "mobilePreview": "forms/choice/R02-radio/mobile.png",
   "component": "choice",
   "family": "选择器",
   "comparison": "forms/choice/compare.png",
   "mobile": "整行可点，允许键盘选择，当前结果始终可见。",
   "aliases": [
    "选择器",
    "下拉选择",
    "单选框",
    "单选",
    "多选框",
    "复选框",
    "多选",
    "下拉框",
    "下拉菜单",
    "select",
    "radio",
    "checkbox",
    "combobox"
   ]
  },
  {
   "id": "FORM-CHOICE-003",
   "code": "R03",
   "name": "复选列表",
   "tags": [
    "复选框",
    "全选",
    "多选框",
    "checkbox"
   ],
   "scene": "批量选择文件权限",
   "tradeoff": "需维护部分选中态",
   "behavior": "提供全选、部分选中和清空状态，汇总已选数量",
   "parameters": {
    "行高": "46px"
   },
   "source": "forms/choice/R03-check/component.html",
   "spec": "forms/choice/R03-check/spec.md",
   "preview": "forms/choice/R03-check/preview.png",
   "mobilePreview": "forms/choice/R03-check/mobile.png",
   "component": "choice",
   "family": "选择器",
   "comparison": "forms/choice/compare.png",
   "mobile": "整行可点，允许键盘选择，当前结果始终可见。",
   "aliases": [
    "选择器",
    "下拉选择",
    "单选框",
    "单选",
    "多选框",
    "复选框",
    "多选",
    "下拉框",
    "下拉菜单",
    "select",
    "radio",
    "checkbox",
    "combobox"
   ]
  },
  {
   "id": "FORM-CHOICE-004",
   "code": "R04",
   "name": "多选标签",
   "tags": [
    "标签多选",
    "标签",
    "筛选",
    "多选标签"
   ],
   "scene": "选择多个短关键词",
   "tradeoff": "标签过多会换行",
   "behavior": "点按标签切换选择并高亮，可一键清空",
   "parameters": {
    "圆角": "24px"
   },
   "source": "forms/choice/R04-chips/component.html",
   "spec": "forms/choice/R04-chips/spec.md",
   "preview": "forms/choice/R04-chips/preview.png",
   "mobilePreview": "forms/choice/R04-chips/mobile.png",
   "component": "choice",
   "family": "选择器",
   "comparison": "forms/choice/compare.png",
   "mobile": "整行可点，允许键盘选择，当前结果始终可见。",
   "aliases": [
    "选择器",
    "下拉选择",
    "单选框",
    "单选",
    "多选框",
    "复选框",
    "多选",
    "下拉框",
    "下拉菜单",
    "select",
    "radio",
    "checkbox",
    "combobox"
   ]
  },
  {
   "id": "FORM-SWITCH-001",
   "code": "J01",
   "name": "设置开关组",
   "tags": [
    "偏好",
    "独立"
   ],
   "scene": "多项独立通知偏好",
   "tradeoff": "每项需要清楚的含义",
   "behavior": "每个开关独立控制一种偏好并实时汇总",
   "parameters": {
    "轨道宽": "44px"
   },
   "source": "forms/switch/J01-basic/component.html",
   "spec": "forms/switch/J01-basic/spec.md",
   "preview": "forms/switch/J01-basic/preview.png",
   "mobilePreview": "forms/switch/J01-basic/mobile.png",
   "component": "switch",
   "family": "开关",
   "comparison": "forms/switch/compare.png",
   "mobile": "点击标签即可切换，开关有明确的开关状态和可访问名称。",
   "aliases": [
    "开关",
    "切换开关",
    "开关组",
    "toggle",
    "switch",
    "偏好设置"
   ]
  },
  {
   "id": "FORM-SWITCH-002",
   "code": "J02",
   "name": "主从开关",
   "tags": [
    "联动",
    "禁用"
   ],
   "scene": "统一启用或暂停多类通知",
   "tradeoff": "关闭时需解释从属状态",
   "behavior": "关闭总开关时禁用子项，重新开启恢复之前选择",
   "parameters": {
    "子项": "2"
   },
   "source": "forms/switch/J02-master/component.html",
   "spec": "forms/switch/J02-master/spec.md",
   "preview": "forms/switch/J02-master/preview.png",
   "mobilePreview": "forms/switch/J02-master/mobile.png",
   "component": "switch",
   "family": "开关",
   "comparison": "forms/switch/compare.png",
   "mobile": "点击标签即可切换，开关有明确的开关状态和可访问名称。",
   "aliases": [
    "开关",
    "切换开关",
    "开关组",
    "toggle",
    "switch",
    "偏好设置"
   ]
  },
  {
   "id": "FORM-SWITCH-003",
   "code": "J03",
   "name": "文字开关",
   "tags": [
    "状态",
    "文字",
    "明确"
   ],
   "scene": "需要显式开关文字的设置",
   "tradeoff": "占用横向空间",
   "behavior": "同时显示文字与滑块，切换更新当前状态说明",
   "parameters": {
    "轨道宽": "68px"
   },
   "source": "forms/switch/J03-binary/component.html",
   "spec": "forms/switch/J03-binary/spec.md",
   "preview": "forms/switch/J03-binary/preview.png",
   "mobilePreview": "forms/switch/J03-binary/mobile.png",
   "component": "switch",
   "family": "开关",
   "comparison": "forms/switch/compare.png",
   "mobile": "点击标签即可切换，开关有明确的开关状态和可访问名称。",
   "aliases": [
    "开关",
    "切换开关",
    "开关组",
    "toggle",
    "switch",
    "偏好设置"
   ]
  },
  {
   "id": "FORM-SWITCH-004",
   "code": "J04",
   "name": "异步开关",
   "tags": [
    "失败",
    "回滚",
    "重试",
    "开关回滚"
   ],
   "scene": "需要远端保存的设置",
   "tradeoff": "必须告知保存失败",
   "behavior": "切换后锁定并模拟保存，首次失败恢复原值，重试后成功",
   "parameters": {
    "等待": "700ms"
   },
   "source": "forms/switch/J04-async/component.html",
   "spec": "forms/switch/J04-async/spec.md",
   "preview": "forms/switch/J04-async/preview.png",
   "mobilePreview": "forms/switch/J04-async/mobile.png",
   "component": "switch",
   "family": "开关",
   "comparison": "forms/switch/compare.png",
   "mobile": "点击标签即可切换，开关有明确的开关状态和可访问名称。",
   "aliases": [
    "开关",
    "切换开关",
    "开关组",
    "toggle",
    "switch",
    "偏好设置"
   ]
  },
  {
   "id": "FORM-CALENDAR-001",
   "code": "Y01",
   "name": "单日日历",
   "tags": [
    "单日",
    "日历"
   ],
   "scene": "确定交付日期",
   "tradeoff": "日期格在窄屏较紧凑",
   "behavior": "切换月份并选择一天，保留上次已选日期",
   "parameters": {
    "列数": "7"
   },
   "source": "forms/calendar/Y01-date/component.html",
   "spec": "forms/calendar/Y01-date/spec.md",
   "preview": "forms/calendar/Y01-date/preview.png",
   "mobilePreview": "forms/calendar/Y01-date/mobile.png",
   "component": "calendar",
   "family": "日期选择",
   "comparison": "forms/calendar/compare.png",
   "mobile": "日历随屏幕压缩，选中日期以文字复述，可跨月操作。",
   "aliases": [
    "日期选择",
    "日期",
    "日期选择器",
    "日历",
    "日期范围",
    "月份",
    "calendar",
    "datepicker"
   ]
  },
  {
   "id": "FORM-CALENDAR-002",
   "code": "Y02",
   "name": "区间日历",
   "tags": [
    "区间",
    "起止",
    "日期范围",
    "daterange"
   ],
   "scene": "指定活动和统计起止日",
   "tradeoff": "需要明确第几次点击",
   "behavior": "第一下选起点，第二下选终点，逆序时自动排序并高亮区间",
   "parameters": {
    "端点": "2"
   },
   "source": "forms/calendar/Y02-range/component.html",
   "spec": "forms/calendar/Y02-range/spec.md",
   "preview": "forms/calendar/Y02-range/preview.png",
   "mobilePreview": "forms/calendar/Y02-range/mobile.png",
   "component": "calendar",
   "family": "日期选择",
   "comparison": "forms/calendar/compare.png",
   "mobile": "日历随屏幕压缩，选中日期以文字复述，可跨月操作。",
   "aliases": [
    "日期选择",
    "日期",
    "日期选择器",
    "日历",
    "日期范围",
    "月份",
    "calendar",
    "datepicker"
   ]
  },
  {
   "id": "FORM-CALENDAR-003",
   "code": "Y03",
   "name": "月份选择器",
   "tags": [
    "月份",
    "年月",
    "月份选择"
   ],
   "scene": "月度分析报表",
   "tradeoff": "无法精确到日",
   "behavior": "按年翻页，选择月份并高亮年份和月份",
   "parameters": {
    "月份": "12"
   },
   "source": "forms/calendar/Y03-month/component.html",
   "spec": "forms/calendar/Y03-month/spec.md",
   "preview": "forms/calendar/Y03-month/preview.png",
   "mobilePreview": "forms/calendar/Y03-month/mobile.png",
   "component": "calendar",
   "family": "日期选择",
   "comparison": "forms/calendar/compare.png",
   "mobile": "日历随屏幕压缩，选中日期以文字复述，可跨月操作。",
   "aliases": [
    "日期选择",
    "日期",
    "日期选择器",
    "日历",
    "日期范围",
    "月份",
    "calendar",
    "datepicker"
   ]
  },
  {
   "id": "FORM-CALENDAR-004",
   "code": "Y04",
   "name": "快捷日期范围",
   "tags": [
    "最近",
    "快捷",
    "近七天"
   ],
   "scene": "常见统计时间窗口",
   "tradeoff": "自定义范围需要额外控件",
   "behavior": "按演示基准日计算近七天、近三十天、本月或上月的闭区间",
   "parameters": {
    "预设": "4"
   },
   "source": "forms/calendar/Y04-quick/component.html",
   "spec": "forms/calendar/Y04-quick/spec.md",
   "preview": "forms/calendar/Y04-quick/preview.png",
   "mobilePreview": "forms/calendar/Y04-quick/mobile.png",
   "component": "calendar",
   "family": "日期选择",
   "comparison": "forms/calendar/compare.png",
   "mobile": "日历随屏幕压缩，选中日期以文字复述，可跨月操作。",
   "aliases": [
    "日期选择",
    "日期",
    "日期选择器",
    "日历",
    "日期范围",
    "月份",
    "calendar",
    "datepicker"
   ]
  },
  {
   "id": "FORM-UPLOAD-001",
   "code": "U01",
   "name": "拖放上传区",
   "tags": [
    "拖拽",
    "拖放",
    "拖拽上传",
    "拖放上传"
   ],
   "scene": "桌面批量添加图片",
   "tradeoff": "手机需要替代入口",
   "behavior": "支持点选或拖入 PNG、JPEG，验证大小并列出文件",
   "parameters": {
    "上限": "5MB/个"
   },
   "source": "forms/upload/U01-drop/component.html",
   "spec": "forms/upload/U01-drop/spec.md",
   "preview": "forms/upload/U01-drop/preview.png",
   "mobilePreview": "forms/upload/U01-drop/mobile.png",
   "component": "upload",
   "family": "文件上传",
   "comparison": "forms/upload/compare.png",
   "mobile": "手机支持点击选择，校验失败时可重新选择或移除文件。",
   "aliases": [
    "文件上传",
    "上传",
    "上传文件",
    "附件",
    "拖拽上传",
    "图片上传",
    "upload",
    "uploader"
   ]
  },
  {
   "id": "FORM-UPLOAD-002",
   "code": "U02",
   "name": "图片预览上传",
   "tags": [
    "头像",
    "缩略图",
    "预览",
    "图片上传",
    "封面上传"
   ],
   "scene": "上传封面或头像",
   "tradeoff": "预览需释放临时资源",
   "behavior": "校验图片类型和尺寸上限，展示本地缩略图并支持替换",
   "parameters": {
    "上限": "5MB"
   },
   "source": "forms/upload/U02-image/component.html",
   "spec": "forms/upload/U02-image/spec.md",
   "preview": "forms/upload/U02-image/preview.png",
   "mobilePreview": "forms/upload/U02-image/mobile.png",
   "component": "upload",
   "family": "文件上传",
   "comparison": "forms/upload/compare.png",
   "mobile": "手机支持点击选择，校验失败时可重新选择或移除文件。",
   "aliases": [
    "文件上传",
    "上传",
    "上传文件",
    "附件",
    "拖拽上传",
    "图片上传",
    "upload",
    "uploader"
   ]
  },
  {
   "id": "FORM-UPLOAD-003",
   "code": "U03",
   "name": "附件队列",
   "tags": [
    "批量",
    "列表",
    "多文件",
    "多文件上传"
   ],
   "scene": "整理多份文档",
   "tradeoff": "同名文件需要区分",
   "behavior": "选择多个 PDF 或 TXT，按名称和大小去重，逐项移除",
   "parameters": {
    "上限": "5MB/个"
   },
   "source": "forms/upload/U03-list/component.html",
   "spec": "forms/upload/U03-list/spec.md",
   "preview": "forms/upload/U03-list/preview.png",
   "mobilePreview": "forms/upload/U03-list/mobile.png",
   "component": "upload",
   "family": "文件上传",
   "comparison": "forms/upload/compare.png",
   "mobile": "手机支持点击选择，校验失败时可重新选择或移除文件。",
   "aliases": [
    "文件上传",
    "上传",
    "上传文件",
    "附件",
    "拖拽上传",
    "图片上传",
    "upload",
    "uploader"
   ]
  },
  {
   "id": "FORM-UPLOAD-004",
   "code": "U04",
   "name": "单行附件",
   "tags": [
    "紧凑",
    "替换"
   ],
   "scene": "表单仅需一个附件",
   "tradeoff": "长名称需要换行",
   "behavior": "显示单份 PDF 的名称和大小，校验失败保留原附件",
   "parameters": {
    "上限": "5MB"
   },
   "source": "forms/upload/U04-compact/component.html",
   "spec": "forms/upload/U04-compact/spec.md",
   "preview": "forms/upload/U04-compact/preview.png",
   "mobilePreview": "forms/upload/U04-compact/mobile.png",
   "component": "upload",
   "family": "文件上传",
   "comparison": "forms/upload/compare.png",
   "mobile": "手机支持点击选择，校验失败时可重新选择或移除文件。",
   "aliases": [
    "文件上传",
    "上传",
    "上传文件",
    "附件",
    "拖拽上传",
    "图片上传",
    "upload",
    "uploader"
   ]
  },
  {
   "id": "FEEDBACK-NOTICE-001",
   "code": "X01",
   "name": "成功轻提示",
   "tags": [
    "toast",
    "成功",
    "轻提示"
   ],
   "scene": "保存成功后的非阻塞反馈",
   "tradeoff": "不适合重要错误",
   "behavior": "显示状态消息，可关闭并再次触发，减少动效时保持静态",
   "parameters": {
    "圆角": "24px"
   },
   "source": "feedback/notice/X01-toast/component.html",
   "spec": "feedback/notice/X01-toast/spec.md",
   "preview": "feedback/notice/X01-toast/preview.png",
   "mobilePreview": "feedback/notice/X01-toast/mobile.png",
   "component": "notice",
   "family": "消息提示",
   "comparison": "feedback/notice/compare.png",
   "mobile": "不遮挡主要操作，可手动关闭，重要消息不自动消失。",
   "aliases": [
    "消息提示",
    "轻提示",
    "消息条",
    "通知",
    "消息通知",
    "toast",
    "snackbar",
    "alert",
    "横幅",
    "警告提示",
    "通知提示"
   ]
  },
  {
   "id": "FEEDBACK-NOTICE-002",
   "code": "X02",
   "name": "撤销消息条",
   "tags": [
    "snackbar",
    "撤销",
    "底部",
    "消息条"
   ],
   "scene": "归档操作后恢复记录",
   "tradeoff": "需要真实可撤销逻辑",
   "behavior": "归档后展示撤销入口，点击恢复条目并反馈",
   "parameters": {
    "位置": "底部"
   },
   "source": "feedback/notice/X02-undo/component.html",
   "spec": "feedback/notice/X02-undo/spec.md",
   "preview": "feedback/notice/X02-undo/preview.png",
   "mobilePreview": "feedback/notice/X02-undo/mobile.png",
   "component": "notice",
   "family": "消息提示",
   "comparison": "feedback/notice/compare.png",
   "mobile": "不遮挡主要操作，可手动关闭，重要消息不自动消失。",
   "aliases": [
    "消息提示",
    "轻提示",
    "消息条",
    "通知",
    "消息通知",
    "toast",
    "snackbar",
    "alert",
    "横幅",
    "警告提示",
    "通知提示"
   ]
  },
  {
   "id": "FEEDBACK-NOTICE-003",
   "code": "X03",
   "name": "常驻警告条",
   "tags": [
    "alert",
    "警告",
    "横幅",
    "警告提示"
   ],
   "scene": "网络不可用时提示重试",
   "tradeoff": "占用常驻页面空间",
   "behavior": "显式说明保存受阻，点击重试模拟恢复并清除警告",
   "parameters": {
    "位置": "内容上方"
   },
   "source": "feedback/notice/X03-banner/component.html",
   "spec": "feedback/notice/X03-banner/spec.md",
   "preview": "feedback/notice/X03-banner/preview.png",
   "mobilePreview": "feedback/notice/X03-banner/mobile.png",
   "component": "notice",
   "family": "消息提示",
   "comparison": "feedback/notice/compare.png",
   "mobile": "不遮挡主要操作，可手动关闭，重要消息不自动消失。",
   "aliases": [
    "消息提示",
    "轻提示",
    "消息条",
    "通知",
    "消息通知",
    "toast",
    "snackbar",
    "alert",
    "横幅",
    "警告提示",
    "通知提示"
   ]
  },
  {
   "id": "FEEDBACK-NOTICE-004",
   "code": "X04",
   "name": "通知卡片",
   "tags": [
    "通知",
    "提醒",
    "详情"
   ],
   "scene": "协作邀请和评论通知",
   "tradeoff": "密集通知容易遮挡",
   "behavior": "展示消息来源和摘要，支持标记已读与关闭",
   "parameters": {
    "最大宽": "364px"
   },
   "source": "feedback/notice/X04-panel/component.html",
   "spec": "feedback/notice/X04-panel/spec.md",
   "preview": "feedback/notice/X04-panel/preview.png",
   "mobilePreview": "feedback/notice/X04-panel/mobile.png",
   "component": "notice",
   "family": "消息提示",
   "comparison": "feedback/notice/compare.png",
   "mobile": "不遮挡主要操作，可手动关闭，重要消息不自动消失。",
   "aliases": [
    "消息提示",
    "轻提示",
    "消息条",
    "通知",
    "消息通知",
    "toast",
    "snackbar",
    "alert",
    "横幅",
    "警告提示",
    "通知提示"
   ]
  },
  {
   "id": "FEEDBACK-EMPTY-001",
   "code": "E01",
   "name": "首次创建",
   "tags": [
    "新手",
    "首次",
    "无数据"
   ],
   "scene": "首次打开空工作区",
   "tradeoff": "不要放入过多说明",
   "behavior": "给出第一步创建入口，创建后显示新条目与撤回入口",
   "parameters": {
    "图标": "64px"
   },
   "source": "feedback/empty/E01-new/component.html",
   "spec": "feedback/empty/E01-new/spec.md",
   "preview": "feedback/empty/E01-new/preview.png",
   "mobilePreview": "feedback/empty/E01-new/mobile.png",
   "component": "empty",
   "family": "空状态",
   "comparison": "feedback/empty/compare.png",
   "mobile": "保留清晰原因和首选恢复操作，避免空白屏幕。",
   "aliases": [
    "空状态",
    "空白页",
    "空页面",
    "暂无数据",
    "无结果",
    "错误页",
    "缺省页",
    "empty",
    "empty state"
   ]
  },
  {
   "id": "FEEDBACK-EMPTY-002",
   "code": "E02",
   "name": "搜索无结果",
   "tags": [
    "无结果",
    "清除"
   ],
   "scene": "筛选后列表为空",
   "tradeoff": "不要误报为没有数据",
   "behavior": "保留原查询，清除后恢复已有记录",
   "parameters": {
    "图标": "64px"
   },
   "source": "feedback/empty/E02-search/component.html",
   "spec": "feedback/empty/E02-search/spec.md",
   "preview": "feedback/empty/E02-search/preview.png",
   "mobilePreview": "feedback/empty/E02-search/mobile.png",
   "component": "empty",
   "family": "空状态",
   "comparison": "feedback/empty/compare.png",
   "mobile": "保留清晰原因和首选恢复操作，避免空白屏幕。",
   "aliases": [
    "空状态",
    "空白页",
    "空页面",
    "暂无数据",
    "无结果",
    "错误页",
    "缺省页",
    "empty",
    "empty state"
   ]
  },
  {
   "id": "FEEDBACK-EMPTY-003",
   "code": "E03",
   "name": "访问受限",
   "tags": [
    "权限",
    "无权限"
   ],
   "scene": "当前用户无查看权限",
   "tradeoff": "不能泄露受限内容",
   "behavior": "说明权限不足，发起模拟申请后显示等待状态",
   "parameters": {
    "图标": "64px"
   },
   "source": "feedback/empty/E03-access/component.html",
   "spec": "feedback/empty/E03-access/spec.md",
   "preview": "feedback/empty/E03-access/preview.png",
   "mobilePreview": "feedback/empty/E03-access/mobile.png",
   "component": "empty",
   "family": "空状态",
   "comparison": "feedback/empty/compare.png",
   "mobile": "保留清晰原因和首选恢复操作，避免空白屏幕。",
   "aliases": [
    "空状态",
    "空白页",
    "空页面",
    "暂无数据",
    "无结果",
    "错误页",
    "缺省页",
    "empty",
    "empty state"
   ]
  },
  {
   "id": "FEEDBACK-EMPTY-004",
   "code": "E04",
   "name": "断网恢复",
   "tags": [
    "离线",
    "网络",
    "错误"
   ],
   "scene": "连接异常无法读取",
   "tradeoff": "需要区分网络与无记录",
   "behavior": "给出重试和本地示例恢复结果，恢复后允许再次模拟",
   "parameters": {
    "图标": "64px"
   },
   "source": "feedback/empty/E04-offline/component.html",
   "spec": "feedback/empty/E04-offline/spec.md",
   "preview": "feedback/empty/E04-offline/preview.png",
   "mobilePreview": "feedback/empty/E04-offline/mobile.png",
   "component": "empty",
   "family": "空状态",
   "comparison": "feedback/empty/compare.png",
   "mobile": "保留清晰原因和首选恢复操作，避免空白屏幕。",
   "aliases": [
    "空状态",
    "空白页",
    "空页面",
    "暂无数据",
    "无结果",
    "错误页",
    "缺省页",
    "empty",
    "empty state"
   ]
  },
  {
   "id": "FEEDBACK-LOADING-001",
   "code": "G01",
   "name": "列表骨架屏",
   "tags": [
    "骨架",
    "占位",
    "骨架屏",
    "skeleton"
   ],
   "scene": "数据结构已知的加载等待",
   "tradeoff": "占位需要匹配真实布局",
   "behavior": "用三行占位模拟加载，完成后替换为同结构内容",
   "parameters": {
    "行数": "3"
   },
   "source": "feedback/loading/G01-skeleton/component.html",
   "spec": "feedback/loading/G01-skeleton/spec.md",
   "preview": "feedback/loading/G01-skeleton/preview.png",
   "mobilePreview": "feedback/loading/G01-skeleton/mobile.png",
   "component": "loading",
   "family": "加载状态",
   "comparison": "feedback/loading/compare.png",
   "mobile": "提供文字反馈和重试入口，适配减少动态效果偏好。",
   "aliases": [
    "加载状态",
    "加载",
    "加载中",
    "等待状态",
    "骨架屏",
    "进度条",
    "loading",
    "skeleton",
    "spinner"
   ]
  },
  {
   "id": "FEEDBACK-LOADING-002",
   "code": "G02",
   "name": "环形等待",
   "tags": [
    "旋转",
    "spinner",
    "旋转加载"
   ],
   "scene": "耗时未知的短暂等待",
   "tradeoff": "无法表达剩余时间",
   "behavior": "加载环搭配状态文案，可取消并重新开始",
   "parameters": {
    "直径": "48px"
   },
   "source": "feedback/loading/G02-spin/component.html",
   "spec": "feedback/loading/G02-spin/spec.md",
   "preview": "feedback/loading/G02-spin/preview.png",
   "mobilePreview": "feedback/loading/G02-spin/mobile.png",
   "component": "loading",
   "family": "加载状态",
   "comparison": "feedback/loading/compare.png",
   "mobile": "提供文字反馈和重试入口，适配减少动态效果偏好。",
   "aliases": [
    "加载状态",
    "加载",
    "加载中",
    "等待状态",
    "骨架屏",
    "进度条",
    "loading",
    "skeleton",
    "spinner"
   ]
  },
  {
   "id": "FEEDBACK-LOADING-003",
   "code": "G03",
   "name": "可取消进度条",
   "tags": [
    "进度条",
    "百分比"
   ],
   "scene": "已知处理进度的长任务",
   "tradeoff": "不应编造实际进度",
   "behavior": "逐步更新模拟进度，取消停止计时，重试从头开始",
   "parameters": {
    "高度": "10px"
   },
   "source": "feedback/loading/G03-progress/component.html",
   "spec": "feedback/loading/G03-progress/spec.md",
   "preview": "feedback/loading/G03-progress/preview.png",
   "mobilePreview": "feedback/loading/G03-progress/mobile.png",
   "component": "loading",
   "family": "加载状态",
   "comparison": "feedback/loading/compare.png",
   "mobile": "提供文字反馈和重试入口，适配减少动态效果偏好。",
   "aliases": [
    "加载状态",
    "加载",
    "加载中",
    "等待状态",
    "骨架屏",
    "进度条",
    "loading",
    "skeleton",
    "spinner"
   ]
  },
  {
   "id": "FEEDBACK-LOADING-004",
   "code": "G04",
   "name": "局部刷新",
   "tags": [
    "局部",
    "刷新"
   ],
   "scene": "旧数据仍可参考",
   "tradeoff": "需要标明数据是否最新",
   "behavior": "保留旧列表并标明刷新状态，完成后更新显示值",
   "parameters": {
    "行数": "3"
   },
   "source": "feedback/loading/G04-inline/component.html",
   "spec": "feedback/loading/G04-inline/spec.md",
   "preview": "feedback/loading/G04-inline/preview.png",
   "mobilePreview": "feedback/loading/G04-inline/mobile.png",
   "component": "loading",
   "family": "加载状态",
   "comparison": "feedback/loading/compare.png",
   "mobile": "提供文字反馈和重试入口，适配减少动态效果偏好。",
   "aliases": [
    "加载状态",
    "加载",
    "加载中",
    "等待状态",
    "骨架屏",
    "进度条",
    "loading",
    "skeleton",
    "spinner"
   ]
  },
  {
   "id": "DATA-CARD-001",
   "code": "O01",
   "name": "作品封面卡",
   "tags": [
    "图片",
    "作品",
    "收藏",
    "作品卡"
   ],
   "scene": "作品集和素材浏览",
   "tradeoff": "大图占用较多空间",
   "behavior": "显示抽象封面、分类和标题，收藏可再次取消",
   "parameters": {
    "封面高": "162px"
   },
   "source": "data/card/O01-cover/component.html",
   "spec": "data/card/O01-cover/spec.md",
   "preview": "data/card/O01-cover/preview.png",
   "mobilePreview": "data/card/O01-cover/mobile.png",
   "component": "card",
   "family": "卡片",
   "comparison": "data/card/compare.png",
   "mobile": "卡片内容自适应，主要动作与次要动作分别可触达。",
   "aliases": [
    "卡片",
    "卡片列表",
    "信息卡",
    "指标卡",
    "作品卡",
    "项目卡",
    "card",
    "cards"
   ]
  },
  {
   "id": "DATA-CARD-002",
   "code": "O02",
   "name": "项目进度卡",
   "tags": [
    "进度",
    "项目",
    "项目卡"
   ],
   "scene": "跟踪交付情况",
   "tradeoff": "完成数需要同步更新",
   "behavior": "显示进度条和完成比例，完成下一项时同步剩余任务",
   "parameters": {
    "总数": "12"
   },
   "source": "data/card/O02-project/component.html",
   "spec": "data/card/O02-project/spec.md",
   "preview": "data/card/O02-project/preview.png",
   "mobilePreview": "data/card/O02-project/mobile.png",
   "component": "card",
   "family": "卡片",
   "comparison": "data/card/compare.png",
   "mobile": "卡片内容自适应，主要动作与次要动作分别可触达。",
   "aliases": [
    "卡片",
    "卡片列表",
    "信息卡",
    "指标卡",
    "作品卡",
    "项目卡",
    "card",
    "cards"
   ]
  },
  {
   "id": "DATA-CARD-003",
   "code": "O03",
   "name": "指标趋势卡",
   "tags": [
    "指标",
    "KPI",
    "趋势",
    "指标卡",
    "趋势卡"
   ],
   "scene": "关注关键交付数量",
   "tradeoff": "小图不适合精确读数",
   "behavior": "切换周期时同步汇总数和小趋势图，并提供文字摘要",
   "parameters": {
    "周期": "2"
   },
   "source": "data/card/O03-metric/component.html",
   "spec": "data/card/O03-metric/spec.md",
   "preview": "data/card/O03-metric/preview.png",
   "mobilePreview": "data/card/O03-metric/mobile.png",
   "component": "card",
   "family": "卡片",
   "comparison": "data/card/compare.png",
   "mobile": "卡片内容自适应，主要动作与次要动作分别可触达。",
   "aliases": [
    "卡片",
    "卡片列表",
    "信息卡",
    "指标卡",
    "作品卡",
    "项目卡",
    "card",
    "cards"
   ]
  },
  {
   "id": "DATA-CARD-004",
   "code": "O04",
   "name": "成员名片",
   "tags": [
    "成员",
    "用户",
    "个人资料",
    "用户卡"
   ],
   "scene": "团队成员概览",
   "tradeoff": "额外信息需要展开",
   "behavior": "展示头像缩写和角色，展开或收起协作信息",
   "parameters": {
    "头像": "56px"
   },
   "source": "data/card/O04-profile/component.html",
   "spec": "data/card/O04-profile/spec.md",
   "preview": "data/card/O04-profile/preview.png",
   "mobilePreview": "data/card/O04-profile/mobile.png",
   "component": "card",
   "family": "卡片",
   "comparison": "data/card/compare.png",
   "mobile": "卡片内容自适应，主要动作与次要动作分别可触达。",
   "aliases": [
    "卡片",
    "卡片列表",
    "信息卡",
    "指标卡",
    "作品卡",
    "项目卡",
    "card",
    "cards"
   ]
  },
  {
   "id": "DATA-CHART-001",
   "code": "Q01",
   "name": "趋势折线图",
   "tags": [
    "折线图",
    "趋势",
    "linechart"
   ],
   "scene": "观察连续月份变化",
   "tradeoff": "不适合展示占比",
   "behavior": "按月绘制折线和数据点，切换年份并同步摘要和数据表",
   "parameters": {
    "月份": "6"
   },
   "source": "data/chart/Q01-line/component.html",
   "spec": "data/chart/Q01-line/spec.md",
   "preview": "data/chart/Q01-line/preview.png",
   "mobilePreview": "data/chart/Q01-line/mobile.png",
   "component": "chart",
   "family": "图表",
   "comparison": "data/chart/compare.png",
   "mobile": "窄屏保持文字可读，提供可展开的原始数据。",
   "aliases": [
    "图表",
    "数据可视化",
    "数据图表",
    "折线图",
    "柱状图",
    "环形图",
    "饼图",
    "条形图",
    "chart",
    "charts"
   ]
  },
  {
   "id": "DATA-CHART-002",
   "code": "Q02",
   "name": "分组柱状图",
   "tags": [
    "柱状图",
    "分组",
    "对比",
    "barchart"
   ],
   "scene": "比较计划与交付",
   "tradeoff": "分组太多会拥挤",
   "behavior": "并列实际与目标柱，零基线，图例与明细同步",
   "parameters": {
    "系列": "2"
   },
   "source": "data/chart/Q02-bar/component.html",
   "spec": "data/chart/Q02-bar/spec.md",
   "preview": "data/chart/Q02-bar/preview.png",
   "mobilePreview": "data/chart/Q02-bar/mobile.png",
   "component": "chart",
   "family": "图表",
   "comparison": "data/chart/compare.png",
   "mobile": "窄屏保持文字可读，提供可展开的原始数据。",
   "aliases": [
    "图表",
    "数据可视化",
    "数据图表",
    "折线图",
    "柱状图",
    "环形图",
    "饼图",
    "条形图",
    "chart",
    "charts"
   ]
  },
  {
   "id": "DATA-CHART-003",
   "code": "Q03",
   "name": "占比环形图",
   "tags": [
    "饼图",
    "环形图",
    "份额",
    "donutchart"
   ],
   "scene": "展示类别构成",
   "tradeoff": "接近的比例难区分",
   "behavior": "环中心展示总数，图例同时标明类别、数量和占比",
   "parameters": {
    "类别": "4"
   },
   "source": "data/chart/Q03-ring/component.html",
   "spec": "data/chart/Q03-ring/spec.md",
   "preview": "data/chart/Q03-ring/preview.png",
   "mobilePreview": "data/chart/Q03-ring/mobile.png",
   "component": "chart",
   "family": "图表",
   "comparison": "data/chart/compare.png",
   "mobile": "窄屏保持文字可读，提供可展开的原始数据。",
   "aliases": [
    "图表",
    "数据可视化",
    "数据图表",
    "折线图",
    "柱状图",
    "环形图",
    "饼图",
    "条形图",
    "chart",
    "charts"
   ]
  },
  {
   "id": "DATA-CHART-004",
   "code": "Q04",
   "name": "横向排名图",
   "tags": [
    "条形图",
    "排名",
    "横向",
    "条形排名"
   ],
   "scene": "比较不同类别的规模",
   "tradeoff": "排序可能打乱原有次序",
   "behavior": "按数量降序排列横向条，显示类别和准确数值",
   "parameters": {
    "类别": "4"
   },
   "source": "data/chart/Q04-rank/component.html",
   "spec": "data/chart/Q04-rank/spec.md",
   "preview": "data/chart/Q04-rank/preview.png",
   "mobilePreview": "data/chart/Q04-rank/mobile.png",
   "component": "chart",
   "family": "图表",
   "comparison": "data/chart/compare.png",
   "mobile": "窄屏保持文字可读，提供可展开的原始数据。",
   "aliases": [
    "图表",
    "数据可视化",
    "数据图表",
    "折线图",
    "柱状图",
    "环形图",
    "饼图",
    "条形图",
    "chart",
    "charts"
   ]
  },
  {
   "id": "DATA-TIMELINE-001",
   "code": "Z01",
   "name": "事件时间轴",
   "tags": [
    "操作日志",
    "事件"
   ],
   "scene": "查看项目历史操作",
   "tradeoff": "长记录需要筛选",
   "behavior": "按时间展示操作者和事件，支持正序和倒序",
   "parameters": {
    "节点": "3"
   },
   "source": "data/timeline/Z01-line/component.html",
   "spec": "data/timeline/Z01-line/spec.md",
   "preview": "data/timeline/Z01-line/preview.png",
   "mobilePreview": "data/timeline/Z01-line/mobile.png",
   "component": "timeline",
   "family": "时间线",
   "comparison": "data/timeline/compare.png",
   "mobile": "压缩时间标签和连接线，展开详情时保持当前顺序。",
   "aliases": [
    "时间线",
    "时间轴",
    "动态记录",
    "操作日志",
    "时间线",
    "timeline",
    "历程"
   ]
  },
  {
   "id": "DATA-TIMELINE-002",
   "code": "Z02",
   "name": "交付追踪",
   "tags": [
    "状态",
    "物流",
    "进度"
   ],
   "scene": "追踪当前处理环节",
   "tradeoff": "已完成和未来节点需区分",
   "behavior": "区分已完成、当前和等待状态，推进时更新当前位置",
   "parameters": {
    "节点": "3"
   },
   "source": "data/timeline/Z02-status/component.html",
   "spec": "data/timeline/Z02-status/spec.md",
   "preview": "data/timeline/Z02-status/preview.png",
   "mobilePreview": "data/timeline/Z02-status/mobile.png",
   "component": "timeline",
   "family": "时间线",
   "comparison": "data/timeline/compare.png",
   "mobile": "压缩时间标签和连接线，展开详情时保持当前顺序。",
   "aliases": [
    "时间线",
    "时间轴",
    "动态记录",
    "操作日志",
    "时间线",
    "timeline",
    "历程"
   ]
  },
  {
   "id": "DATA-TIMELINE-003",
   "code": "Z03",
   "name": "版本历史",
   "tags": [
    "版本",
    "变更"
   ],
   "scene": "查看设计稿改动",
   "tradeoff": "详情较长需要折叠",
   "behavior": "展示版本号与说明，点击展开本次改动",
   "parameters": {
    "版本": "3"
   },
   "source": "data/timeline/Z03-version/component.html",
   "spec": "data/timeline/Z03-version/spec.md",
   "preview": "data/timeline/Z03-version/preview.png",
   "mobilePreview": "data/timeline/Z03-version/mobile.png",
   "component": "timeline",
   "family": "时间线",
   "comparison": "data/timeline/compare.png",
   "mobile": "压缩时间标签和连接线，展开详情时保持当前顺序。",
   "aliases": [
    "时间线",
    "时间轴",
    "动态记录",
    "操作日志",
    "时间线",
    "timeline",
    "历程"
   ]
  },
  {
   "id": "DATA-TIMELINE-004",
   "code": "Z04",
   "name": "按日分组",
   "tags": [
    "分组",
    "动态"
   ],
   "scene": "多天协作动态",
   "tradeoff": "折叠时要保留事件数",
   "behavior": "按日期分段展示事件，独立收起和展开日期组",
   "parameters": {
    "日期组": "2"
   },
   "source": "data/timeline/Z04-group/component.html",
   "spec": "data/timeline/Z04-group/spec.md",
   "preview": "data/timeline/Z04-group/preview.png",
   "mobilePreview": "data/timeline/Z04-group/mobile.png",
   "component": "timeline",
   "family": "时间线",
   "comparison": "data/timeline/compare.png",
   "mobile": "压缩时间标签和连接线，展开详情时保持当前顺序。",
   "aliases": [
    "时间线",
    "时间轴",
    "动态记录",
    "操作日志",
    "时间线",
    "timeline",
    "历程"
   ]
  }
 ]
};
