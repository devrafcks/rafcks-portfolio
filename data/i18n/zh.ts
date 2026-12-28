import type { ContentText } from "./types";

/**
 * 简体中文长内容。列表顺序与 data/ 中的葡萄牙语文件一致。
 * 图片的替代文本不在这里翻译，沿用英文版。
 */
export const zh: ContentText = {
  projects: {
    "nlw-agents": {
      summary:
        "在 Rocketseat 的 NLW Agents 活动中做的游戏攻略助手：选择游戏，询问策略、配装或技巧，Gemini 的回答会直接显示在页面上。已部署在 GitHub Pages。",
      points: [
        "纯 HTML、CSS 和 JavaScript 前端，没有后端：浏览器通过 fetch 和 async/await 直接调用 Gemini API。",
        "下拉列表提供 10 款游戏，从 Valorant、艾尔登法环到空洞骑士和 Undertale。",
        "提示词是结构化的：要求回答不超过 500 个字符、不要寒暄，不确定时回答“不知道”，而不是编造。",
        "调用 gemini-2.0-flash 模型时开启了 Google 搜索，并把当天日期写进提示词，让回答贴合当前版本。",
        "你使用自己的 Gemini API 密钥，在表单里输入，Markdown 格式的回答会用 showdown.js 转成 HTML。",
      ],
    },
    unibyte: {
      summary:
        "文本转进制工具：输入文本，就能看到每个字符的 ASCII 十进制、8 位二进制、十六进制和八进制，也可以把二进制转换回文本。已部署在 Vercel。",
      points: [
        "每个字符都会转成 ASCII 码、8 位二进制、十六进制和八进制，使用 charCodeAt 以及 2、16、8 进制的 toString。",
        "反向转换接受每个字符 8 位、以空格分隔的二进制，并返回文本。",
        "一键复制二进制结果，结果会逐字符打字般显示出来。",
        "深色和浅色两种主题，用按钮切换。",
        "信息卡片讲解二进制、Unicode、文本处理和编码。只用 HTML、CSS 和 JavaScript 完成，没有使用框架。",
      ],
    },
    "starwars-api-jwt": {
      summary:
        "用 Node.js 和 Express 写的 REST API：支持 JWT 注册和登录，并通过令牌保护对 SWAPI 角色的查询。带有 Swagger 交互式文档和 Jest 自动化测试。在本地运行。",
      points: [
        "注册与登录：密码以 bcrypt 哈希保存，登录后返回有效期 1 小时的 JWT。",
        "GET /starwars/character/:id 只有在请求头带令牌时才会响应：没有令牌返回 401，令牌无效返回 403。",
        "服务从 SWAPI（swapi.dev）获取角色，响应里还带有令牌中的用户信息。",
        "/api-docs 提供 Swagger UI，包含三个路由，可用 Authorize 按钮填入 Bearer 令牌来测试。",
        "代码按路由、控制器、服务和中间件分层，使用 ES Modules，并有 Jest 和 Supertest 测试。用户保存在内存中，没有数据库。",
      ],
    },
    "express-pg-api": {
      summary:
        "用 Node.js、Express 和 PostgreSQL 写的用户 REST API：完整的增删改查、Joi 输入校验和统一的错误响应。数据库按 Docker 容器运行来设计。在本地运行。",
      points: [
        "在 /api/user 提供增删改查：创建、列表、按 id 查询、更新和删除。",
        "POST 和 PUT 使用 Joi 校验：名称至少 3 个字符、邮箱格式有效，不符合时返回 400 和错误信息。",
        "通过 pg 连接池执行参数化查询，users 表在启动时创建（自增 id、唯一邮箱和 created_at）。",
        "响应格式统一（status、message 和 data），用户不存在返回 404，并有统一的错误中间件。",
        "用 dotenv 通过环境变量配置，启用 CORS，并按 README 所述使用 Docker 容器里的 PostgreSQL。",
      ],
    },
    "gerenciador-de-assinaturas": {
      summary:
        "用 Python 写的命令行系统，用来管理每月订阅，是在 Python Week 2025 上做的。你可以添加、支付和删除订阅，查看每月总额，并生成最近 12 个月的支出图表。数据用 SQLModel 存在 SQLite 中。",
      points: [
        "终端菜单有六个选项：添加、删除、查看总金额、查看最近 12 个月的支出、支付和退出。",
        "保存订阅前会校验日期（dd/mm/aaaa）和金额（Decimal）。",
        "当月付款不会重复：同一年月已有付款时，系统会提示并且不再记录。",
        "用 SQLModel 定义 Subscription 和 Payments 两张表，以外键关联，保存在 SQLite 数据库中。删除订阅时，它的付款记录也会一起删除。",
        "用 matplotlib 画出每月支付总额的折线图，代码分为模型、服务和界面。",
      ],
    },
    "diario-de-momentos": {
      summary:
        "用Django做的个人日记：记录每天的片段，标记当时和谁在一起，并用Chart.js图表追踪写作习惯。已部署在PythonAnywhere，带有演示数据和浅色、深色主题。",
      points: [
        "Diário de Momentos最初是一个Django项目，后来重新设计：蓝紫色调、带网格和渐变的背景、使用波浪图片的卡片，以及Tabler Icons图标。它在手机和桌面上都能使用，浅色和深色主题会跟随系统，也可以在菜单里切换。",
        "仪表盘显示记录总数、本月记录数、人数和标签数，按月统计记录的柱状图，按人分布的环形图（均由Chart.js绘制），以及最近的记录。",
        "每条记录包含标题、正文、自由标签（会提示已用过的标签）和当时在场的人。列表以卡片形式呈现，支持按标题或正文搜索、按标签和人物筛选，并每页显示6条。",
        "人物：可以添加（照片可选）并统计相关的片段数；点击某个人就会筛出他的记录。按天查看会汇总某个日期写下的所有内容，并可在确认后删除当天的记录。每个操作都会给出成功或错误提示。",
        "使用Python和Django 5.1、SQLite、Django模板和Tailwind CSS构建，静态文件由WhiteNoise处理。自定义命令seed_demo会用10位虚构人物和分布在过去一年的48条记录填充日记，线上站点展示的就是这些数据，托管在PythonAnywhere的免费套餐上。",
      ],
    },
    "api-nlw-connect": {
      summary:
        "来自Rocketseat NLW Connect的推荐API，使用Node.js和TypeScript：带Zod和Swagger的Fastify、通过Drizzle访问的PostgreSQL，以及用于排行榜和点击计数的Redis。每个人报名后会得到邀请链接，有人通过它加入时排名就会上升。",
      points: [
        "这个API是在Rocketseat的NLW Connect（Node.js）活动中做的，实现了一个推荐计划：用户报名活动后获得邀请链接，可以查看点击数、已接受的邀请和排行榜名次。",
        "一共六条路由：用于报名的POST /subscriptions（推荐人的id为可选）、统计点击并重定向到前端的GET /invites/:subscriberId，以及四个查询：GET /ranking，和/subscribers/:subscriberId/ranking下每位参与者的点击数、邀请数与名次。",
        "报名信息存放在PostgreSQL，表由Drizzle ORM定义和查询，邮箱唯一：重复报名会返回同一个id。经常变化的数据交给Redis：用sorted set保存每位推荐人的积分，用hash保存每个链接的点击数。",
        "Fastify使用Zod作为校验器和序列化器：同一份schema既校验请求体、定义响应，又生成/docs上的交互式Swagger文档。同时启用了CORS，方便前端访问API。",
        "PostgreSQL和Redis通过Docker Compose启动。开发时用tsx运行代码，用tsup构建，项目还配置了Biome。",
        "为了制作这些图片，我在本地用真实的PostgreSQL和Redis运行了这个API：Swagger文档、curl调用以及Redis和数据库的状态都是真实的，数据为虚构。这个API没有线上版本。",
      ],
    },
    "eye-controlled-mouse": {
      summary:
        "用Python实现的眼控鼠标：摄像头通过MediaPipe追踪虹膜，OpenCV绘制关键点，PyAutoGUI移动光标。眨眼即模拟点击。",
      points: [
        "这个项目展示了只用一个网络摄像头和计算机视觉，就能不动手地操作电脑。它只有一个脚本main.py，约55行。",
        "摄像头的每一帧都会先镜像并转成RGB，再由开启了虹膜精细化的MediaPipe Face Mesh返回人脸关键点。474到477号是虹膜关键点，OpenCV会把这些点画在窗口的画面上。",
        "虹膜位置会乘以屏幕尺寸和速度系数，限制在屏幕边缘内，并与上一个点取平均来平滑，然后由PyAutoGUI移动光标。speed_factor（2.0）和smoothing_factor（0.5）位于文件顶部。",
        "点击来自眨眼：代码测量左眼眼睑两个点（关键点145和159）之间的垂直距离，低于0.008时PyAutoGUI就点击，并暂停一秒避免重复。",
        "依赖只有OpenCV、MediaPipe和PyAutoGUI，需要Python 3.6或更高版本。由于项目直接作用于摄像头和光标，这里的图片展示的是代码、参数和流程，而不是界面截图。",
      ],
    },
    coachup: {
      summary:
        "面向健身房和私人教练的多租户SaaS：每家都有自己品牌的训练应用，无需应用商店即可安装在Android和iPhone上。按学员人数定价，支持Pix或银行卡付款，并提供7天免费试用。我是联合创始人兼CTO，搭建了整个系统。",
      points: [
        "CoachUp是一款多租户SaaS：每家健身房或私人教练都有自己的训练应用，拥有专属名称、颜色、Logo和网址，学员无需经过应用商店，直接以PWA形式安装在Android或iPhone上。登录支持Google、密码或邮件链接，同一个账号可以管理多个空间。",
        "在控制台中，“今日待办”页面列出需要处理的事项，旁边是KPI、训练图表、显示高峰时段的参与度热力图，以及每位教练的学员数量。",
        "学员：通过链接或WhatsApp邀请，支持A、B、C轮换的计划编辑器和现成计划，训练历史，符合LGPD并含PAR-Q的健康问卷，身体测量，带有过期链接的私有文件，以及分店管理。",
        "内容与互动：训练模板和带视频的动作库（由管理员审核），还有公告栏、挑战赛和积分排行榜。",
        "学员应用：休息计时器、负重记录、浅色和深色主题、无障碍选项、手机通知提醒，以及保存在设备上、没有信号也能打开的训练页面。",
        "品牌与计费：颜色、Logo、二维码和用于推广的公开页面，多位教练和分店，以及订阅管理。套餐按活跃学员人数划分（每月R$ 39,90至R$ 299,90），通过AbacatePay集成，用Pix或银行卡付款，提供7天免费试用、优惠券和推荐链接。",
        "平台管理后台：MRR、ARR、每账户平均收入（ARPA）、流失率、试用转付费转化率、套餐、优惠券和动作库审核，可选开启2FA。",
        "自2026年10月起，我担任CoachUp的联合创始人兼CTO，搭建了整个系统，从学员应用到平台管理后台和计费。产品已在orgcoachup.com.br上线。截图均来自演示账号，数据为虚构。",
      ],
    },
    t2: {
      summary:
        "T2 Educação 官网，这是一所备考 CPA、CPRO-R、CPRO-I、CFP 和 ANCORD 等金融认证的学校。我把机构站、博客和免费资料中心从 Framer 和 WordPress 迁到 Next.js 16 和 React，并使用自有设计系统 Midas UI：21 个主要页面，超过 110 个已收录 URL。",
      points: [
        "T2 帮助从业者备考 CPA、CPRO-R、CPRO-I、CFP 和 ANCORD 等金融市场认证。网站需要加载快、在 Google 上排名靠前，并把访客从第一屏一路带到报名。此前，机构站、博客和免费资料中心依赖 Framer 和 WordPress。",
        "我用 Next.js 16（App Router）、React 19、Tailwind CSS 4 和自有设计系统 Midas UI 把整站重建了一遍。首页有带讲师的首屏、展示每门课程方案和价格的轮播、分三步讲清楚的学习方法、15 天保障、常见问题和支持模块。",
        "每项认证都有自己的销售页，包含掌握内容的步骤、方案和价格。此外还有市场视野课程、含全部课程的订阅、组合套餐、关于我们、HP-12C 课程以及联系表单等页面。整次迁移覆盖 21 个主要页面和超过 110 个已收录 URL。",
        "我负责 Core Web Vitals、技术 SEO、无障碍、用 GSAP 和 Three.js 做的动画，以及用 GA4、Meta Ads（CAPI）和 Google Ads 做的端到端追踪，并与结账和销售数据库同步。网站使用 Supabase 和 Resend，域名经由 Cloudflare。",
        "我自 2026 年 5 月起担任公司的全栈开发者。Hub 是运营的中枢系统，我创建的 MCP 服务器把这个中枢开放给 AI 智能体，并推动了 AI-First 运营。如今客户成功、营销、管理层和技术团队每天都在使用 MCP，调用超过 1.7万 次。截图展示的是公开网站，只包含公开页面。Hub 界面和学员平台不会出现在这里。",
      ],
    },
    "t2-blog": {
      summary:
        "T2 的公开博客，发布关于金融认证、职业和市场的文章与指南，带有编辑精选、搜索、按认证筛选，并且在手机上阅读舒适。我把博客从 WordPress 迁到 Next.js 16，使用设计系统 Midas UI，并做好技术 SEO。",
      points: [
        "博客是 T2 最主要的自然流量入口。它属于官网、博客和免费资料中心迁到 Next.js 的一部分，需要扎实的技术 SEO、舒适的手机阅读体验，以及让团队简单发布的流程。",
        "首页以一篇编辑精选开头，接着是“你想学什么？”搜索框、最新文章列表，以及带按认证筛选（CPA、CPRO-R、CPRO-I、CFP 和 ANCORD）和分页的文章网格。",
        "每篇文章都有侧边目录（“直达主题”）、作者、日期和阅读时长，并带有 JSON-LD 结构化数据和 Open Graph，让它在 Google 和社交网络上呈现良好。",
        "文章在 T2 的内部后台撰写和发布，博客按需重新验证页面：文章几秒内上线，并且作为静态页面依然很快。",
        "前端我用 Next.js 16 和 Tailwind CSS 4 构建，文章数据来自 Supabase，GA4 追踪每一次发布。截图只展示公开的编辑内容。",
      ],
    },
    "t2-docs": {
      title: "T2 免费学习资料",
      summary:
        "T2 的免费资料公开门户：面向 CPA、CPRO-R、CPRO-I、CFP 和 ANCORD 的 Excel 表格、PDF 和习题册，支持按认证、主题和格式搜索与筛选。我把资料中心迁到 Next.js 16、Supabase 和设计系统 Midas UI。",
      points: [
        "T2 为备考认证的人，以及想练习金融市场的人，提供免费学习资料。门户把所有资料放进一个目录，既容易浏览，也容易在 Google 上被找到，并属于官网和博客迁到 Next.js 的同一次迁移。",
        "每张卡片都显示格式（PDF 或 Excel 表格）、主题、说明、文件大小和发布日期，并带有打开文件的按钮和讲解该资料的课程链接。内容从巴西石油的回测、Black-Scholes 模拟器，到 CFP 习题册都有。",
        "筛选实时生效：按认证分组的标签（CPA、CPRO-R、CPRO-I、CFP 和 ANCORD）、按标题或主题搜索，以及主题和格式选择器，还有清除筛选按钮和无结果时的空状态。",
        "目录来自 Supabase，因此团队发布和更新资料无需重新部署。我用 Next.js 16、Tailwind CSS 4 和 GSAP 构建门户，为 Google 提供动态 sitemap 和 robots，并且在手机上表现良好。",
        "资料均为公开的学习内容。门户和截图中都不会出现学员数据。",
      ],
    },
    mirante: {
      summary: "多公司 ERP，包含收银、与 SEFAZ 对接的 NF-e（巴西电子发票）、带对账的财务、库存、采购，以及用于 Pix 和 boleto 的 K8 Pay。这是我做过最大的系统。",
      points: [
        "中小企业常常把销售、库存、采购和财务分散在不同工具里。Mirante 把这些整合到一个系统中，同一账户可管理多家公司和分店，顶部可切换单位。",
        "销售：带支付和结账的收银台、带销售员的订单和报价。库存：低于最低库存或为负的商品看板、商品目录、价格、分类和服务。",
        "税务与采购：用 A1 证书对接 SEFAZ 开具和管理 NF-e，已收发票面板及确认，带审批或驳回的采购申请，以及通过 XML、NF-e 密钥或手动收货。",
        "财务：应付与应收、开关收银、带流水和对账的银行账户、预付款、分期重新协商、成本中心和会计科目。我还把 K8 Fintech 的网关 K8 Pay 接入 ERP，用 Pix 和 boleto 收款。",
        "管理：包含 KPI、同比收入和销售预测的看板，客户、供应商和员工的统一档案，用户与权限，可导出的审计日志，Ctrl+K 全局搜索与快捷操作，以及主题、密度和动画的自定义。",
        "我在 ByStartup 用大约三个月完成了这个系统。产品想法来自客户，原型、产品设计、全栈开发和基础设施由我负责，从前端到数据库、集成和部署。截图来自使用虚构数据的测试账户。",
      ],
    },
    gatlas: {
      summary:
        "基于真实数据的好奇心互动图集：任意日期的星空、此刻的地震、地球的另一面、你名字的地理分布，还有另外 11 场探险，由一只制图师猫带路。无需账号，没有数据服务器，也不做追踪。",
      points: [
        "关于天空、地球、生命和人类记忆的开放数据到处都有，但它们散落在技术门户里，回答的是没人问过的问题。Gatlas 反其道而行：每一场探险都从一个简单的问题出发，比如地球的另一面有什么，或者你出生那天的天空是什么样，然后附上来源、查询日期和明确的局限来回答。",
        "共有 15 场探险，分属五个领域（宇宙、行星、自然、历史和人类）。其中有：展示你出生那天世界的 Antes de Mim；还原某个日期星空并生成 PNG 或 SVG 海报的 Mesmo Céu；在地图上显示最近几小时地震的 Pulso；Antípoda；查看 1945、1985 或 2000 年已不复存在的世界的 Fronteiras；根据 IBGE 人口普查呈现名字地理分布的 Xará；以及通向我另一个卫星项目的 Gatélite。",
        "每场探险都遵循同一套流程，访客只需学一次：提问、最简表单、可点击的示例、带解读的结果、方法与来源、保存、分享，以及下一场探险。流程覆盖加载、空结果和出错状态，每张地图和图表都有等价的无障碍表格。",
        "网站是静态的（Next.js 16 导出），请求直接从浏览器发往开放数据源：Open-Meteo、USGS、GBIF、IBGE、Wikimedia、Internet Archive、世界银行和 CelesTrak 等。天体位置、月相和星空都在设备本地用 astronomy-engine 和 satellite.js 计算，地图则基于 Natural Earth 数据，用 d3-geo 绘制。",
        "它有本地日记，记录访问过的探险、收藏和保存的发现，支持 JSON 导出和导入；有可复现的分享链接（默认不含个人数据）、在浏览器中生成的 PNG 卡片、Ctrl+K 全局搜索，并尊重减少动态效果的设置。我的另一个项目、无障碍面板 SeeB，嵌入在每一个页面中。",
        "设计是地球升起的开阔天空：窄体字、每个工具一张带括号角的卡片、每个领域一组配色，以及页脚里一只眼睛会跟随光标的巨大猫咪。SEO 从一开始就纳入设计，每场探险都有专属的元数据和 Open Graph 图片，还有 JSON-LD、站点地图和 manifest。这是一个 MIT 许可的开源个人项目。",
      ],
    },
    carretel: {
      summary: "我自己的 SaaS，面向缝纫工坊：记录裁片、证明交付，并能在手机上用 Pix 收款，即使信号很弱。支持葡萄牙语和西班牙语双语。",
      points: [
        "缝纫工坊的老板，很多来自圣保罗的玻利维亚社区，用本子和 WhatsApp 记录裁片、交付和付款。一旦在数量或价格上有分歧，就没有任何凭证。Carretel 用三个动作解决：记录、证明、收款。",
        "记录：收到的裁片附照片、语音输入的数量和价格、尺码表、交期和辅料，生产按人员、工序和机器记录。证明：公开链接显示照片、尺码表、金额和验证码，客户无需注册即可通过 WhatsApp 确认。确认会保存时间、浏览器和 IP，并在数据库中不可更改。",
        "收款：页面显示谁欠款、欠了多少天，生成带 Pix Copia e Cola 和二维码（项目中自行实现 CRC16 的 BR Code）的 WhatsApp 消息，支持全额或部分付款。还有带双语收据的周结算、每件合理价格计算器、按 LGPD 导出数据和删除账户。",
        "应用离线优先：操作进入 IndexedDB 中的幂等队列，信号恢复后同步，支持 Service Worker 和 PWA 安装。它是多租户的，按工坊隔离，并用真实的 Postgres 测试。",
        "订阅通过 AbacatePay，Webhook 用 HMAC-SHA256 验证。界面遵循 WCAG 2.2 AA，有大号触控区域并内置 SeeB，项目包含 Vitest 测试、fast-check 属性测试，以及 Playwright 和 axe 的无障碍测试。",
        "这是我自己的产品，从想法到规格、设计和代码。目前处于预发布阶段。",
      ],
    },
    gatelite: {
      summary: "从上方看今天的地球：选一个地点，查看当天的卫星图、经过上空的卫星、自 2000 年以来的变化，以及附近此刻正在发生的事。全部使用 NASA 开放数据，无需登录，也没有数据库。",
      points: [
        "名字结合了 gato（猫）和 satélite（卫星）。NASA 的卫星图像是开放的，但分散在各种技术门户里。Gatélite 把它们汇集到一个网站，给想从上方看看自己街区、城市或整个地球的人。",
        "探索：一个地球仪，显示 NASA 卫星（VIIRS 和 MODIS）的每日拼接图、30 米分辨率的 Landsat 和 Sentinel、红外、夜间灯光、温度和烟雾。当缩放超出当天图像能显示的范围时，地图会自动切换到高分辨率图层，能看清房屋、街区和基督像。整个视图都保存在 URL 中。",
        "“天气”标签并排显示该地点最近 14 天，并根据图像颜色估算每天的云量，附带日出日落时间。14 颗卫星在过去和未来 24 小时内的过境在浏览器中计算，使用 Web Worker 中的 SGP4。还有自 2001 年以来同一天的延时动画，以及可拖动帘幕的前后对比。",
        "此刻的地球：昼夜实时移动的世界地图、城市灯光、实时卫星舰队、正在发生的自然事件（火灾、风暴、火山和冰山），以及 EPIC 相机在 150 万公里外拍摄的照片。",
        "没有账户也没有数据库：URL 保存视图，设备保存收藏的地点，服务器只缓存外部 API。领域逻辑（轨道、云、太阳和事件）由用 Vitest 测试的纯规则组成。这是 MIT 许可的开源个人项目，与 NASA 没有官方关系。",
        "它同时也是我的好奇心图集 Gatlas 的第 15 场探险，仓库里有一条命令（verificar），可一次运行类型检查、测试和构建。",
      ],
    },
    "merry-office": {
      summary:
        "一个以海盗船为舞台的 2D 虚拟办公室，我可以实时看到自己的智能体在工作：Claude Code 会话和团队里的机器人。每个角色都会用对话气泡显示当前的动作，天空会跟随圣保罗时间变化。",
      points: [
        "我同时使用多个 AI 智能体，想在一个屏幕上看到谁在工作、谁已完成、谁需要我。Merry Office 把它变成一艘像娃娃屋一样从侧面剖开的船：每个机器人有自己的房间，每个 Claude Code 项目变成一艘在旁边航行的小船，每个会话变成船上的一名船员。",
        "每个角色用对话气泡显示正在做的事，并带有动画状态：工作中、思考中、等待你回复、出错、空闲或已完成。Claude Code 会话通过钩子（PreToolUse、PostToolUse、Notification、Stop 和 SubagentStop）传入，远程机器人的状态通过 Cloudflare Worker 传入。",
        "角落的切换按钮可以在三种视图之间切换：船、看板和列表。看板按状态分列，从最紧急的到空闲的；列表是一张可按名称、位置、状态或时间排序的表格。两者都有筛选，并可按名称、船或动作搜索。",
        "当会话请求权限时，请求会连同命令以及批准和拒绝按钮出现在面板中。如果我不回复，请求会回到 Claude Code 的终端。每个会话的面板还会显示最近使用的工具、错误以及请求和回复的简短片段。",
        "按 M 键会打开航海日志，显示当天的总结：完成的任务、Claude 会话、活跃的机器人以及谁需要我。标签页标题会显示有多少个在等待，当有人开始等待或出错时，铃铛会用声音和通知提醒。天空跟随圣保罗时间，有日落、星星和夜里点亮的灯笼。",
        "前端是 React 19 加 PixiJS，本地服务器用 Hono 和 SSE 实现实时更新。所有画面都用代码绘制。它只在 localhost 运行，没有遥测，也可以用 Docker 启动。截图来自演示模式，使用示例数据。这是一个采用 MIT 许可证的个人开源项目。",
      ],
    },
    "unicorp": {
      summary:
        "圣保罗一所健康领域课程学校的网站，包含 29 门课程、实习、学员评价、校区和预报名。该项目仅为学习目的而开发：它不是 Unicorp 的官方网站，也没有任何商业用途。所有图像权利完全归学校（Unicorp）所有。",
      notice:
        "该项目仅为学习目的而开发。它不是 Unicorp 的官方网站，也没有任何商业用途。所有图像权利完全归学校（Unicorp）所有。",
      points: [
        "该项目仅为学习目的而开发。它不是 Unicorp 的官方网站，也没有任何商业用途。所有图像、照片、标志及其他视觉素材的权利完全归学校（Unicorp）所有。",
        "网站介绍学校，并引导访客完成预报名。首页以“保证实习的健康领域课程”为标题，并提供“进行预报名”和“查看 29 门课程”按钮，还有通过 WhatsApp 联系秘书处的快捷入口。",
        "课程区可以按类型（技术、职业、研究生以及青少年和成人教育）筛选或按名称搜索，每门课程都有自己的页面，包含形式、校区、班级照片和前往预报名的入口。",
        "再往下是配有班级照片的健康领域保证实习、学校介绍、学员评价、圣保罗、若昂佩索阿和里奥布朗库的校区，以及常见问题。",
        "2027 年预报名有一个表单，包含姓名、WhatsApp、电子邮件、感兴趣的课程和偏好的时段，并生成消息，供秘书处通过 WhatsApp 确认名额。",
        "我用 Next.js 16、React 19、TypeScript 和 Tailwind CSS 4 制作了这个网站，发布在 Vercel 上，布局同时考虑了手机和电脑。",
      ],
    },
    "ana-clara": {
      summary:
        "Profª Ana Clara 私人课程网站：面向儿童、青少年和成人的葡萄牙语、作文、英语和拉丁语，可在巴西全国在线上课，也可在圣保罗面授。",
      points: [
        "Profª Ana Clara 为儿童、青少年和成人提供葡萄牙语、作文、英语和拉丁语私人课程。网站介绍她的工作，并引导访客完成联系。课程可在巴西全国在线进行，也可在圣保罗面授。",
        "页面具有视觉和互动体验：SVG 插画和角色、吉祥物 Cachola、可跳过的动画开场、夜间模式、声音控制和无障碍组件 SeeB。",
        "语言笔记本可以用音频听同一个词的六种语言：葡萄牙语、英语、挪威语、瑞典语、拉丁语和古希腊语。作文页按 Enem 的五项能力展示批改。",
        "课程路径以四个插画步骤呈现：到达、倾听、练习和带走。在联系区，表单会生成可直接发送的 WhatsApp 消息。",
        "我用 Next.js App Router 和 React、Tailwind CSS 与 CSS Modules、Lucide 图标以及 Next 的图片优化制作了这个网站。技术 SEO 包括 JSON-LD、Open Graph、站点地图和独立的 404 页面。安全响应头包括 CSP、HSTS、X-Frame-Options、nosniff、Referrer-Policy 和 Permissions-Policy。网站部署在 Vercel。",
      ],
    },
    diamond: {
      summary:
        "为虚构的设计、品牌与科技机构 DIAMOND 用 Webflow 做的学习网站。口号是“打磨想法，直到它们成为高价值品牌”。这是学术项目，没有真实客户。",
      points: [
        "这个项目只为学习而开发。DIAMOND 是一家虚构的设计、品牌与科技机构，网站没有任何商业目的。",
        "首页以深色主题打开，标题是“打磨想法，直到它们成为高价值品牌”，菜单有服务、作品、关于、博客和联系，并有申请报价按钮。",
        "各区块介绍工作室做什么、一组作品、带数字与差异的关于页、设计日记，以及带“来聊聊”横条的联系区。弹窗“告诉我们你的想法”会询问姓名、电话、邮箱和项目。",
        "有独立的 404 页面，提示“页面未找到”，并有返回首页按钮。页脚写明这是虚构的学习项目。",
        "我在 Webflow 和 Webflow CMS 里搭建网站，从 elemis 的 Nutshell 模板出发，改成深色主题 #12181A，并使用 Urbanist 与 Playfair Display 字体。",
        "每条新线索都会发出邮件提醒，并经 webhook 进入 Google Apps Script，把联系人写入 Google 表格，带上状态“新”、备注和来源。",
      ],
    },
    "rogue-one": {
      summary:
        "为 ETEC Parque Belém 的 GCW 课程考核用 WordPress 做的星球大战互动网站。主题是 Rogue One，从反抗军到原力，包含测验、R2-D2 三维模型、角色、时间线、文章和原声。",
      points: [
        "Rogue One Project 是为 ETEC Parque Belém 的 GCW 课程考核用 WordPress 做的星球大战主题站。想法是把设计、多媒体内容和粉丝文化合成一次体验，给想越过原力表面的人。",
        "首页在传奇拼贴上发出“探索星球大战宇宙”的邀请，角落里有原声 Battle of the Heroes 的播放器。",
        "关于我们区块展示 R2-D2 的三维模型。银河之声区块介绍阿纳金·天行者、卢克·天行者、卡西安·安多和阿索卡·塔诺。",
        "宇宙页带来银河时间线，从《星球大战：幼徒冒险》开始。测验询问行星、绝地大师和剧集 Andor。",
        "全息记录仪汇集 Tales of the Empire 和阿索卡·塔诺的故事等文章。菜单也通往测验、宇宙、全息记录仪和联系。",
      ],
    },
    "fireflies-of-hope": {
      summary:
        "在 ETEC Parque Belém 做的学术博客，也是第一次使用 WordPress。一个温暖的空间，分享走出抑郁和情绪困境的真实故事，口号是“照亮道路，分享希望”。",
      points: [
        "The Fireflies of Hope 诞生于 ETEC Parque Belém，是第一次动手使用 WordPress。网站是一个安全空间，用来放走出困境的故事、思考和情绪支持。",
        "首页以标题“照亮道路，分享希望”和黄昏萤火虫插画打开。菜单通往故事、资料、关于和联系。",
        "故事区呈现“韧性的力量”“思绪之海”“重新开始”等文章，阅读干净，卡片分成两列。",
        "每篇故事打开自己的页面，有封面图和正文。关于页讲述项目的来历和目的。",
        "“希望的资源”区块概括平台：分享和阅读故事、与理解这段路的人连接、找到心理健康资料。重点是亲切的导航、故事筛选和支持材料。",
      ],
    },
    gatoterra: {
      summary:
        "巴西独立环境观测站：此刻的火点、森林砍伐预警、飘到你所在城市的烟雾，以及森林的记忆，全部基于开放数据并标明每个数字的来源，由一只守护猫带路。无需账号，没有数据服务器，也没有追踪。",
      points: [
        "巴西关于火灾、森林砍伐、空气和生物多样性的数据是公开的，但散落在 INPE、IBGE 和 NASA 的技术门户里。Gatoterra 把这些数据变成任何人都能看懂的体验，同时不丢失数据生产者的严谨：每个数字都标明来源、时段、单位，以及它不能说明的内容。",
        "共有 18 个体验，分为五个领域。监测：显示最近几小时火点的 Terra em Chamas、Para Onde Vai a Fumaça?、火情全景、DETER 预警和 2003 年以来的火灾历史。记忆：O Que Já Foi Verde、Relógio da Floresta、按生物群系、州和城市展示 PRODES 的 Memória da Terra，以及 Arquivo de Cicatrizes。领土：六大生物群系、Meu Território、A Dimensão da Perda 和 Água que permanece。生命：Habitantes Esquecidos、A Natureza Resiste 和破碎化的森林。还有科学部分，包括方法论、来源、术语表和 CSV 与 JSON 数据实验室。",
        "有一份任何页面都不会违背的科学约定：没有数据不等于零，火点不等于火灾，预警不等于年度速率，生物群系不等于法定亚马逊，估算值会带有估算标记。每个体验都有来源、时段、方法、错误状态和无障碍替代内容。",
        "网站是静态的（Next.js 16 导出）：请求从浏览器直接发往 INPE（Queimadas 和 TerraBrasilis）、IBGE、Open-Meteo、NASA 和 GBIF，长期历史序列由脚本汇总后以 JSON 发布。地图使用 d3-geo，巴西、各州和生物群系都预先投影为 SVG。没有账号、数据服务器、广告或追踪，网站也从不请求你的位置。",
        "设计是一片逐渐展开的森林：首页从雾中静止的风景开始，向下滚动时，一扇鲜活森林的窗口不断扩大直至铺满屏幕。内容放在夜绿色边框上的纸页里，页脚是一道点阵山脊，雾气流动，守护猫站在上面，与 Gatlas 和 Gatélite 同样的剪影，头上顶着一株嫩芽。",
        "它完成了 Gatolab 三部曲：Gatélite 观测，Gatlas 发现，Gatoterra 守护。内置了我的另一个项目、无障碍面板 SeeB，代码使用严格模式的 TypeScript 并用 node --test 测试，是一个采用 MIT 许可的开源个人项目。",
      ],
    },
    cresce: {
      summary: "面向微型和小型企业的管理 SaaS。我用 Next.js 16 重写了产品，并把基础设施迁到 Neon 和 Vercel。",
      points: [
        "Cresce+ 的 SaaS 帮微型和小型企业管理库存、销售、任务和员工。旧版本分散在 Azure、Railway 和 Hostinger 上，维护成本高，也难以迭代。",
        "我用 App Router 和 Tailwind CSS 以全栈 Next.js 16 重写了应用，加入身份验证和 Mercado Pago 支付。",
        "我把数据库迁到 Neon PostgreSQL，把应用迁到 Vercel，并统一了域名。",
        "我还做了这家咨询公司的官网，它有单独的卡片。",
      ],
    },
    xerox: {
      summary: "面向复印店的生产系统，用数字录入、自动库存和 Excel、PDF 报表取代了纸质收银单和电子表格。",
      points: [
        "很多复印店把每单活写在纸条上，一天结束时再在表格里汇总。这会导致错误、历史丢失，也没有库存控制。Xerox Manager 用一个简单、可追溯的实时系统取代了这一流程。",
        "员工输入商品编码，名称和价格自动填入。调整数量和价格后确认，库存自动扣减。修改和删除只允许在当天进行。",
        "管理员管理员工、商品和库存，有低库存提醒和手动调整，并按时间段生成报表，包括每位员工的产量和库存消耗，可导出为三个工作表的 Excel 和 PDF。",
        "安全方面很用心：密码使用 bcrypt，JWT 会话存放在 httpOnly Cookie 中并配有可失效的会话表，每个 Server Action 都检查权限，筛选条件用 Zod 校验。",
        "这是一个演示版本，逻辑与生产环境中使用的系统相同。从数据库到界面都由我完成，并集成了 SeeB。",
      ],
    },
    somnus: {
      summary: "记录睡眠时长、发现规律的应用：平均值、最好和最差的一晚以及趋势图，每位用户独立账户，内置无障碍功能。",
      points: [
        "想睡得更好的人需要简单而持续的数据，而不是塞满用不上功能的应用。Somnus 只把一件事做好：记录和分析睡眠时长。",
        "流程很直接：登录、记录当晚、查看分析。看板显示平均睡眠、最好和最差的一晚、完整历史和趋势图。",
        "身份验证使用 Clerk，每个人只能看到自己的数据。后端运行在 Next.js Server Actions 上，借助 Prisma 和 Neon 上的 PostgreSQL 实现端到端类型安全。",
        "无障碍从一开始就是要求，并集成了 SeeB。我独立完成了这个项目，从数据库到 Vercel 上的部署。",
      ],
    },
    bicus: {
      summary: "面向本地服务、商品、租赁和店铺的应用，带地图、聊天，以及可用 Pix、银行卡或 boleto 付费的置顶信息。已上架 App Store、Google Play 和网页版。",
      points: [
        "Bicus 把城市里的服务、商品、租赁和店铺汇集到一个应用中，支持按距离搜索，卖家经过认证。",
        "应用在地图上展示信息，支持选择位置和搜索地址，并有应用内聊天，可直接与卖家沟通。",
        "卖家可以置顶信息。付款通过 Mercado Pago，支持 Pix、银行卡或 boleto，确认后置顶会自动开启。应用不接收也不存储任何银行卡数据。",
        "一套 Expo 和 React Native 代码同时生成 iOS、Android 应用和网页版。产品想法来自客户，原型、产品、全栈开发和基础设施由我负责。",
      ],
    },
    apertou: {
      summary: "让实体店通过手机销售的交易平台，包含应用、商家后台和管理后台。支持 Pix 或银行卡、按店铺自动分账，以及先试后买的订单。",
      points: [
        "社区小店因为不在顾客手机里而错失销售，自建电商又很贵。Apertou Comprou 把这些店铺放进一个本地交易平台，支持送货上门或到店自取。",
        "顾客通过应用或网站购物，在聊天中与店铺沟通，还可以下试穿订单，先试再付款。支付方式为 Pix 或银行卡。",
        "每家店在 Pagar.me 有收款账户，每笔销售金额自动分账并转入商家的银行账户。后台会引导填写银行信息，信息完整之前店铺无法上线。",
        "产品分为三部分：顾客应用、商家后台和带统计图表的平台管理后台。想法来自客户，原型、产品、全栈开发和基础设施由我完成。",
      ],
    },
    junto: {
      summary: "帮你找到附近由真实用户发起的开放跑步活动的应用和网站。可以看到谁会去、确认参加，也能发起自己的跑步。已上线网页版、Google Play 和 App Store。",
      points: [
        "一个人跑步容易泄气，在群聊里约跑也不一定成功。Junto 展示附近由真实用户发起的开放跑步。产品的口号是：找个人，一起跑。",
        "你可以看到谁会去、确认参加、加入跑步群聊、在集合点签到，并发起自己的跑步，设定地点、日期和配速。跑步按街区和时间展示，还有仅限女性的筛选。应用免费，无需绑卡。",
        "页面介绍了约跑的安全措施：身份认证、公开的参与者名单、与信任的人实时共享位置、自动签退和紧急按钮。跑团和训练团队有主页、日程和开放跑步。测试版已在里约热内卢开放。",
        "在 App Store 和 Google Play 上，应用名为“junto: companhia para correr”。产品想法来自客户，原型、产品、全栈开发和基础设施都是我的工作。",
      ],
    },
    voxx: {
      summary: "伊塔佩蒂宁加数字营销机构 Agência Voxx 的网站，使用 Framer Motion 动画，并有可发送邮件的联系表单。",
      points: [
        "机构需要一个网站，以交付给客户同样的视觉品质展示作品，同时在手机上不显得沉重。",
        "页面介绍策划、社交媒体、视觉识别和付费推广，进场和滚动动画用 Framer Motion 制作。",
        "我用 Next.js 16（App Router）、Tailwind CSS 和 Google 字体（Besley 和 DM Sans）构建。表单通过 Resend 和 Nodemailer 发送邮件，Google Analytics 通过 @next/third-parties 接入。",
      ],
    },
    jotape: {
      summary: "正品手表电商，作为自由职业项目完成：按品牌分类、搜索、通过 Mercado Pago 用 Pix 或银行卡结账、订单追踪和 WhatsApp。",
      points: [
        "一家正品手表店需要自己的电商，让顾客随时自助购买。",
        "商品按品牌分类，有搜索、商品页和购物车。支付在网站内完成，支持 Pix 或信用卡，由 Mercado Pago 处理。",
        "顾客在网站上追踪订单，并通过 WhatsApp 与店铺沟通。商店也可以作为应用安装到手机上。商店的想法是我提出的，其余也都由我完成：原型、产品、全栈开发和基础设施。",
      ],
    },
    seeb: {
      summary: "在毕业设计中创建的开源无障碍组件和浏览器扩展。只需一行脚本，任何网站都能获得对比度、色盲滤镜、语音朗读等功能，且不收集任何数据。",
      points: [
        "许多低视力、色觉障碍或 ADHD 人士在阅读网页时会遇到障碍，而大多数网站没有任何调节选项。SeeB 起初是一个免费的 Chromium 扩展，后来也成为任何网站都能用一行代码嵌入的组件。",
        "面板集合了红色盲、绿色盲、蓝色盲和单色滤镜、高对比度、颜色反转和深色模式、放大文字、间距、加粗、下划线和高亮链接、阅读尺和阅读焦点线、亮度和饱和度、隐藏图片、停止动画、键盘焦点高亮、大光标，以及可选声音和语速的语音朗读。",
        "组件通过 Cloudflare Pages 的 CDN 分发，每次改进都能立即到达现有用户。公开文档展示了如何在纯 HTML、Vite、Vue、Angular 和 Next.js（App Router）中集成，包括我自己在 Next.js 项目中嵌入组件时解决的 SSR 和水合细节。",
        "扩展使用 Manifest V3，只申请 storage 和 activeTab 权限，已上架 Chrome 应用商店。不收集任何数据：偏好设置保存在浏览器本地。",
        "如今 SeeB 已集成在我的项目中，例如 Carretel、Xerox Manager、Somnus、Giz、Velory、Excel 看板、Agência Voxx 和 Cresce+ Futuro 官网。我在 ETEC Parque Belém 的毕业设计中负责技术部分，并继续在 GitHub 上作为开放项目维护。",
      ],
    },
    giz: {
      title: "GIZ，AI 助手",
      summary: "接收一段简短需求，为 WhatsApp、Instagram 和邮件撰写文案的 AI 智能体。在调用模型前保护个人数据，只有在人工批准后才会发布。",
      points: [
        "这是“Seu Primeiro Agente de IA”（你的第一个 AI 智能体）挑战的项目。Giz 是一家虚构的连锁健身房，团队花大量时间为每个渠道撰写公告和活动文案。",
        "智能体分四个阶段工作。首先，服务器在任何内容发往模型之前遮盖 CPF（巴西税号）、电话、邮箱和卡号。然后它理解需求、撰写并审校。最后由人阅读、编辑并批准。不会自动发布任何内容。",
        "模型阶段使用角色设定、元提示、少样本和提问式校验，通过 JSON 输出把各阶段串联起来，并为不同任务设置不同温度（分类和审校 0.2，写作 0.8）。",
        "员工输入的文本会被分隔并作为数据处理，以防止提示注入。品牌指南禁止承诺身体效果、提供健康建议和编造信息。",
        "后端是 Vercel 上的 Node.js 无服务器函数，以 NDJSON 流式响应。前端是不使用框架的 HTML、CSS 和 JavaScript 模块。模型为 Gemini 3.5 Flash-Lite，备用为 gemini-flash-lite-latest。",
      ],
    },
    "neon-pulse": {
      summary:
        "直接在浏览器里玩的节奏生存。跟着节拍进攻和闪避，把分数翻倍。配乐当场生成，敌人也踩着拍子出现。一局三分钟，途中有一个首领。",
      points: [
        "Neon Pulse 是为浏览器做的节奏生存游戏，不用注册。规则简单又上头：踩准节拍，比只是活下来更值钱。",
        "用 WASD、方向键或鼠标移动，用空格或点击放出脉冲，用 Shift 或右键冲刺。踩准节拍会让波炸开，并出现 PERFEITO 提示。",
        "有四条赛道，各自有节奏、规则和首领。Boate 是 122 BPM 的经典地面；Patins 是 112 BPM 的冰面，你和敌人都会滑；Cratera 是 130 BPM，发热的地砖会在节拍上爆开；Vinil 是 126 BPM，会旋转并带着所有人走。首领是 Metrônomo、Globo、Paredão 和 Cassete。",
        "可选四个机器人：Bipe 均衡，有五点生命；Bumbo 慢，但波最大；Faísca 很快但很脆；Vitrola 一开始就带着旋转的唱片。每条赛道有自己的音乐和排行。",
        "用 PixiJS 8 和 Web Audio 制作，用 Vite 构建。画面和声音都在代码里生成，音乐来自振荡器，没有音频文件。纪录和进度保存在本机。",
      ],
      alts: [
        "Neon Pulse 开始画面，有赛道和机器人选择，以及机器人 Bipe",
        "第 1 关的对局，踩准节拍后出现两个 PERFEITO!",
        "脉冲波在亮起的地砖上，跟着节拍打中敌人",
        "冲刺在满是敌人的赛道上留下蓝色轨迹",
        "被敌人围住的场地，有时机提示和赛道边缘",
      ],
    },
    "voo-de-papel": {
      summary:
        "日落时分，一架纸飞机飞在十六座浮岛之间。自由飞行没有时钟，只把到过的岛盖进护照。在六条环线里，每穿过一个环都会返还秒数。",
      points: [
        "Voo de Papel 是浏览器里的 3D 飞行游戏，有纸的质感和低多边形的岛。起飞前，你选择模式和飞机的折法。",
        "自由飞行没有时钟：护照记录到过的岛，从 0 到 16。在 Ronda das Ilhas、Laço do Vento、Pico e Abismo 等六条环线里，按顺序穿过环才能让时间继续。",
        "三条环线有自己的天气：Correio Noturno 撒下可收集的灯笼，Aviso de Chuva 从侧面吹来阵风，Encomenda Gelada 在路上放风筝。",
        "有四种折法，飞法各不相同：Clássico 均衡，还有 Flecha、Planador 和 Andorinha。用鼠标、WASD 或方向键操控，空格或点击的吹气会让飞机加速。",
        "用 Three.js 制作，用 Vite 构建。岛的几何、画面和声音都在代码里生成，大约 40 次绘制调用。纪录和进度保存在本机。",
      ],
      alts: [
        "信封造型的 Voo de Papel 开始画面，有自由飞行、六条环线和四架飞机",
        "Ronda das Ilhas，纸飞机停在浮岛之间的环前面",
        "纸飞机穿过岛之间的大环，天上有热气球",
        "日落时在岛之间飞行，有飞机的轨迹和前方的下一个环",
        "飞机在有山和树的岛之间滑翔，30 分，以及环线的第二个环",
      ],
    },
    "alquimia-de-bolso": {
      summary:
        "像素风沙盒，有 27 种会落下、燃烧、结冰、发芽、爆炸并彼此反应的元素。有 14 张可以随便玩的地图、16 个挑战，以及一本记录 28 种待发现反应的笔记本。",
      points: [
        "Alquimia de Bolso 是浏览器里的元素模拟游戏。你把材料倒在工作台上，看它们相遇时会发生什么。",
        "调色板里有沙、水、火、熔岩、冰、火药、酸、植物、金属、油、烟花等。画笔、直线、方块和油漆桶帮助搭场景，还有撤销、暂停、前进一步、速度、风和翻转工作台。",
        "14 张地图会换场景，从 Vulcão tampado 和 Ilha do tesouro，到 Noite de festa 和 Bolo de aniversário。16 个挑战给出 Chuva no copo、Jardim vertical、Destilaria 这样的目标。",
        "笔记本记录发现的反应，比如水和熔岩变成石头和蒸汽，或汞和熔岩变成金。还没见过的会标成尚未观察到。",
        "用 Canvas 2D 和 Uint8Array 里的细胞自动机制作，不用库，用 Vite 构建。画面和声音都在代码里生成。进度保存在本机。",
      ],
      alts: [
        "Alquimia de Bolso 的初始工作台，有元素调色板、熔岩火山和水井",
        "烟花在 Noite de festa 地图上爆开，并出现火和油的新反应",
        "熔岩顺着 Ilha do tesouro 流下，并出现沙和熔岩变成玻璃的新反应",
        "地图画面，有 14 个可选场景",
        "反应笔记本，28 种反应里记录了 7 种",
        "挑战画面，有 16 个挑战和它们的星星",
      ],
    },
    "turno-zero": {
      summary:
        "在 5×5 面板上的每日谜题。每一步会让所有棋子一起滑动，光束必须在回合用完前到达插座。",
      points: [
        "Turno Zero 是空间站里的光之谜题，有一只睡到灯亮才醒的宇航员猫。目标是在回合限制内把光束引到插座。",
        "镜子把光束偏转 90°，电池必须被光束穿过，断路器每回合开关一次，隔板会挡住一切。每一步，所有棋子一起滑，直到撞上什么。",
        "每日模式每天一个挑战。无限模式穿过空间站的五个区域：Base Lunar、Estufa、Mina de Gelo、Duna Vermelha 和 Parque Orbital。",
        "每个区域带来新东西，比如每回合转动的风车、拧死的棱镜和一对传送门。每通过一关，相册里就多一枚徽章，点徽章可以再玩这一关。",
        "用 Canvas 2D 制作，不用库，用 Vite 构建。规则、生成器和求解器与画面分开，每个生成的关卡都会在出现前被解开。有撤销、重做、重新开始和提示。",
      ],
      alts: [
        "Turno Zero 开场，有镜子、电池、断路器和隔板的规则",
        "Base Lunar 的每日回合，光束被两面镜子折到插座",
        "一步让棋子滑动之后，光束穿过面板",
        "有镜子和隔板的面板，光束升到边缘",
        "无限模式，Base Lunar 的热身第 1 关",
      ],
    },
    "traco-firme": {
      summary:
        "你有三秒钟，徒手画出每座建筑缺少的那一块。然后由物理决定这幅画行不行。",
      points: [
        "Traço Firme 是浏览器里的绘画和物理游戏。五座建筑在等缺少的那一块，完整检查会走遍全部，并以平均分收尾。",
        "在 Roda，鸡蛋车必须到达且什么都不碎。在 Ponte，卡车要把钢琴运到对岸。在 Contrapeso，要让水豚、铁砧或冰箱保持平衡。",
        "在 Telhado，冰雹要来了，水豚正在睡觉。在 Tobogã，水豚套着泳圈，泳池在下面。",
        "每次试验结束会出一份报告，写明分数和标准，比如盖住的跨度和挡在上面的冰雹，可以再画一次或下载卡片。",
        "用 Canvas 2D 和 Matter.js 制作，用 Vite 构建。五次试验的物理和分数计算与画面分开，画面和声音都在代码里生成。",
      ],
      alts: [
        "Traço Firme 开始画面，有五座建筑：Roda、Ponte、Contrapeso、Telhado 和 Tobogã",
        "载着钢琴的卡车驶过画在河上的桥",
        "冰雹落在画出的屋顶上，水豚在下面睡觉",
        "套着泳圈的水豚沿着画出的滑梯滑向泳池",
        "鸡蛋车在画出的轮子上前进",
        "屋顶试验报告，分数 75.0%，跨度已盖住",
      ],
    },
    "steal-a-boo": {
      summary: "以夜间游乐会为背景的 Roblox 社交模拟游戏，最多 8 人：抓 Boo、建设基地、赚取 Cash、偷朋友的东西，并守护自己的财产。借助 AI 制作，纯属娱乐。",
      points: [
        "一个个人实验，借助 AI，用专业的工作流程学习 Roblox 游戏开发。",
        "你可以抓到 7 种稀有度的 Boo，把它们放进基地，每秒产生 Cash。训练速度和投掷力量，最多建造 6 层。",
        "可以偷大门敞开的基地，也可以用搞笑的惊吓来防守。还有重生、每日宝箱和排行榜。惊吓很轻松，适合所有年龄。",
        "代码在 Studio 之外，用 Git 版本管理的 Luau 编写，通过 Rojo 同步，用 Wally 管理依赖，玩家数据用 ProfileStore 保存。",
      ],
    },
    "67-noites": {
      summary: "1 到 5 人合作生存游戏，舞台是森林深处的 terreiro（翁班达教的礼拜场所）：让大锅保持燃烧，撑过 67 个夜晚，直到与 Zé Pilintra 的决战。借助 AI 制作，纯属娱乐。",
      notice:
        "本游戏是一部虚构作品，以对翁班达教和非裔巴西文化的充分尊重制作，无意冒犯。其中的神灵以考验玩家的守护者形象出现，游戏不重现任何真实的仪式、歌曲或祈祷。幽默来自游戏情境，从不针对宗教本身。",
      points: [
        "一个 Roblox 合作生存的个人实验，借助 AI 制作，并充分尊重翁班达教和非裔巴西文化。",
        "每个夜晚，队伍要守护大锅抵御入侵，并遇到四位以守护者身份出现、考验玩家的神灵。战斗很简单，有连招、闪避和格挡。",
        "地图有 terreiro、采石场和林中小屋等生态区。",
        "代码使用 Luau，通过 Rojo 和 Wally 管理版本，数据用 ProfileStore 保存，用 Selene 做代码检查，StyLua 格式化，Lune 运行脚本。README 记录了 646 个平衡性测试。",
      ],
    },
    offscope: {
      summary: "专注于盲狙的 Roblox 在线第一人称射击游戏：一把狙击枪、一把刀、三张地图，ELO 排位赛，服务器校验每一发子弹。借助 AI 制作，纯属娱乐。",
      notice: "轻度，16+，轻微暴力，无血腥",
      points: [
        "一个学习网络同步和竞技游戏的个人项目，借助 AI（Claude Code）完成。",
        "有 1v1 单挑和 2v2 双人模式（休闲和 ELO 排位），以及 4v4 团队战和 8 人混战。每局结束后，20 秒投票决定下一张地图。",
        "每一枪都由服务器判定。客户端带着确定性种子发送射击意图，服务器重建方向，把命中框回溯到过去（30 Hz 延迟补偿，最多 0.45 秒）并确认命中。刀从背后一击必杀。",
        "三张地图完全用代码构建，通过 WriteVoxels 生成真实地形：黎明时分的港口 Cais 09、夜晚市中心 Avenida 11，以及山中的 Posto 47。枪、手臂和刀由 Part 拼装并用代码制作动画，22 种音效和贴图也都在仓库中生成。",
        "外观道具只影响外观，没有开箱也没有付费变强，每日商店在所有服务器上都相同，购买只有在 ProfileStore 保存成功后才确认。README 统计有 1.35 万行 Luau，CI 在每次推送时运行 rojo build、luau-lsp 类型检查和 Selene。",
      ],
    },
    mapinion: {
      summary: "发现和推荐地点的移动应用，可附照片、1 到 5 分评分和评论，并在信息流中查看他人的推荐。应用和 API 都由我开发。",
      points: [
        "地点推荐常常淹没在群聊里。Mapinion 把一切保存在信息流中：发布带照片、评分和评论的地点，并关注别人推荐了什么。",
        "React Native 应用基于 Expo 和 Expo Router，包含登录、注册和三个标签页：信息流、新推荐和个人主页。会话存放在 Zustand 和 AsyncStorage 中，照片通过 Expo Image Picker 从相册选择。",
        "在个人主页可以查看、编辑和删除自己的推荐。",
        "API 也是我写的：Node.js 加 Express、MongoDB 加 Mongoose、bcrypt 加密密码、15 天有效的 JWT 登录，图片存放在 Cloudinary。信息流分页，头像由 DiceBear 生成，并用定时任务保持服务器唤醒。",
      ],
    },
    "excel-dashboard": {
      title: "Excel 销售看板",
      summary: "技术测试：上传一份销售表格，应用会清洗数据并生成包含指标、四张图表、筛选和完整表格的看板，全部在浏览器中完成。",
      points: [
        "真实的销售表格常有空行、写法不一的分类和格式不统一的月份。挑战是在没有后端的情况下做出有用的看板。",
        "应用用 SheetJS 读取 .xlsx 或 .xls 文件的第一个工作表，丢弃缺少分类、商品或收入的行，并统一分类和月份。",
        "看板显示总收入、订单数和平均客单价，以及四张 Recharts 图表：按分类销售、按月销售、按月数量和收入前五的商品。",
        "分类和月份筛选驱动一张表格，支持排序、分页、实时搜索，每页 10、25、50 或 100 条。SeeB 添加在 index.html 中。",
      ],
    },
    "bystartup-web-qa": {
      summary: "一项技能，让 Claude Code、Gemini CLI 等 AI 智能体在 Web 应用中用 Playwright 生成、运行和修复端到端测试。诞生于 Bystartup Labs。",
      points: [
        "编写和维护端到端测试很耗时，常常被搁置。这项技能在明确规则下把这项工作交给 AI 智能体。",
        "智能体读取前端文件，找出按钮、表单、导航、API 调用以及错误、加载和成功状态，把测试写入 testes/[feature].e2e.test.ts，文件夹不存在时会自动创建。",
        "然后运行测试、重试、修复失败的部分，并在不丢失原有有效覆盖的情况下更新旧测试。",
        "它能识别 JWT、Cookie、localStorage、NextAuth、Clerk、Firebase Auth 和 Auth0 的登录方式，保存会话，并用语义化、无障碍的选择器生成手机、平板和桌面场景。",
        "适用于 React、Next.js、Vue、Angular 等 Web 界面。我在 ByStartup 的内部创新项目中创建了这项技能。",
      ],
    },
    "iran-tapetes": {
      summary: "圣保罗 Jardins 区地毯店 Iran Tapetes Orientais 的简介链接页：WhatsApp、网店、Instagram、地图和营业时间，呈现高端质感。",
      points: [
        "这家店需要一个配得上所售地毯的简介链接页，让顾客要找的一切都在一次点击之内。",
        "页面汇集了 WhatsApp、网店、Instagram、邮箱、实体店地图和营业时间。",
        "移动优先，带动态渐变、玻璃拟态和 CSS Grid 布局，嵌入 Google 地图，并有带主屏图标的 manifest。",
      ],
    },
    "pizzaria-relampago": {
      summary: "伊图（圣保罗州）手工披萨店 Pizzaria Relâmpago 的简介链接页，直达在线点餐、WhatsApp、社交媒体和地图。",
      points: [
        "目标很简单：从 Instagram 过来的人点一下就能下单。",
        "点餐按钮最醒目，其后是 WhatsApp、Instagram、Facebook 和带地址的地图。",
        "我用纯 HTML 和 CSS 制作，没有框架和依赖，所以在手机上几乎瞬间加载。背景通过 CSS 变量切换。",
      ],
    },
    linkbio: {
      summary: "我的简介链接页，使用我的视觉识别：作品集、LinkedIn、GitHub、邮箱，以及通过 Spotify 嵌入展示我听的音乐。",
      points: [
        "它汇集了带照片的介绍卡片、一句重点语，以及指向我的作品集、LinkedIn、GitHub、Spotify 和邮箱的链接。",
        "延续我横幅的视觉识别：Unbounded 和 Montserrat Black Italic，深色背景上的黄色和橙色。绿色只出现在 Spotify 部分，直接在页面上展示喜欢的歌单和专辑。",
        "使用变量、Flexbox 和动画的 HTML 与 CSS，Open Graph 元数据和 manifest。",
      ],
    },
    "agenda-manager": {
      summary: "前端技术测试：从早 8 点到晚 6 点的日程，支持创建和删除时段、表单校验、统计，以及按时段分布的图表。",
      points: [
        "题目要求一个清晰的日程，带校验规则，并能快速看清一天的安排分布。",
        "首页介绍产品。日程把当天的时段分组，打开弹窗创建预约，也可以删除。",
        "表单使用 React Hook Form 和 Zod：标题和客户 3 到 100 个字符，时间为 HH:mm 格式，描述可选，最多 500 个字符。",
        "状态保存在 Redux Toolkit 中，含四条仅在会话期间保留的示例预约，统计数据以 Recharts 图表呈现。",
      ],
    },
    "epic-musical": {
      summary: "Epic: The Musical 的粉丝落地页，包含交互板块、GSAP 滚动动画、Spotify 专辑轮播和常见问题。",
      points: [
        "一个个人项目，用来在长页面上练习动画和视觉叙事。",
        "布局使用 Flexbox、Grid 和颜色变量，主断点为 768px。",
        "GSAP 3 配合 ScrollTrigger 负责进场和滚动效果。专辑通过 Spotify 嵌入，图标来自 Font Awesome 和 Material Symbols。",
      ],
    },
    velory: {
      summary:
        "EBAC前端工程师课程的毕业项目：用React、TypeScript和Redux Toolkit做的餐厅外卖应用，带购物车和四步结账。数据为虚构，支付为模拟。",
      points: [
        "课程的最终任务是把所学的一切整合成一个完整的产品。我做了Velory，一个深色风格的外卖单页应用，突出每家餐厅的图片，并提供从手机到桌面的响应式布局。",
        "首页列出六家虚构餐厅，带有类别、评分、简介和推荐标签。每家餐厅都有独立页面，展示餐厅封面和菜单上的菜品，弹窗中可以查看每道菜的介绍、份量和价格。",
        "购物车由Redux Toolkit管理：添加、删除、打开和关闭，顶部和侧边栏的数量与总价始终保持最新。",
        "结账在同一个面板中分四步完成：核对购物车、填写配送信息、填写支付信息、确认订单。这只是模拟：输入框既不校验，也不会发送到任何服务器。",
        "路由使用React Router，样式使用styled-components，项目基于Vite运行。餐厅数据来自前端内部的数据文件，没有API。我的另一个项目、无障碍插件SeeB也嵌入在网站中。",
      ],
    },
    matemagika: {
      summary: "学校小组作业做的数学学习应用：逐步求解一元一次和一元二次方程，并带图表进行线性插值。",
      points: [
        "作业要求做一个帮助学习计算数学的工具。",
        "计算会显示根和每一步过程。对于一次方程，系数 a 留空或为零。",
        "插值接收若干点对，用 Chart.js 画出直线。页面清楚说明这是小组作品。",
      ],
    },
    "marina-kamiya": {
      title: "Cresce+ Futuro 官网",
      summary: "由 Marina Kamiya 领导的 Cresce+ Futuro 咨询公司的落地页，主题是女性创业、科技以及 AI 在商业中的应用。",
      points: [
        "这家咨询公司需要一个独立于 SaaS 的网站，介绍自己的工作和项目。",
        "我用 HTML、CSS 和 JavaScript 制作，带 GSAP 和 ScrollTrigger 滚动动画以及 Font Awesome 图标。",
        "和我最近的所有项目一样，内置了 SeeB。",
      ],
    },
    portfolio: {
      title: "作品集",
      summary: "就是这个网站：带筛选的项目和含图库的弹窗、深色模式、PWA、完整的 SEO，以及对无障碍和性能的用心。",
      points: [
        "我想要一个作品集，用我做产品的方式展示我的工作：快速、无障碍、注重细节。",
        "网格按类型排列作品，大卡片呈锯齿状排布，每个项目都会打开一个包含图库、技术栈和链接的弹窗。图片只在出现在屏幕上时才加载。",
        "浅色和深色主题使用 next-themes。元数据、Open Graph、站点地图、robots 和结构化数据覆盖 SEO，网站是一个带 manifest、图标和离线页面 Service Worker 的 PWA。",
        "联系表单直接发送邮件，动画使用 Motion，并内置 SeeB。",
      ],
    },
  },
  experiences: [
    {
      role: "联合创始人兼 CTO",
      period: "2026 年 10 月至今",
      mode: "远程",
      summary:
        "Coach Up 的联合创始人，负责技术方向。Coach Up 是一个白标 SaaS 平台，面向健身房和私人教练管理，专注于流程的数字化和简化。每家健身房或教练都能为学员提供带自有品牌的应用，可直接从浏览器安装（PWA）。",
      more: ["我负责定义系统架构、选择技术、规划功能，并开发产品，从原型到上线。"],
      didLabel: "主要职责：",
      did: [
        "使用 Next.js、Node.js 和 TypeScript 设计和开发平台的全栈架构。",
        "使用 Supabase 进行数据建模、身份验证和存储。",
        "开发学员管理、训练计划制定与开具、组数和重量记录以及表现指标等功能。",
        "白标架构，让每家健身房或教练都能以自己的视觉识别使用平台。",
        "使用 Cloudflare 规划基础设施、云存储和应用安全。",
        "制定技术路线图和产品演进方向。",
        "研究新技术和创新机会。",
      ],
      closing: "项目旨在让健身房和私人教练的管理更高效、更易用、更集中，并为学员提供在健身房之外也能延续的跟进。",
    },
    {
      role: "全栈开发者",
      period: "2026 年 5 月至今",
      mode: "远程",
      summary:
        "我自 2026 年 5 月起担任 T2 Educação 的全栈开发者。我负责 Next.js 官网、自有设计系统、运营/CRM/自动化内部平台以及漏斗追踪。Hub 是运营的中枢系统，我创建的 MCP 服务器把这个中枢开放给 AI 智能体，并推动了 AI-First 运营。我以前端开发者身份加入，一个月后转为全栈，负责公司的整体技术。",
      did: [
        "我把网站、自动化和邮件营销的付费工具换成自有代码和架构，将 SaaS 和基础设施的经常性成本每年降低超过 R$ 10万（约每月 R$ 8.600）。",
        "我把机构站、博客和免费资料中心从 Framer 和 WordPress 迁到 Next.js 和 React，使用自有设计系统 Midas UI：21 个主要页面，超过 110 个已收录 URL。",
        "我推进了运营中枢系统 Hub 的架构，它在 PostgreSQL 和 Supabase 上生产运行：超过 6.8万 联系人、超过 670 条 API 路由、超过 120 个界面和 200 张表，并带有自有邮件营销引擎以及 WhatsApp 和邮件自动化旅程。我创建了 MCP 服务器（Model Context Protocol），把这个中枢开放给 AI 智能体，并推动公司转向 AI-First 运营。如今所有团队——客户成功、营销、管理层和技术——每天都用 MCP 直接从 Hub 查询数据并操作流程，调用超过 1.7万 次。",
        "我实现了 GA4、Meta Ads（CAPI）和 Google Ads 的端到端追踪，并与结账和销售数据库同步；还做了自有的弃购挽回自动化，在最初的生产测试中挽回了超过 R$ 2.1万 的购买。",
      ],
      resultValue: "+17.000",
      resultLabel: "自有 MCP 上的 AI 智能体调用",
    },
    {
      role: "全栈软件工程师（AI 优先）",
      period: "2026 年 3 月至 2026 年 8 月",
      mode: "远程",
      summary:
        "我为初创公司打造 SaaS、Web 系统和移动应用，覆盖完整周期：需求、架构、数据库、集成、基础设施、部署和应用商店发布。正是在这里，我开发了我做过最大的项目 Mirante ERP。",
      did: [
        "开发了 Mirante ERP，包含收银、订单和报价、库存、带审批和 XML 导入的采购、与 SEFAZ 对接的 NF-e 开具、带银行对账的财务、多公司多分店、权限、审计日志和带销售预测的看板。",
        "在 ERP 中实现了 K8 Fintech 的网关 K8 Pay，支持 Pix 和 boleto，并在当期产品中完成了与支付网关、身份验证和外部 API 的其他集成。",
        "用 React Native 和 Expo 交付了 MVP、交易平台和应用，并负责在 App Store 和 Google Play 上架。如今我能在几个小时内让一个应用达到可提交商店的状态。",
        "用 Docker 和 Coolify 在 VPS 上部署和维护应用，搭建 CI/CD 流水线，数据库方面使用 Supabase、PostgreSQL、Prisma 和 Drizzle ORM。",
        "在 AI 优先模式下工作，日常使用智能体、MCP 和 AI 工具，参与每周冲刺和与利益相关者的会议。在内部项目 Bystartup Labs 中，我创建了 bystartup-web-qa，一项让 AI 智能体用 Playwright 编写和修复端到端测试的技能。",
      ],
    },
    {
      role: "全栈开发者",
      period: "2026 年 1 月至 2026 年 3 月",
      mode: "远程",
      summary:
        "我重构了 Cresce+ Futuro 的 SaaS，它帮助微型和小型企业管理库存、销售、任务和员工；并把基础设施从三家服务商迁到一个更便宜、更易维护的统一平台。",
      did: [
        "用 App Router 和 Tailwind CSS 以全栈 Next.js 16 重写了应用，接入身份验证和 Mercado Pago 支付。",
        "把分散在 Azure、Railway 和 Hostinger 上的技术栈迁移到 Neon PostgreSQL 和 Vercel，统一了域名，让产品可以扩展。",
        "我还做了这家咨询公司的官网，并内置了我开发的无障碍组件 SeeB。",
      ],
    },
  ],
  studies: [
    {
      title: "软件工程",
      place: "Gran Faculdade",
      period: "2026 年 6 月至 2030 年 6 月",
      text: "本科在读，8 个学期共 3,200 学时。课程覆盖软件的完整周期：算法与数据结构、关系型和 NoSQL 数据库、前端、后端和移动端、架构与微服务、云、容器与 DevOps、质量与测试、信息安全、敏捷管理和人工智能。我选择这个专业，是因为它和我的工作说同一种语言：做产品，解决真实问题。",
    },
    {
      title: "人工智能与数字自动化",
      place: "UniFECAF 与 Rocketseat 技术学院合作",
      period: "2026 年 10 月至 2028 年 3 月",
      text: "技术类学位在读，学制 18 个月，第一学期起就有实践。课程涵盖生成式 AI、提示工程、API 集成、流程和工作流自动化、低代码、UX/UI 和敏捷方法，并深入到 RAG、向量嵌入、微调和自主智能体。这是我在工作中使用智能体、MCP 和自动化的理论基础。",
    },
    {
      title: "AI 软件架构",
      place: "进修课程",
      period: "Anhanguera，在读，360 学时",
      text: "在 Anhanguera 与 Full Stack Club 合作的 360 学时进修课程，目前在读。重点是结合人工智能的软件架构，通过可扩展性、性能、测试、微服务、CI/CD 和云方面的实践项目来学习。",
    },
    {
      title: "互联网信息技术（Web 开发）",
      place: "ETEC Parque Belém",
      period: "2023 年至 2025 年",
      text: "技术高中课程，已毕业。入学时我连电脑都不太会用，毕业时已经会编程：学习了逻辑、HTML、CSS、JavaScript、PHP、SQL、WordPress、MIT App Inventor、Figma、UX/UI、无障碍、HTTP 协议、Shell 基础和 VirtualBox 虚拟化。我的毕业设计是 SeeB，一个 Chromium 扩展和无障碍组件，技术部分由我负责。它在学校展示过，如今已开源并上架 Chrome 应用商店。",
    },
    {
      title: "个人发展与就业能力",
      place: "UniFECAF",
      period: "2026 年 11 月",
      text: "UniFECAF 关于个人发展和就业准备的拓展课程。模块包括学习习惯和条理性，以及如何管理时间。",
    },
    {
      title: "Instituto PROA",
      place: "Instituto PROA",
      period: "2026 年 3 月",
      text: "Instituto PROA 的就业项目，侧重沟通和分析推理，涵盖目标设定、职场写作和团队沟通。",
    },
    {
      title: "敏捷方法",
      place: "Rocketseat",
      period: "2025 年 10 月",
      text: "Scrum 和 Kanban 基础，用于以短周期组织团队工作并跟踪任务进展。",
    },
    {
      title: "Go 入门",
      place: "Rocketseat",
      period: "2025 年 10 月",
      text: "Go 语言入门，涵盖语法、类型以及语言处理错误的方式。通过猜数字游戏和货币换算等终端程序进行练习。",
    },
    {
      title: "项目管理基础",
      place: "Rocketseat 与 UniFECAF 合作",
      period: "",
      text: "与学位课程同步学习的项目规划、组织和跟进课程，目的是明确范围、期限，并清楚地看到工作进展。",
    },
    {
      title: "Git 与 GitHub：AI 时代权威指南",
      place: "Rocketseat",
      period: "",
      text: "面向使用 AI 工具开发者工作流的 Git 和 GitHub 版本控制课程，涵盖分支、提交和拉取请求的日常循环。",
    },
    {
      title: "用 n8n 构建 AI 智能体",
      place: "Rocketseat",
      period: "",
      text: "关于在 n8n 中构建自动化和人工智能智能体的课程，把各种服务连接起来，让流程能根据请求自动执行。",
    },
    {
      title: "开发者的 SEO",
      place: "Rocketseat",
      period: "",
      text: "从开发者角度讲解如何让网站在搜索中更好地展现，涵盖页面结构、内容以及搜索引擎真正看到的技术细节。",
    },
    {
      title: "自信表达",
      place: "Rocketseat",
      period: "",
      text: "面向团队协作的沟通课程，重点是清晰、自信地表达。",
    },
    {
      title: "国际职业发展",
      place: "Rocketseat",
      period: "",
      text: "关于如何为巴西以外的技术机会做准备的课程，从自我介绍到与国外团队沟通。",
    },
    {
      title: "AI 基础（侧重生成式 AI）",
      place: "Rocketseat",
      period: "",
      text: "以生成式 AI 为重点的人工智能基础，以及这些模型如何改变开发者的日常工作。",
    },
    {
      title: "前端工程师课程",
      place: "EBAC",
      period: "",
      text: "前端课程，涵盖 Git、CSS、JavaScript、Bootstrap、SASS、LESS、Gulp、Grunt、ES6、面向对象、TypeScript、React 与 Redux、Jest 和 Cypress 测试，以及 Node。练习和 Velory、Games Shop 等项目都在 GitHub 上。",
    },
    {
      title: "全栈之旅",
      place: "Hashtag Treinamentos",
      period: "",
      text: "实践型全栈课程，项目是一个受 Spotify 启发的应用，包含前端、后端和部署。",
    },
    {
      title: "完整 Web 开发",
      place: "Udemy",
      period: "",
      text: "内容广泛的 Web 开发课程，通过前端实践项目练习如何从零搭建页面。",
    },
    {
      title: "Python 入门与进阶",
      place: "Alura",
      period: "",
      text: "从基础到进阶的 Python 课程，通过制作游戏来练习。",
    },
    {
      title: "50 Projects In 50 Days: HTML, CSS & JavaScript",
      place: "Udemy",
      period: "",
      text: "用 HTML、CSS 和 JavaScript 每天做一个、共 50 个小项目的挑战，在 Web 上获得真实的练习。",
    },
    {
      title: "JavaScript 强化营",
      place: "Hashtag Treinamentos",
      period: "",
      text: "JavaScript 和 React 的实践强化课程，从零构建项目，例如用纯 JavaScript 做的音频播放器。",
    },
    {
      title: "Ri Happy 训练营：从零开始学前端",
      place: "DIO",
      period: "",
      text: "HTML、CSS 和 JavaScript 前端训练营，重点是从头到尾构建真实的界面。",
    },
    {
      title: "HTML、CSS 和 JavaScript 项目挑战",
      place: "DIO",
      period: "",
      text: "DIO 的一系列实践挑战，复刻 Stranger Things、Discord、YouTube 和 Detona Ralph 等页面和游戏。",
    },
    {
      title: "NLW Agents",
      place: "Rocketseat",
      period: "",
      text: "Rocketseat 关于人工智能智能体的实践活动，在一周内完成并发布一个项目。",
    },
    {
      title: "NLW Connect",
      place: "Rocketseat",
      period: "",
      text: "Rocketseat 的实践活动，在几天内从零构建一个 API。",
    },
    {
      title: "用 Go 构建命令行工具",
      place: "Rocketseat",
      period: "",
      text: "一节用 Go 构建命令行工具的实践课。",
    },
    {
      title: "SQL 与数据库",
      place: "",
      period: "",
      text: "以图书馆数据库和流媒体服务数据库为例学习 SQL，包括表和关系。",
    },
    {
      title: "编程入门",
      place: "EBAC",
      period: "",
      text: "初次接触编程逻辑，以及开始写代码所需的基本概念。",
    },
    {
      title: "JavaScript 编程逻辑",
      place: "DIO",
      period: "",
      text: "一个用 JavaScript 条件结构判断英雄等级的逻辑挑战。",
    },
    {
      title: "在 GitHub 上为开源项目做贡献",
      place: "DIO",
      period: "",
      text: "一个关于如何为开源项目做贡献的实践实验：fork、分支和拉取请求。",
    },
    {
      title: "科技职业周",
      place: "Alura",
      period: "",
      text: "一周关于科技职业和人工智能的内容，了解市场全貌和可以选择的方向。",
    },
    {
      title: "Universo Photoshop",
      place: "brainstorm.academy",
      period: "",
      text: "Adobe Photoshop 和平面设计课程，用于创作和编辑界面与内容中使用的图片。",
    },
  ],
  recommendations: [
    {
      role: "全栈开发者，ByStartup 同一团队",
      date: "2026 年 8 月 3 日",
      paragraphs: [
        "我有幸在 ByStartup 与 Rafael Henrique Blanco 共事，可以说他是我合作过的最扎实、最可靠的专业人士之一。",
        "他最大的优势之一，是能以速度和质量推进高度复杂的项目，同时不失控制、不失冷静。他交付稳定，工作有条理，能把困难的技术挑战变成清晰且执行到位的方案。",
        "除了出色的技术知识和软件开发经验，Rafael 还极其专业、负责、有条理。他在压力下保持成熟，沟通直接，并能提升身边团队的水平。",
        "我毫无保留地推荐 Rafael。我相信对于任何寻找经验丰富、可靠、能出色交付复杂项目的人才的团队来说，他都会是巨大的助力。",
      ],
    },
    {
      role: "技术 COO，在 ByStartup 直接指导 Rafael",
      date: "2026 年 8 月 2 日",
      paragraphs: [
        "Rafael 是那种能让团队安心的开发者。在我们的合作中，他扎实的技术功底和主动性非常明显。",
        "他不会等问题发生，而是在规划会议上就预见问题，提出良好实践，并确保最终产品达到尽可能高的质量。",
        "非常出色的专业人士！",
      ],
    },
  ],
};
