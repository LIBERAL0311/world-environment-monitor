# Global Environmental Monitor

面向竞赛展示的全球环境监测平台（Environmental Competition Edition）。

## 项目定位
- 专注环境监测：空气质量、温度、自然事件、山火、天气预警、气候异常。
- 强调节能减排与绿色发展：电厂排放源 + 清洁能源占比。
- 支持中英文切换，适配课堂/路演/评审现场演示。

## 核心模块

### 1) Real-time Environment / 近实时环境状态
- Air Quality（真实数据主路径 + 模拟回退）
- Temperature (2m)（真实数据）
- Natural Events（复用）
- Wildfires（复用）
- Weather Alerts（复用）
- Climate Anomalies（复用）

### 2) Emissions & Sources / 排放与来源
- Power Plants（静态样本数据，演示稳定）

### 3) Energy & Transition / 能源与转型
- Clean Energy Share（静态样本数据，演示稳定）

### 4) Dashboard / 环境仪表盘
- Environmental Overview
- Monitoring Status
- Data Coverage
- Layer Health
- Source Status

## 数据状态说明
| 模块 | 类型 | 说明 |
|---|---|---|
| 空气质量 | Real + Fallback | Open-Meteo 主路径，失败自动回退模拟站点 |
| 2米气温 | Real | Open-Meteo |
| 自然事件/山火/天气/气候 | Reused | 复用原有稳定加载链路 |
| 电厂排放源 | Bundled | 静态样本，演示稳定 |
| 清洁能源占比 | Bundled | 静态样本，演示稳定 |

## 运行方式

### 本地开发
```bash
npm install
npm run dev
```

### 构建
```bash
npm run build
```

## 部署（Vercel）
- Framework: Vite
- Build Command: `npm run build`
- Output Directory: `dist`
- 推荐环境变量：`VITE_VARIANT=full`

## 判题演示建议 URL
```text
/?layers=airQualitySites,temperature,powerPlants,cleanEnergyShare,natural,fires,weather,climate&timeRange=7d&view=asia&zoom=2.15&lat=30&lon=110
```

## 对外说明（2~3分钟）
1. 先切换语言（EN/中文）
2. 展示空气质量与温度弹窗
3. 展示电厂排放源与清洁能源占比
4. 用下方状态卡总结“监测现状 + 转型信号”

## 后续开发接口保留说明
- 已保留复用的实时数据 API 接口与数据加载框架。
- 已保留后续接入新实时数据源/官方源适配器的扩展入口。
- 已保留后续接入 App / 微信小程序所需的前端状态与接口组织结构。
- 3D 地图效果与相关数据链路保持可用。

## 已知限制
- 部分层为静态样本数据，主要用于演示稳定性。
- 外部数据源可用性受网络与上游服务影响。
