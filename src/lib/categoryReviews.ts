export interface LocaleText {
  en: string;
  zh: string;
}

export interface ReviewPick {
  slug: string;
  name: string;
  label: LocaleText;
  summary: LocaleText;
}

export interface ReviewRow {
  slug: string;
  name: string;
  bestFor: LocaleText;
  freeTier: LocaleText;
  commercial: LocaleText;
  strengths: LocaleText;
  pricing: LocaleText;
}

export interface CategoryReview {
  slug: "voice" | "video";
  metaDescription: LocaleText;
  kicker: LocaleText;
  intro: LocaleText;
  verdict: LocaleText;
  picks: ReviewPick[];
  comparison: ReviewRow[];
  dimensions: { label: LocaleText; desc: LocaleText }[];
  scenarios: { scenario: LocaleText; recommendation: LocaleText; slugs: string[] }[];
  faq: { q: LocaleText; a: LocaleText }[];
  related: { slug: string; title: LocaleText }[];
  toolListTitle: LocaleText;
  toolListNote: LocaleText;
  lastChecked: string;
}

const voiceReview: CategoryReview = {
  slug: "voice",
  metaDescription: {
    en: "ElevenLabs, Murf, PlayHT, Speechify and more compared by use case, free tier, commercial licensing, and workflow fit. Updated December 2026.",
    zh: "ElevenLabs、Murf、PlayHT、Speechify 等语音工具按场景、免费额度、商用授权和工作流对比，2026 年 12 月更新。",
  },
  kicker: {
    en: "Editor review · voice AI",
    zh: "编辑评测 · 语音 AI",
  },
  intro: {
    en: "Voice tools are not one category. Text-to-speech for narration, voice cloning for dubbing, reading tools for accessibility, and real-time voice changers solve different jobs. This page compares the tools we would shortlist for real work, then lists the rest of the directory.",
    zh: "语音工具不是一个品类。旁白配音、声音克隆、听读工具、实时变声解决的是不同问题。这一页只对比真正会进入候选名单的工具，完整目录放在下方。",
  },
  verdict: {
    en: "If you want one tool for quality and range, start with ElevenLabs. Murf is easier for scripted corporate voiceover, PlayHT is the stronger API-first option, and Speechify is the one to try for listening rather than producing audio.",
    zh: "只选一个、要求质量和覆盖面：先试 ElevenLabs。脚本化企业配音用 Murf 更顺，API 批量生成优先看 PlayHT，听读场景则应该试 Speechify，而不是把它当配音工具。",
  },
  picks: [
    {
      slug: "elevenlabs",
      name: "ElevenLabs",
      label: { en: "Best overall", zh: "综合首选" },
      summary: {
        en: "The most natural voices in the directory, with cloning, dubbing, and an API. Pricing scales with characters, so long-form projects need a budget check.",
        zh: "目录里自然度最稳的选择，克隆、配音和 API 都有。按字符计费，长内容项目要先算预算。",
      },
    },
    {
      slug: "murf",
      name: "Murf AI",
      label: { en: "Best for scripted voiceover", zh: "脚本配音首选" },
      summary: {
        en: "A studio-style workflow: paste a script, assign voices, adjust pacing, and export. Less experimental than ElevenLabs, easier for a team producing training or ad reads.",
        zh: "工作室式流程：贴脚本、分配声音、调节奏、导出。比 ElevenLabs 少一点实验性，更适合团队批量做培训或广告配音。",
      },
    },
    {
      slug: "playht",
      name: "PlayHT",
      label: { en: "Best for API and cloning", zh: "API 与克隆首选" },
      summary: {
        en: "A practical choice when audio generation has to sit inside a product: low-latency API, cloning, and multi-language output without a heavy UI.",
        zh: "要把语音生成接进产品时更实际：低延迟 API、克隆、多语言输出，不需要围着界面转。",
      },
    },
    {
      slug: "speechify",
      name: "Speechify",
      label: { en: "Best for listening", zh: "听读首选" },
      summary: {
        en: "Built for consuming text, not producing a voiceover. Good fit for accessibility, research reading, and turning documents into audio on the go.",
        zh: "它是用来“听”的，不是用来做配音的。适合无障碍、读论文和把文档变成通勤音频。",
      },
    },
  ],
  comparison: [
    {
      slug: "elevenlabs",
      name: "ElevenLabs",
      bestFor: { en: "Overall quality, cloning, dubbing", zh: "综合质量、克隆、配音" },
      freeTier: { en: "Yes, limited credits", zh: "有，额度有限" },
      commercial: { en: "Paid plans; check terms", zh: "付费方案，按条款" },
      strengths: { en: "Naturalness, cloning, multilingual, API", zh: "自然度、克隆、多语言、API" },
      pricing: { en: "Free / paid plans", zh: "免费版 / 付费方案" },
    },
    {
      slug: "murf",
      name: "Murf AI",
      bestFor: { en: "Scripted voiceover and team workflow", zh: "脚本配音与团队流程" },
      freeTier: { en: "Yes, limited credits", zh: "有，额度有限" },
      commercial: { en: "Paid plans; check terms", zh: "付费方案，按条款" },
      strengths: { en: "Timeline editing, pacing, team handoff", zh: "时间线编辑、节奏控制、团队协作" },
      pricing: { en: "Free / paid plans", zh: "免费版 / 付费方案" },
    },
    {
      slug: "playht",
      name: "PlayHT",
      bestFor: { en: "API integration and batch generation", zh: "API 集成与批量生成" },
      freeTier: { en: "Yes, limited credits", zh: "有，额度有限" },
      commercial: { en: "Paid plans; check terms", zh: "付费方案，按条款" },
      strengths: { en: "Low-latency API, cloning, multilingual", zh: "低延迟 API、克隆、多语言" },
      pricing: { en: "Free / paid plans", zh: "免费版 / 付费方案" },
    },
    {
      slug: "speechify",
      name: "Speechify",
      bestFor: { en: "Listening, reading, accessibility", zh: "听读、无障碍、个人效率" },
      freeTier: { en: "Yes, basic features", zh: "有，基础功能" },
      commercial: { en: "Personal use; confirm before publishing", zh: "偏个人使用，商用先确认" },
      strengths: { en: "Web and document reading, cross-device", zh: "网页与文档朗读、跨设备" },
      pricing: { en: "Free / paid plans", zh: "免费版 / 付费方案" },
    },
    {
      slug: "naturalreader",
      name: "NaturalReader",
      bestFor: { en: "Document reading and study", zh: "文档朗读与学习" },
      freeTier: { en: "Yes, basic voices", zh: "有，基础语音" },
      commercial: { en: "Confirm before publishing", zh: "商用前需确认" },
      strengths: { en: "PDF and web import, simple workflow", zh: "PDF/网页导入、流程简单" },
      pricing: { en: "Free / paid plans", zh: "免费版 / 付费方案" },
    },
    {
      slug: "resemble",
      name: "Resemble AI",
      bestFor: { en: "Enterprise custom voices", zh: "企业定制声音" },
      freeTier: { en: "Sales-assisted trial", zh: "需联系销售试用" },
      commercial: { en: "Enterprise licensing", zh: "企业授权" },
      strengths: { en: "Custom voices, API, detection tools", zh: "定制声音、API、检测工具" },
      pricing: { en: "Custom pricing", zh: "定制报价" },
    },
  ],
  dimensions: [
    {
      label: { en: "Naturalness", zh: "自然度" },
      desc: {
        en: "Listen for sentence breaks, emphasis, and how the voice handles numbers and names. A demo sentence is not enough; test your own script.",
        zh: "重点听断句、重音，以及数字和人名读得对不对。演示句听不出问题，要用自己的脚本试。",
      },
    },
    {
      label: { en: "Language and accent", zh: "语言与口音" },
      desc: {
        en: "Check the specific language pair you need, not the total language count. Chinese prosody and English brand names in the same sentence are a good stress test.",
        zh: "看你需要的那一对语言，而不是语言总数。一句话里同时有中文语感和英文品牌名，最能暴露问题。",
      },
    },
    {
      label: { en: "Cloning and consent", zh: "克隆与授权" },
      desc: {
        en: "Cloning quality varies, but the bigger question is consent and commercial rights. Keep written permission for every voice you clone.",
        zh: "克隆质量因工具而异，但更重要的是授权和商用权利。每一个克隆声音都要有书面许可。",
      },
    },
    {
      label: { en: "Workflow and API", zh: "工作流与 API" },
      desc: {
        en: "A web UI is fine for a few clips; a product needs an API, stable output formats, and clear rate limits.",
        zh: "做几条音频用界面就够了；接进产品则需要 API、稳定的输出格式和明确的限流。",
      },
    },
    {
      label: { en: "Price at your volume", zh: "按用量算价格" },
      desc: {
        en: "Character-based pricing looks cheap until you generate a 20,000-word audiobook. Estimate monthly characters before comparing plan prices.",
        zh: "按字符计费看起来便宜，直到你要生成两万字有声书。先估每月字符量，再比套餐价格。",
      },
    },
  ],
  scenarios: [
    {
      scenario: { en: "Podcast and audiobook", zh: "播客与有声书" },
      recommendation: {
        en: "Start with ElevenLabs for the main narration, and keep Murf as the fallback when you need a more controlled studio workflow.",
        zh: "主旁白先用 ElevenLabs；需要更可控的工作室流程时，用 Murf 作为备选。",
      },
      slugs: ["elevenlabs", "murf"],
    },
    {
      scenario: { en: "Short video voiceover", zh: "短视频配音" },
      recommendation: {
        en: "ElevenLabs for quality, PlayHT when the clips are generated in batches by a script.",
        zh: "追求质量用 ElevenLabs；批量脚本生成用 PlayHT。",
      },
      slugs: ["elevenlabs", "playht"],
    },
    {
      scenario: { en: "Study and accessibility", zh: "学习与无障碍" },
      recommendation: {
        en: "Speechify for everyday listening across devices; NaturalReader if the main job is importing PDFs and textbooks.",
        zh: "日常跨设备听读用 Speechify；主要导入 PDF 和教材就用 NaturalReader。",
      },
      slugs: ["speechify", "naturalreader"],
    },
    {
      scenario: { en: "Enterprise custom voice", zh: "企业定制声音" },
      recommendation: {
        en: "Resemble AI is built for this, but expect a sales process, a custom quote, and a compliance review.",
        zh: "Resemble AI 就是为这个场景做的，但要做好销售流程、定制报价和合规审核的准备。",
      },
      slugs: ["resemble"],
    },
  ],
  faq: [
    {
      q: { en: "Can I use the free tier commercially?", zh: "免费版能商用吗？" },
      a: {
        en: "Usually not, or only with attribution. ElevenLabs, Murf, and PlayHT all tie commercial rights to paid plans or specific terms. Read the current license before publishing, especially for client work.",
        zh: "通常不行，或者需要署名。ElevenLabs、Murf、PlayHT 的商用权利都跟付费方案或具体条款绑定。对外发布前读当前条款，接商单尤其要确认。",
      },
    },
    {
      q: { en: "Which tool handles Chinese best?", zh: "哪个工具的中文最好？" },
      a: {
        en: "ElevenLabs, Murf, and PlayHT all support Chinese, but prosody and pronunciation differ by voice. Test a paragraph with names, numbers, and a question, and compare the same script across tools.",
        zh: "ElevenLabs、Murf、PlayHT 都支持中文，但不同声音的语感和多音字表现差别很大。用一段包含人名、数字和疑问句的稿子，在几个工具里读同一遍再比。",
      },
    },
    {
      q: { en: "Do I need an API?", zh: "一定要用 API 吗？" },
      a: {
        en: "Only if audio generation is part of a product or a recurring batch job. For a handful of clips, the web editor is faster. PlayHT, ElevenLabs, and Resemble are the API-first options here.",
        zh: "只有把语音生成接进产品，或需要定期批量生成时才需要。几条音频用网页编辑器更快。这一组里 API 优先的是 PlayHT、ElevenLabs 和 Resemble。",
      },
    },
    {
      q: { en: "What should I check before cloning a voice?", zh: "克隆声音前要确认什么？" },
      a: {
        en: "Written consent from the speaker, the intended use, and the commercial terms of the plan. Also check whether the tool adds a watermark or requires verification for cloning.",
        zh: "说话人的书面同意、具体用途、以及套餐的商用条款。还要确认工具是否加水印、是否要求身份验证。",
      },
    },
  ],
  related: [
    {
      slug: "best-ai-voice-generators",
      title: {
        en: "Best 8 AI Voice Generators and Text-to-Speech Tools in 2026",
        zh: "2026 年最值得推荐的 8 款 AI 语音生成器和 TTS 工具",
      },
    },
    {
      slug: "elevenlabs-vs-playht-vs-murf-ai-voice-generation-compared",
      title: {
        en: "ElevenLabs vs PlayHT vs Murf AI: Voice Generation Compared",
        zh: "ElevenLabs vs PlayHT vs Murf AI：AI 语音生成平台横向对比",
      },
    },
    {
      slug: "ai-voice-tools-compared",
      title: {
        en: "AI Voice Generators Compared: ElevenLabs, Murf, and Speechify",
        zh: "AI 语音生成工具横评：ElevenLabs、Murf 与 Speechify 谁更强",
      },
    },
  ],
  toolListTitle: { en: "All voice tools in the directory", zh: "目录中的全部语音工具" },
  toolListNote: {
    en: "The list below is sorted by directory score, not by the review order above. Scores are an initial editorial rating, not benchmark results; hands-on updates will be noted when available.",
    zh: "下方列表按目录评分排序，不代表上面的推荐顺序。评分是编辑初评，不是基准测试结果；完成实测后会注明更新。",
  },
  lastChecked: "2026-12-08",
};

const videoReview: CategoryReview = {
  slug: "video",
  metaDescription: {
    en: "Runway, Pika, Descript, Synthesia, Sora and CapCut compared by generation quality, editing workflow, free tier, and commercial licensing. Updated December 2026.",
    zh: "Runway、Pika、Descript、Synthesia、Sora、CapCut 按生成质量、剪辑流程、免费额度和商用授权对比，2026 年 12 月更新。",
  },
  kicker: {
    en: "Editor review · video AI",
    zh: "编辑评测 · 视频 AI",
  },
  intro: {
    en: "Video AI splits into generation, editing, repurposing, and avatar narration. A tool that wins on a text-to-video demo may be useless for a 40-minute interview. This comparison is organized by the job, then links to the full directory below.",
    zh: "视频 AI 至少分成生成、剪辑、二创和数字人口播。文本生成视频的演示很惊艳，拿去剪 40 分钟访谈可能完全不能用。这份对比按任务组织，完整目录在下方。",
  },
  verdict: {
    en: "For a general creative workflow, start with Runway. Pika is the quicker social-clip option, Descript is the one that actually fixes editing, Synthesia owns corporate avatar videos, and Sora is worth testing when generation quality matters more than control.",
    zh: "综合创作流程先看 Runway；社媒短片段用 Pika 更快；真正解决剪辑问题的是 Descript；企业数字人视频是 Synthesia 的主场；如果更看重生成质量而不是控制力，再试 Sora。",
  },
  picks: [
    {
      slug: "runway",
      name: "Runway ML",
      label: { en: "Best overall", zh: "综合首选" },
      summary: {
        en: "The broadest set of generation and editing tools in one place. More control than most competitors, with a learning curve to match.",
        zh: "生成和编辑工具覆盖最全，控制力比多数竞品强，代价是要花时间学。",
      },
    },
    {
      slug: "pika",
      name: "Pika",
      label: { en: "Fastest social clips", zh: "社媒短片最快" },
      summary: {
        en: "Low friction for short, stylized clips. Less control over long shots, but often enough for a social post or a concept teaser.",
        zh: "做短、风格化的片段阻力最小。长镜头控制弱一些，但发社媒或做概念预告往往够用。",
      },
    },
    {
      slug: "descript",
      name: "Descript",
      label: { en: "Best for editing", zh: "剪辑首选" },
      summary: {
        en: "Edit video by editing the transcript. The least glamorous tool here, and the one that saves the most time on interviews, podcasts, and talking-head footage.",
        zh: "改文字就是改视频。它是这里最不炫的工具，却最能在访谈、播客和口播素材上省时间。",
      },
    },
    {
      slug: "synthesia",
      name: "Synthesia",
      label: { en: "Best for corporate video", zh: "企业视频首选" },
      summary: {
        en: "Avatar presenters and templates for training, onboarding, and localized explainers. Not a creative film tool, and not trying to be.",
        zh: "数字人讲师和模板，面向培训、入职和本地化解说。它不是创作型影视工具，也没打算是。",
      },
    },
  ],
  comparison: [
    {
      slug: "runway",
      name: "Runway ML",
      bestFor: { en: "Generation plus editing control", zh: "生成与编辑控制" },
      freeTier: { en: "Yes, limited credits", zh: "有，额度有限" },
      commercial: { en: "Paid plans; check terms", zh: "付费方案，按条款" },
      strengths: { en: "Model range, editing tools, motion control", zh: "模型覆盖、编辑工具、运动控制" },
      pricing: { en: "Free / paid plans", zh: "免费版 / 付费方案" },
    },
    {
      slug: "pika",
      name: "Pika",
      bestFor: { en: "Short social clips and effects", zh: "社媒短片与特效" },
      freeTier: { en: "Yes, limited credits", zh: "有，额度有限" },
      commercial: { en: "Paid plans; check terms", zh: "付费方案，按条款" },
      strengths: { en: "Fast iteration, stylized effects", zh: "快速迭代、风格化效果" },
      pricing: { en: "Free / paid plans", zh: "免费版 / 付费方案" },
    },
    {
      slug: "descript",
      name: "Descript",
      bestFor: { en: "Interview, podcast, talking-head editing", zh: "访谈、播客、口播剪辑" },
      freeTier: { en: "Yes, export limits", zh: "有，导出受限" },
      commercial: { en: "Paid plans; check terms", zh: "付费方案，按条款" },
      strengths: { en: "Transcript editing, noise removal, overdub", zh: "文本剪辑、降噪、AI 配音" },
      pricing: { en: "Free / paid plans", zh: "免费版 / 付费方案" },
    },
    {
      slug: "synthesia",
      name: "Synthesia",
      bestFor: { en: "Corporate training and avatars", zh: "企业培训与数字人" },
      freeTier: { en: "Demo or trial", zh: "演示或试用" },
      commercial: { en: "Paid plans; check terms", zh: "付费方案，按条款" },
      strengths: { en: "Avatars, templates, localization", zh: "数字人、模板、多语言" },
      pricing: { en: "Paid plans", zh: "付费方案" },
    },
    {
      slug: "sora",
      name: "Sora",
      bestFor: { en: "High-fidelity text-to-video", zh: "高质量文本生成视频" },
      freeTier: { en: "Via ChatGPT plans", zh: "随 ChatGPT 方案" },
      commercial: { en: "Per OpenAI terms", zh: "按 OpenAI 条款" },
      strengths: { en: "Visual consistency, cinematic output", zh: "画面一致性、电影感" },
      pricing: { en: "ChatGPT Plus / Pro", zh: "ChatGPT Plus / Pro" },
    },
    {
      slug: "capcut",
      name: "CapCut",
      bestFor: { en: "Low-cost editing and publishing", zh: "低成本剪辑与发布" },
      freeTier: { en: "Yes, strong free tier", zh: "有，免费功能完整" },
      commercial: { en: "Check music and asset licenses", zh: "注意音乐与素材授权" },
      strengths: { en: "Templates, captions, cross-platform", zh: "模板、字幕、跨端" },
      pricing: { en: "Free / paid plans", zh: "免费版 / 付费方案" },
    },
  ],
  dimensions: [
    {
      label: { en: "Generation quality", zh: "生成质量" },
      desc: {
        en: "Judge consistency across frames, not the first second. Motion, hands, text, and faces are where the seams show.",
        zh: "看跨帧一致性，不要只看第一秒。运动、手、文字和人脸最容易露馅。",
      },
    },
    {
      label: { en: "Control", zh: "控制力" },
      desc: {
        en: "Can you specify camera movement, keep a character consistent, and regenerate one shot without losing the rest? Control matters more as projects get longer.",
        zh: "能不能指定运镜、保持角色一致、只重生成一个镜头而不毁掉其他部分。项目越长，控制力越重要。",
      },
    },
    {
      label: { en: "Editing workflow", zh: "剪辑流程" },
      desc: {
        en: "Generation is only one step. Check import formats, timeline speed, captions, and how the tool handles long footage.",
        zh: "生成只是一步。看导入格式、时间线速度、字幕，以及长素材会不会卡。",
      },
    },
    {
      label: { en: "Length, resolution, watermark", zh: "时长、分辨率、水印" },
      desc: {
        en: "Free tiers often cap clip length, resolution, or add a watermark. Confirm the exact limits before planning a deliverable.",
        zh: "免费版常限制时长、分辨率，或加水印。承诺交付前先确认具体限制。",
      },
    },
    {
      label: { en: "Commercial rights", zh: "商用权利" },
      desc: {
        en: "The generated clip and the music or avatar used inside it may have different licenses. Check both, and keep a record of the plan you used.",
        zh: "生成片段、素材里的音乐和数字人可能适用不同授权。两边都要看，并保留使用套餐的记录。",
      },
    },
  ],
  scenarios: [
    {
      scenario: { en: "Ads and concept films", zh: "广告与概念片" },
      recommendation: {
        en: "Runway for control and iteration; Sora when the shot quality is the priority and access is not a blocker.",
        zh: "要控制和反复迭代用 Runway；画面质量优先、且能用 Sora 时再上 Sora。",
      },
      slugs: ["runway", "sora"],
    },
    {
      scenario: { en: "Social short clips", zh: "社媒短视频" },
      recommendation: {
        en: "Pika for quick generation, CapCut for the edit, captions, and publishing workflow.",
        zh: "Pika 负责快速生成，CapCut 负责剪辑、字幕和发布流程。",
      },
      slugs: ["pika", "capcut"],
    },
    {
      scenario: { en: "Interviews and podcasts", zh: "访谈与播客" },
      recommendation: {
        en: "Descript. Editing the transcript is faster than scrubbing a timeline, and the noise removal is genuinely useful.",
        zh: "选 Descript。改文字比拖时间线快，降噪也是真的能用。",
      },
      slugs: ["descript"],
    },
    {
      scenario: { en: "Corporate training", zh: "企业培训" },
      recommendation: {
        en: "Synthesia for avatar-led modules; accept that it is a production tool, not a creative film generator.",
        zh: "数字人课程用 Synthesia；接受它是生产工具，不是创作型影视生成器。",
      },
      slugs: ["synthesia"],
    },
    {
      scenario: { en: "Repurposing long videos", zh: "长视频二创" },
      recommendation: {
        en: "Opus Clip and Vizard both cut long recordings into short clips; compare caption accuracy on your own language before committing.",
        zh: "Opus Clip 和 Vizard 都能把长视频切成短片；先用自己的语言比较字幕准确率，再决定。",
      },
      slugs: ["opus-clip", "vizard"],
    },
  ],
  faq: [
    {
      q: { en: "Can I use generated video commercially?", zh: "生成的视频能商用吗？" },
      a: {
        en: "It depends on the plan and the assets inside the clip. Paid plans generally grant broader commercial use than free tiers, but music, avatars, and stock elements may carry separate terms. Keep the plan receipt and read the license.",
        zh: "取决于套餐和片段里的素材。付费方案通常比免费版授予更宽的商用权利，但音乐、数字人和模板素材可能另有条款。保留套餐记录，读清楚授权。",
      },
    },
    {
      q: { en: "Why does the same prompt give different results?", zh: "同一个提示词，为什么每次结果不一样？" },
      a: {
        en: "Generation is stochastic. Use a seed when the tool exposes one, keep a reference image, and change one variable at a time. If a shot matters, generate several takes and pick in the edit.",
        zh: "生成本身有随机性。工具支持 seed 就固定 seed，准备参考图，一次只改一个变量。重要镜头多生成几条，在剪辑里挑。",
      },
    },
    {
      q: { en: "Should prompts be in Chinese or English?", zh: "提示词用中文还是英文？" },
      a: {
        en: "English is still more reliable for most generation models, especially for camera and lighting terms. Chinese works for many tools now, but test both on your actual subject before building a workflow.",
        zh: "多数生成模型对英文更稳，尤其是运镜和灯光术语。现在不少工具也支持中文，但先用你的实际题材各试一遍，再定工作流。",
      },
    },
    {
      q: { en: "Do I need a GPU for AI video?", zh: "做 AI 视频需要 GPU 吗？" },
      a: {
        en: "Not for hosted tools like Runway, Pika, or Sora. Local open-source video generation is a different budget: 12 GB of VRAM is a practical entry point for short clips, and longer or higher-resolution work quickly needs more.",
        zh: "用 Runway、Pika、Sora 这类托管工具不需要。本地开源视频生成是另一笔账：12 GB 显存是短片段的实际起点，更长或更高分辨率很快就会不够。",
      },
    },
  ],
  related: [
    {
      slug: "best-ai-video-generators",
      title: {
        en: "Best 10 AI Video Generators and Editors in 2026",
        zh: "2026 最值得用的 10 款 AI 视频生成与剪辑工具",
      },
    },
    {
      slug: "runway-vs-pika",
      title: {
        en: "Runway ML vs Pika: AI Video Generation Compared",
        zh: "Runway ML 与 Pika：两大 AI 视频生成工具横向对比",
      },
    },
    {
      slug: "ai-video-editing-tools-guide",
      title: {
        en: "The Ultimate Guide to AI Video Editing Tools in 2026",
        zh: "2026 年 AI 视频剪辑工具终极指南",
      },
    },
  ],
  toolListTitle: { en: "All video tools in the directory", zh: "目录中的全部视频工具" },
  toolListNote: {
    en: "The list below is sorted by directory score, not by the review order above. Scores are an initial editorial rating, not benchmark results; hands-on updates will be noted when available.",
    zh: "下方列表按目录评分排序，不代表上面的推荐顺序。评分是编辑初评，不是基准测试结果；完成实测后会注明更新。",
  },
  lastChecked: "2026-12-08",
};

const reviews: Record<string, CategoryReview> = {
  voice: voiceReview,
  video: videoReview,
};

export function getCategoryReview(slug: string): CategoryReview | null {
  return reviews[slug] || null;
}
