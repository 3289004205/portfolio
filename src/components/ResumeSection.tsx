import { useState } from 'react'

const SUMMARY =
  '具备视觉设计与 AI 应用落地经验，聚焦电商及品牌 AI 视频创作，覆盖产品主图、品宣 TVC、官网动态内容与信息流广告。能从产品卖点出发完成脚本、分镜、图像资产、视频生成与剪辑，并将流程封装为团队可复用的工作流。主导部门 AI 平台从 0 到 1 落地，服务 25 人团队。'

const SKILL_GROUPS = [
  {
    title: 'AI 视频制作',
    items: ['导演', '编剧与分镜', 'AI 生图与生视频', '多参考生成', '深度视频控制', '实拍与 AI 素材混剪'],
  },
  {
    title: 'AI 产品与技术',
    items: ['需求评估', '产品架构', '提示词工程', '脚本智能体', 'ComfyUI', 'LoRA', 'RAG 知识库'],
  },
  {
    title: '设计与协作',
    items: ['Figma 原型', '飞书多维表格与自动化', '跨部门落地与团队培训'],
  },
]

const MERACH = '浙江麦瑞克科技有限公司'
const RETEFI = '宁波睿特菲体育科技有限公司'

const EXPERIENCE = [
  {
    company: MERACH,
    role: 'AIGC 专员',
    period: '2025.06 — 至今',
    points: [
      '制定并推广 AI 视频制作流程，承担电商主图、品宣和信息流相关视频制作，参与官网动态内容交付。',
      '主导视觉部 AI 平台与知识库问答建设，负责方案设计、应用开发与团队培训。',
    ],
  },
  {
    company: RETEFI,
    role: 'AIGC 设计师',
    period: '2024.11 — 2025.06',
    points: [
      '搭建飞书需求管理系统，规范亚马逊运营与设计协作，使用 ComfyUI 与 LoRA 制作亚马逊和 Facebook 投放物料。',
    ],
  },
]

const PROJECTS: {
  title: string
  role: string
  company: string
  period?: string
  points: string[]
  result: string
}[] = [
  {
    title: 'AI 长视频制作｜电商主图与品宣 TVC',
    role: '主导制作',
    company: MERACH,
    points: [
      '筋膜环、踏步机、壶铃、绝影筋膜枪、划船机主图视频及淘宝首页开屏动画，负责导演、编剧、生图、生视频与剪辑。体育训练局合作视频负责生图、生视频与剪辑。',
      '创意型流程：搭建品牌脚本智能体，基于产品信息生成脚本与分镜，迭代脚本后编写视频提示词，生成图像资产并进行多参考视频生成。',
      '可控型流程：搜集动作视频素材并生成深度视频，制作图像资产，参考深度生成视频以控制动作与画面。',
    ],
    result: '主图视频制作周期由 20 天以上缩短至两周以内，拍摄人力和场地道具成本至少节约 80%。',
  },
  {
    title: 'AI 短视频制作｜抖音与 TikTok 信息流',
    role: '脚本 / 生图 / 生视频',
    company: MERACH,
    points: [
      '拆解参考短视频并反推脚本，运用实拍转视频、九宫格分镜生成、换背景与换装等方法制作短素材，将难以实拍的 AI 片段与实拍画面混剪。',
    ],
    result: '信息流视频素材的 AI 替代比例约 40%。',
  },
  {
    title: '视觉部 AI 集合化系统',
    role: '产品主导',
    company: MERACH,
    period: '2026.03 — 至今',
    points: [
      '从 0 到 1 搭建部门平台，整合导航、无限画布、知识库、图像视频资产库、提示词库和学习资源。',
      '串联工具选择、素材组织、AI 调用和结果归档，推动模板、素材与工作流在团队内复用。',
    ],
    result: '交付部门级 AI 平台，服务 25 人团队，视觉素材产出效率较人工基线提升 26%。',
  },
  {
    title: '图像生成工作流优化与 ComfyUI 本地化推广',
    role: '主导推进',
    company: MERACH,
    period: '2025.06 — 至今',
    points: [
      '围绕高清修复、洗图、溶图打光等场景搭建可复用 ComfyUI 工作流。',
      '编写使用文档、开展团队培训，推动工作流本地化应用，并在 RunningHub 发布共享。',
    ],
    result: '沉淀 30+ 套工作流，完成 25 人培训，单张图处理耗时由 30 分钟缩短至 5 分钟。',
  },
  {
    title: '飞书需求流程系统搭建',
    role: '主导推进',
    company: RETEFI,
    period: '2025.01 — 2025.06',
    points: ['使用飞书多维表格集中管理产品和需求，配置自动化通知及统一仪表，跟踪需求与协作进度。'],
    result: '串联提报、审批、交付三个节点，实现亚马逊运营与设计协作线上化。',
  },
  {
    title: '新版麦瑞克官网｜UI、原型与 AI 视频片段',
    role: '参与设计',
    company: MERACH,
    period: '2025.10 — 2026.03',
    points: [
      '参与官网视觉风格及 UI 设计，使用 Figma 完成交互原型并配合开发。',
      '负责相关片段的设计、生图与生视频，覆盖智能运动体验、直播课、MIA 动作库及 AR 体验。',
    ],
    result: '交付 UI、Figma 交互原型与动态视频三类物料，支持新版官网的产品与品牌展示。',
  },
  {
    title: '详情页 AI 素材规模化产出',
    role: '主导推进',
    company: MERACH,
    period: '2025.06 — 至今',
    points: ['规范找参考、初稿生成、产品渲染与精修，批量产出产品场景图和营销物料并按反馈迭代。'],
    result: '详情页交付周期由约 20 天缩短至 12–15 天。',
  },
]

const EDUCATION = {
  school: '天津中德应用技术大学',
  degree: '本科 · 工艺美术',
  period: '2020 — 2024',
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="h-px w-8 bg-stroke" />
      <span className="text-xs uppercase tracking-[0.3em] text-muted">{children}</span>
    </div>
  )
}

/** 点击复制号码后短暂显示「已复制」。 */
function CopyContactButton({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false)
  const handleCopy = () => {
    navigator.clipboard?.writeText(value)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1500)
  }
  return (
    <button
      type="button"
      onClick={handleCopy}
      title={`点击复制${label}`}
      className="flex flex-col items-start gap-1 rounded-md text-text-primary transition-colors hover:text-muted"
    >
      <span className="text-sm font-medium">{label}</span>
      <span className={copied ? 'text-xs text-green-400' : 'text-xs text-muted'}>
        {copied ? '已复制 ✓' : value}
      </span>
    </button>
  )
}

export default function ResumeSection() {
  return (
    <section id="resume" className="w-full bg-transparent pb-20 pt-12 md:pb-28 md:pt-16 print:pb-6 print:pt-6">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        {/* Header */}
        <Eyebrow>Resume · 简历</Eyebrow>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-5xl font-medium tracking-tight text-text-primary md:text-7xl">
              杨秀龙
            </h2>
            <p className="mt-2 text-sm text-muted md:text-base">Xiulong Yang</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 md:gap-6">
            <div className="grid grid-cols-[auto_auto] gap-x-4 md:gap-x-6">
              <CopyContactButton label="电话" value="19163309757" />
              <a
                href="mailto:3289004205@qq.com"
                className="flex flex-col gap-1 rounded-md text-text-primary transition-colors hover:text-muted"
              >
                <span className="text-sm font-medium">邮箱</span>
                <span className="text-xs text-muted">3289004205@qq.com</span>
              </a>
            </div>
            <img
              src="/photo.jpg"
              alt="杨秀龙"
              className="aspect-[3/4] h-32 rounded-2xl border border-stroke bg-surface object-cover md:h-40"
            />
          </div>
        </div>

        {/* Summary */}
        <div className="mt-10 print:mt-6">
          <h3 className="text-2xl font-medium text-text-primary">个人总结</h3>
          <p className="mt-4 max-w-5xl text-base leading-relaxed text-muted md:text-lg">{SUMMARY}</p>
        </div>

        {/* Skills */}
        <div className="mt-16 print:mt-8">
          <h3 className="text-2xl font-medium text-text-primary">核心技能</h3>
          <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-3">
            {SKILL_GROUPS.map((g) => (
              <div key={g.title}>
                <h4 className="mb-3 text-sm uppercase tracking-[0.2em] text-muted">
                  {g.title}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-stroke bg-surface px-3 py-1.5 text-xs text-text-primary"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div className="mt-16 print:mt-8">
          <h3 className="text-2xl font-medium text-text-primary">工作经历</h3>
          <div className="mt-6 flex flex-col gap-8 border-t border-stroke pt-8">
            {EXPERIENCE.map((e) => (
              <div
                key={e.company}
                className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between"
              >
                <div className="max-w-2xl">
                  <h4 className="text-lg text-text-primary">{e.role}</h4>
                  <p className="text-sm text-muted">{e.company}</p>
                  <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 text-sm text-muted">
                    {e.points.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                </div>
                <span className="flex-shrink-0 text-sm text-muted md:text-right">
                  {e.period}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Projects */}
        <div className="mt-16 print:mt-8">
          <h3 className="text-2xl font-medium text-text-primary">项目经历</h3>
          <div className="mt-6 flex flex-col gap-8 border-t border-stroke pt-8">
            {PROJECTS.map((p) => (
              <div
                key={p.title}
                className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between"
              >
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-3">
                    <h4 className="text-lg text-text-primary">{p.title}</h4>
                    <span className="rounded-full border border-stroke bg-surface px-2.5 py-0.5 text-xs text-muted">
                      {p.role}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted">
                    {p.company}{p.period && ` · ${p.period}`}
                  </p>
                  <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 text-sm text-muted">
                    {p.points.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                  <p className="mt-3 rounded-lg border border-emerald-300/20 bg-emerald-400/10 px-3 py-2 text-sm leading-relaxed text-emerald-100 print:text-emerald-900">
                    {p.result}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mt-16 print:mt-8">
          <h3 className="text-2xl font-medium text-text-primary">教育经历</h3>
          <div className="mt-6 flex items-start justify-between border-t border-stroke pt-8">
            <div>
              <h4 className="text-lg text-text-primary">{EDUCATION.school}</h4>
              <p className="text-sm text-muted">{EDUCATION.degree}</p>
            </div>
            <span className="text-sm text-muted">{EDUCATION.period}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
