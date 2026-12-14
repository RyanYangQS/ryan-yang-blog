// 个人展示信息统一维护于此，首页、技能页和简历页共同引用。
export const profile = {
  "name": "杨青松",
  "englishName": "Ryan Yang",
  "title": "全栈开发工程师",
  "direction": "企业应用与AI辅助研发",
  "experience": "10年",
  "summary": "10年软件研发与项目交付经验，拥有海康威视、菜鸟、挖财项目经历。擅长企业业务系统、研发协作与数据可视化，持续实践AI编程Agent和Python全栈开发。",
  "email": "13067915779@163.com",
  "phone": "13067915779",
  "location": "杭州",
  "targetCities": "杭州、上海",
  "availability": "随时到岗",
  "blog": "https://blog.yangqingsong.top",
  "stock": "https://stock.yangqingsong.top/",
  "resumePdf": "/downloads/yang-qing-song.pdf",
  "resumeMarkdown": "/downloads/yang-qing-song.md",
  "updatedAt": "2026-12-14"
};

export const experience = [
  {
    "id": 1,
    "company": "华东勘测设计研究院—数智工程研究院",
    "position": "全栈开发",
    "period": "2025.01 - 至今",
    "description": "承担智能建设平台和决策支持系统研发，覆盖需求分析、核心开发、接口联调与交付支持。",
    "technologies": [
      "Vue 2/3",
      "业务流程",
      "接口联调"
    ]
  },
  {
    "id": 2,
    "company": "智研社（个人工作室）",
    "position": "技术顾问",
    "period": "2024.06 - 2024.12",
    "description": "提供技术方案、核心功能开发和维护支持，参与研发团队组建、培训与项目协作。",
    "technologies": [
      "技术方案",
      "团队培养",
      "项目交付"
    ]
  },
  {
    "id": 3,
    "company": "浙江中吾科技有限公司",
    "position": "研发组长",
    "period": "2022.08 - 2024.03",
    "description": "负责一道迈ERP及SSO、PDA、H5应用建设，承担任务分配、人员招聘与新人培养。",
    "technologies": [
      "ERP",
      "SSO",
      "PDA / H5"
    ]
  },
  {
    "id": 4,
    "company": "挖财网络技术有限公司",
    "position": "高级前端开发工程师",
    "period": "2020.12 - 2022.06",
    "description": "担任AMX项目Owner及墨子调试工具PM，推进需求评审、功能研发与低代码流程建设。",
    "technologies": [
      "React",
      "Node.js",
      "低代码"
    ]
  },
  {
    "id": 5,
    "company": "杭州菜鸟供应链管理有限公司",
    "position": "高级前端开发工程师 P6+",
    "period": "2020.07 - 2020.11",
    "description": "参与裹裹寄件业务，完成营销坑位、埋点及脚手架升级，支持双十一活动。",
    "technologies": [
      "React",
      "埋点",
      "工程化"
    ]
  },
  {
    "id": 6,
    "company": "杭州海康威视系统技术有限公司",
    "position": "前端开发工程师／项目经理",
    "period": "2016.12 - 2020.04",
    "description": "参与交通与公安可视化项目，在可视天津等项目承担核心开发及技术协调。",
    "technologies": [
      "Vue",
      "ECharts",
      "地图 / AR / VR"
    ]
  }
];

export const projects = [
  {
    "id": 1,
    "name": "StockLab 行情数据分析与策略复盘平台",
    "role": "个人项目，AI辅助全栈实践",
    "period": "2026.12 - 至今",
    "technologies": [
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "SQLite",
      "Nginx"
    ],
    "description": "提供行情筛选、图表分析、自选管理与策略复盘功能。",
    "highlights": [
      {
        "label": "应用开发",
        "text": "使用AI辅助实现筛选、行情、自选及复盘功能，完成接口开发、图表展示与交互联调。"
      },
      {
        "label": "账号与数据",
        "text": "实现用户鉴权与个人配置持久化，按用户隔离自选及策略数据；建立同步、回补和健康检查流程。"
      },
      {
        "label": "部署运行",
        "text": "使用Nginx、HTTPS与systemd部署服务，配置定时任务和异常邮件告警，支持持续维护与故障排查。"
      }
    ],
    "url": "https://stock.yangqingsong.top/"
  },
  {
    "id": 2,
    "name": "卡拉水电站智能建设平台与决策支持系统",
    "role": "核心业务研发、系统建设与技术协调",
    "period": "2025.01 - 至今",
    "technologies": [
      "Vue 2/3",
      "凤翎UI",
      "Element Plus",
      "ECharts",
      "地图/BIM"
    ],
    "description": "覆盖质量、进度、投资、安全与指挥调度等工程管理场景。",
    "highlights": [
      {
        "label": "系统建设",
        "text": "负责决策支持系统从0到1搭建与主要专题开发，并向智能建设平台迁移功能；建设阶段为2025.06 - 2025.09。"
      },
      {
        "label": "文件归集",
        "text": "改造工程量、计算书及安全培训等模块，完善多选、异步状态回显与失败原因展示。"
      },
      {
        "label": "报表与流程",
        "text": "开发温控周月报、历史版本和Word编辑相关流程，配合接口适配，处理动态表头及审批状态问题。"
      }
    ],
    "url": null
  },
  {
    "id": 3,
    "name": "坪上智慧工地人员定位与考勤管理",
    "role": "业务开发与接口联调",
    "period": "2026.11 - 至今",
    "technologies": [
      "Vue 2",
      "Vuex",
      "地图展示",
      "ECharts"
    ],
    "description": "面向人员与车辆定位、考勤设备及打卡记录的业务管理。",
    "highlights": [
      {
        "label": "定位管理",
        "text": "围绕台账、统计、详情和异常记录完成相关真实接口联调，并完善轮询刷新、权限控制与错误重试。"
      },
      {
        "label": "考勤联动",
        "text": "实现考勤筛选、人员弹窗、轨迹回溯、日历和趋势图联动。"
      },
      {
        "label": "质量验证",
        "text": "结合行为测试、静态检查及测试环境构建验证改动，持续配合真实设备、打卡数据和多角色场景验收。"
      }
    ],
    "url": null
  },
  {
    "id": 4,
    "name": "一道迈ERP及多端业务应用",
    "role": "核心应用建设、研发协作与团队培养",
    "period": "2022.08 - 2024.03",
    "technologies": [
      "企业级Web应用",
      "SSO",
      "业务组件库",
      "PDA",
      "H5"
    ],
    "description": "服务工贸一体跨境电商企业，覆盖产品、销售、财务、运营及仓储业务。",
    "highlights": [
      {
        "label": "核心业务",
        "text": "负责Web应用从0到1搭建，推进产品、销售、财务、运营及仓库等主要模块开发。"
      },
      {
        "label": "通用能力",
        "text": "建设SSO权限管理应用与业务组件库，支持多模块共享能力及持续迭代。"
      },
      {
        "label": "多端与协作",
        "text": "开发PDA与公众号H5应用，支持一线业务操作；承担任务分配、招聘与新人培养。"
      }
    ],
    "url": null
  },
  {
    "id": 5,
    "name": "墨子低代码物料调试工具与AMX资产管理平台",
    "role": "调试工具PM／主要开发者，AMX项目Owner",
    "period": "2021.10 - 2022.06",
    "technologies": [
      "React",
      "Node.js",
      "墨子低代码平台"
    ],
    "description": "围绕低代码物料开发效率与资产管理业务，推进工具和应用建设。",
    "highlights": [
      {
        "label": "调试工具",
        "text": "以Node.js本地Service串联物料、数据源与编辑器，动态更新打包物料，让开发者在线调试并验证修改。"
      },
      {
        "label": "流程改善",
        "text": "减少物料重复打包、部署和验证步骤，串联开发调试链路。"
      },
      {
        "label": "业务交付",
        "text": "推进AMX需求评审、任务拆解与功能研发，梳理业务流程和标准文档，培养新成员。"
      }
    ],
    "url": null
  },
  {
    "id": 6,
    "name": "可视天津与联合实验室等可视化项目",
    "role": "核心开发、技术协调与项目交付",
    "period": "2018.05 - 2020.04",
    "technologies": [
      "Vue",
      "ECharts",
      "地图引擎",
      "AR/VR内部组件"
    ],
    "description": "面向公安与交通场景的数据可视化及现场展示项目。",
    "highlights": [
      {
        "label": "方案与交付",
        "text": "参与调研、技术评审、开发联调及现场交付，在可视天津等项目承担技术协调职责。"
      },
      {
        "label": "业务实现",
        "text": "参与地图轨迹、数据沙盘和AR/VR展示等功能，支持市局项目与演示场景。"
      }
    ],
    "url": null
  }
];

export const education = [
  {
    "school": "燕山大学里仁学院",
    "major": "电子科学与技术",
    "degree": "全日制本科",
    "period": "2012.09 - 2016.06"
  }
];

export const skillCategories = [
  {
    "id": "web",
    "icon": "Code",
    "title": "Web应用开发",
    "skills": [
      "TypeScript",
      "Vue 2/3",
      "React",
      "HTML / CSS"
    ],
    "description": "企业系统、复杂表单、审批流程、权限与数据可视化。",
    "practice": "卡拉、坪上、ERP及金融业务系统",
    "color": "from-blue-500 to-cyan-500"
  },
  {
    "id": "backend",
    "icon": "Database",
    "title": "服务端与数据库",
    "skills": [
      "Python",
      "FastAPI",
      "Node.js",
      "SQL / SQLite"
    ],
    "description": "AI辅助全栈实践，覆盖业务接口、参数校验、鉴权与持久化。",
    "practice": "StockLab后端与墨子本地Service",
    "color": "from-green-500 to-emerald-500"
  },
  {
    "id": "agent",
    "icon": "Zap",
    "title": "AI与Agent研发实践",
    "skills": [
      "Codex",
      "Cursor",
      "AGENTS.md",
      "Skills"
    ],
    "description": "组织项目上下文和任务约束，辅助需求拆解、开发与结果验证。",
    "practice": "个人项目及企业业务研发工作流",
    "color": "from-purple-500 to-pink-500"
  },
  {
    "id": "delivery",
    "icon": "Globe",
    "title": "部署与运行维护",
    "skills": [
      "Linux",
      "Nginx / HTTPS",
      "systemd",
      "Vercel"
    ],
    "description": "服务部署、定时任务、数据健康检查与异常告警。",
    "practice": "StockLab在线服务与个人博客",
    "color": "from-indigo-500 to-blue-500"
  },
  {
    "id": "engineering",
    "icon": "Shield",
    "title": "工程化与质量",
    "skills": [
      "Git",
      "Webpack / Vite",
      "Lint / 构建",
      "行为回归"
    ],
    "description": "业务组件复用、接口联调、边界处理与交付验证。",
    "practice": "低代码工具链与多项目持续迭代",
    "color": "from-amber-500 to-orange-500"
  },
  {
    "id": "team",
    "icon": "Users",
    "title": "研发协作与交付",
    "skills": [
      "需求分析",
      "技术方案",
      "任务拆解",
      "招聘培养"
    ],
    "description": "承担项目Owner及技术协调职责，推动需求、开发和验证衔接。",
    "practice": "AMX、ERP与工程数字化项目",
    "color": "from-teal-500 to-cyan-500"
  }
];

export const capabilities = [
  {
    "number": "10年",
    "label": "研发与交付",
    "description": "从2016年起持续参与软件项目"
  },
  {
    "number": "企业应用",
    "label": "长期业务积累",
    "description": "工程数字化、ERP、金融与低代码"
  },
  {
    "number": "全栈实践",
    "label": "从界面到服务",
    "description": "Web、Python接口、数据与部署"
  },
  {
    "number": "AI辅助研发",
    "label": "持续工程实践",
    "description": "任务拆解、代码实现与回归验证"
  }
];

export const heroSlides = [
  {
    "title": "全栈开发工程师",
    "subtitle": "杨青松 / Ryan Yang，10年研发与交付经验",
    "description": "从业务界面、服务接口到数据处理与部署，交付能够持续运行的企业应用。",
    "image": "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1600&q=80",
    "color": "from-blue-600 to-cyan-800"
  },
  {
    "title": "AI与Agent研发实践",
    "subtitle": "用项目上下文和验证流程组织研发",
    "description": "结合Codex、Cursor与可复用Skills，辅助需求拆解、代码实现、问题排查和交付验证。",
    "image": "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=80",
    "color": "from-indigo-600 to-blue-800"
  },
  {
    "title": "StockLab 全栈作品",
    "subtitle": "React / FastAPI / SQLite / Linux",
    "description": "已上线的行情数据分析与策略复盘平台，展示从Web交互、账号与数据到部署维护的完整实践。",
    "image": "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1600&q=80",
    "color": "from-teal-700 to-blue-800"
  }
];
