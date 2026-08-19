// dsh-design-styles — 设计风格参考：主流视觉风格与选用建议。纯 Node 知识库。
import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "设计风格";
const inject = ["tools"];

const STYLES = [
  { id: "flat", name: "扁平化", en: "Flat Design", desc: "无阴影无渐变，纯色块 + 简洁几何，加载快、清晰。", fit: "企业产品、后台、工具类应用。" },
  { id: "skeuomorphism", name: "拟物化", en: "Skeuomorphism", desc: "模拟真实材质与光影，质感强、识别直观。", fit: "图标、游戏、复古界面。" },
  { id: "neumorphism", name: "新拟态", en: "Neumorphism", desc: "柔和凸起/凹陷的同色阴影，极简高级但对比度弱。", fit: "卡片、控制面板（需注意无障碍）。" },
  { id: "glassmorphism", name: "玻璃拟态", en: "Glassmorphism", desc: "半透明毛玻璃 + 模糊 + 高光，科技感、层次丰富。", fit: "登录页、仪表盘、金融科技。" },
  { id: "minimalism", name: "极简主义", en: "Minimalism", desc: "大量留白、少元素、强层级，聚焦内容。", fit: "品牌官网、高端产品、摄影作品集。" },
  { id: "retro", name: "复古", en: "Retro/Vintage", desc: "做旧质感、复古配色与字体，怀旧个性。", fit: "品牌、包装、活动海报。" },
  { id: "brutalism", name: "野兽派", en: "Brutalism", desc: "粗犷、高对比、打破网格，反传统、冲击力强。", fit: "潮流、艺术、实验性站点。" },
  { id: "3d", name: "3D 立体", en: "3D/Claymorphism", desc: "三维渲染或黏土质感，立体生动、吸引眼球。", fit: "主视觉、插画、产品展示。" },
  { id: "gradient", name: "渐变风", en: "Gradient", desc: "大面积渐变 + 柔和色彩过渡，活力现代。", fit: "品牌视觉、启动页、营销。" },
];

const TIPS = [
  "先明确品牌调性与目标用户，再选风格，风格要服务内容而非炫技。",
  "一套产品只用一个主导风格，避免混搭造成割裂。",
  "新拟态、玻璃拟态等注意对比度与可读性，满足无障碍。",
  "趋势会变，经典（极简/扁平）更耐久；潮流风格用于营销可快速迭代。",
  "参考同行业头部产品的风格，但保留差异化。",
];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "list_design_styles",
    description: "列出主流视觉设计风格（扁平/拟物/新拟态/玻璃拟态/极简/复古/野兽派/3D/渐变），含说明与适用场景。",
    parameters: {},
    output: {
      schema: {
        type: "object", additionalProperties: false,
        properties: {
          count: { type: "integer", required: true },
          styles: { type: "array", required: true, items: { type: "object", additionalProperties: false, properties: { id: { type: "string", required: true }, name: { type: "string", required: true }, en: { type: "string", required: true }, desc: { type: "string", required: true }, fit: { type: "string", required: true } } } },
        },
      },
      render: (_a, v) => [{ type: "text", text: v.styles.map((s) => `- ${s.name}（${s.en}）：${s.desc} 适用：${s.fit}`).join("\n") }],
    },
    execute: async () => ({ count: STYLES.length, styles: STYLES.map((s) => ({ ...s })) }),
  }));

  ctx.tools.register(defineTool({
    name: "get_design_style",
    description: "查询某设计风格的说明与适用场景。`id` 传风格 id（如 flat、glassmorphism、minimalism）。",
    parameters: { id: { type: "string", required: true, description: "风格 id 或名称子串。" } },
    output: {
      schema: {
        type: "object", additionalProperties: false,
        properties: { name: { type: "string", required: true }, en: { type: "string", required: true }, desc: { type: "string", required: true }, fit: { type: "string", required: true } },
      },
      render: (_a, v) => [{ type: "text", text: `【${v.name}】${v.en}\n${v.desc}\n适用场景：${v.fit}` }],
    },
    execute: async (args) => {
      const s = STYLES.find((x) => x.id === args.id || x.name.includes(args.id) || x.en.toLowerCase().includes(String(args.id).toLowerCase()));
      if (!s) throw new Error(`未找到设计风格：${args.id}`);
      return { name: s.name, en: s.en, desc: s.desc, fit: s.fit };
    },
  }));

  ctx.tools.register(defineTool({
    name: "style_selection_tips",
    description: "返回选择设计风格的建议（先定调性、单一主导、注意对比度、经典更耐久、参考竞品）。",
    parameters: {},
    output: {
      schema: {
        type: "object", additionalProperties: false,
        properties: { tips: { type: "array", required: true, items: { type: "string" } } },
      },
      render: (_a, v) => [{ type: "text", text: "风格选择建议：\n" + v.tips.map((t) => "  - " + t).join("\n") }],
    },
    execute: async () => ({ tips: TIPS.map((t) => t) }),
  }));
}

export { apply, inject, name };
