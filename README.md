# Riot Analysis Platform

一个基于 AI 的英雄联盟比赛分析和回顾工具，使用 AWS Bedrock 和 Riot Games API 提供深度游戏洞察。

## 🚀 功能特性

- **实时比赛分析**: 获取英雄联盟比赛的即时洞察
- **AI 驱动的建议**: 利用 AWS Bedrock 提供智能游戏建议
- **性能追踪**: 通过详细统计监控你的进步
- **团队分析**: 理解团队动态和协调模式
- **策略洞察**: 基于比赛数据发现最优策略
- **分享与比较**: 与朋友分享分析结果并比较表现

## 🏗️ 项目架构

### 前端 (Next.js 14)
- **TypeScript** 类型安全
- **Tailwind CSS** 样式框架
- **React Query** 数据获取
- **Recharts** 数据可视化

### 后端 (Node.js + Express)
- **TypeScript** 类型安全
- **AWS Bedrock** AI 洞察
- **Redis** 缓存
- **DynamoDB** 数据存储

### 基础设施
- **Docker** 容器化
- **Terraform** AWS 基础设施
- **GitHub Actions** CI/CD
- **AWS ECS** 容器编排

## 📁 项目结构

```
riot-analysis/
├── README.md                  # 项目说明
├── docker-compose.yml         # 本地开发环境
├── .env.example              # 环境变量示例
├── apps/
│   ├── frontend/              # Next.js 前端应用
│   │   ├── src/
│   │   │   ├── app/          # App Router 页面
│   │   │   ├── components/   # UI 组件
│   │   │   ├── lib/          # 工具函数
│   │   │   └── types/        # TypeScript 类型
│   │   └── Dockerfile
│   └── backend/               # Node.js 后端服务
│       ├── src/
│       │   ├── agents/       # AI Agent (BedrockAgent)
│       │   ├── services/     # 业务服务
│       │   ├── models/       # 数据模型
│       │   ├── utils/        # 工具函数
│       │   └── server.ts     # 服务入口
│       └── Dockerfile
├── infrastructure/            # 基础设施配置
│   ├── terraform/            # Terraform IaC
│   ├── nginx/               # Nginx 配置
│   └── docker/              # Docker 配置
├── .github/
│   └── workflows/           # CI/CD 流水线
└── docs/                    # 项目文档
    ├── api.md
    ├── deployment.md
    └── architecture.md
```

## 🛠️ 快速开始



## 许可证

MIT License