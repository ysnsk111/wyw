(() => {
  const translations = {
    en: {
      navLibraries: "Libraries", navQuickstart: "Quick start", navPrinciples: "Principles", navOfficial: "Official site ↗",
      heroKicker: "A SMALL FOUNDATION. A CLEAR RECORD.", heroOverline: "PROJECT RECORD · PYTHON LIBRARIES · v0.1.0", heroTitle: "Built with<br><em>intention.</em>",
      heroLede: "Five focused libraries for agent systems: explicit time semantics, evidence-aware memory, reviewable distillation, provider-neutral model metadata, and cautious text redaction. Small pieces, clear contracts, and no bundled runtime service.",
      explore: "Explore the libraries", viewSource: "View source ↗", officialLink: "Veyino official site ↗", terminalCaption: "The repository is preserved as a public engineering reference.", replay: "↻ Replay the note",
      introLabel: "01 / THE PROJECT", introTitle: "What is WYW<span class=\"accent\">?</span>", introStatement: "WYW is a small collection of Python libraries for agent systems that need explicit boundaries around time, evidence, model-provider integration, and sensitive text.",
      introA: "The project brings together five focused packages: temporal semantics, evidence-aware memory records, human-reviewed distillation proposals, provider-neutral model contracts, and heuristic text redaction.", introB: "The project is preserved here as a public engineering reference. Its source remains available to inspect, learn from, and reuse under its license; no ongoing release schedule is promised.",
      toolkitLabel: "02 / THE TOOLKIT", toolkitTitle: "Five libraries.<br><em>One considered foundation.</em>", toolkitAside: "Independent by design.<br>Composable by choice.",
      temporalDesc: "Give events two clocks: when they happened, and when the system learned about them.", memoryDesc: "Keep a claim attached to what supports it—and distinguish observation, report, inference, and the unknown.", distillDesc: "Turn source material into reviewable proposals—not silent writes to a memory store.", providerDesc: "Describe models and register adapters through provider-neutral contracts, without putting secrets in metadata.", redactDesc: "Make a conservative first pass over common credential and contact patterns before text is shared.", api: "API & example",
      quickLabel: "03 / GET STARTED", quickTitle: "Read the source.<br><em>Reuse what helps.</em>", quickDesc: "The source remains public. Clone it to inspect the implementation, run the tests, or install the packages locally. No ongoing release schedule is promised, and no hosted runtime is required.",
      cloneTab: "Fresh clone", pullTab: "Update existing", installTab: "Install libraries", copy: "Copy command ↗", copyDone: "Copied ✓",
      principlesLabel: "04 / DESIGN PRINCIPLES", principlesTitle: "Care, expressed<br><em>as engineering.</em>", principlesAside: "Not a promise of magic.<br>A set of boundaries you can inspect.",
      principle1: "Evidence over assumption", principle1Desc: "Keep source references and epistemic labels visible. Unknown should remain unknown.", principle2: "Review before persistence", principle2Desc: "Distillation produces proposals. Applications decide when and how a human approves them.", principle3: "Small, composable pieces", principle3Desc: "Use one library or combine all five. No provider credentials or hosted runtime are bundled in.", principle4: "Honest privacy boundaries", principle4Desc: "Redaction is heuristic, not guaranteed anonymization. Sensitive material still needs careful review.",
      closingLabel: "05 / PRESERVED IN PUBLIC", closingTitle: "A small project,<br><em>kept in the open.</em>", closingDesc: "The source, design choices, and known limitations remain available as a public reference—open to inspection and reuse under GPL-3.0-only. This page records the work without promising an ongoing release schedule.", repository: "Explore the repository ↗", release: "Release v0.1.0 ↗", footerLine: "A public engineering record of five focused Python libraries.",
      noteClone: "Clone the public repository, then enter the project directory.", notePull: "Fetch the latest visible commits without creating an implicit merge commit.", noteInstall: "Install the preserved source packages locally. You can install only the package directories your application needs.",
      terminalDate: "24 DEC 2026", terminalMeta: "PROJECT NOTE"
    },
    zh: {
      navLibraries: "五个基础库", navQuickstart: "快速开始", navPrinciples: "设计原则", navOfficial: "官方网站 ↗",
      heroKicker: "一组小工具，一份清晰的工程记录。", heroOverline: "项目记录 · Python 基础库 · v0.1.0", heroTitle: "认真构建。<br><em>清楚留存。</em>",
      heroLede: "五个面向 Agent 系统的轻量基础库：明确时间语义、保留记忆证据、生成可审核的蒸馏提案、抽象模型提供商，并对敏感文本进行谨慎的初步脱敏。边界清晰，不捆绑运行时服务。",
      explore: "探索五个基础库", viewSource: "查看源代码 ↗", officialLink: "访问 Veyino 官方网站 ↗", terminalCaption: "项目已作为公开的工程资料保存。", replay: "↻ 重播项目说明",
      introLabel: "01 / 项目介绍", introTitle: "WYW 是什么<span class=\"accent\">？</span>", introStatement: "WYW 是一组面向 Agent 系统的 Python 基础库，为时间、证据、模型接入与敏感文本处理建立明确边界。",
      introA: "项目由五个职责明确的软件包组成：时间语义、带证据来源的记忆记录、需经人工审核的蒸馏提案、与提供商无关的模型接口，以及启发式文本脱敏。", introB: "项目在此以公开的工程资料形式留存。源代码仍可供阅读、学习，并在许可证允许的范围内复用；本项目不再承诺持续发布计划。",
      toolkitLabel: "02 / 五个基础库", toolkitTitle: "五个基础库。<br><em>一套审慎的基础。</em>", toolkitAside: "独立设计。<br>按需组合。",
      temporalDesc: "为事件保留两种时间：事情实际发生的时间，以及系统获知它的时间。", memoryDesc: "让记忆声明始终关联其依据，并区分观察、用户陈述、推断与未知。", distillDesc: "将来源材料转化为可审核的提案，而不是悄悄写入记忆库。", providerDesc: "通过与提供商无关的协议描述模型、注册适配器，不把密钥放进元数据。", redactDesc: "在文本分享前，对常见凭据和联系方式模式进行保守的初步识别与脱敏。", api: "接口与示例",
      quickLabel: "03 / 快速开始", quickTitle: "阅读源代码。<br><em>按需复用。</em>", quickDesc: "源代码仍保持公开。你可以克隆代码、检查实现、运行测试，或在本地安装需要的软件包。本项目不承诺持续发布，也不需要额外的托管服务。",
      cloneTab: "首次克隆", pullTab: "更新已有仓库", installTab: "安装基础库", copy: "复制命令 ↗", copyDone: "已复制 ✓",
      principlesLabel: "04 / 设计原则", principlesTitle: "让关怀，<br><em>成为工程实践。</em>", principlesAside: "不承诺魔法。<br>只提供可检查的边界。",
      principle1: "证据优先于假设", principle1Desc: "保留来源引用和认知状态。未知的信息就应该继续保持未知。", principle2: "持久化前先审核", principle2Desc: "蒸馏只生成提案。由应用决定何时、以及如何获得人工确认。", principle3: "小而可组合的构件", principle3Desc: "可以只用一个库，也可以组合全部五个。不捆绑提供商凭据或托管运行环境。", principle4: "诚实的隐私边界", principle4Desc: "脱敏基于启发式规则，并不保证匿名化。敏感材料仍然需要仔细检查。",
      closingLabel: "05 / 公开留存", closingTitle: "一个小项目，<br><em>清楚地留在这里。</em>", closingDesc: "源代码、设计取舍与已知边界都作为公开资料留存，供后来者检查、学习，并在 GPL-3.0-only 许可证允许的范围内复用。这里记录的是已经完成的一段工程工作，并不承诺持续发布。", repository: "查看项目仓库 ↗", release: "v0.1.0 发布记录 ↗", footerLine: "五个 Python 基础库，一份公开的工程记录。",
      noteClone: "克隆公开仓库，然后进入项目目录。", notePull: "拉取当前可见的提交，并使用 --ff-only 避免隐式创建合并提交。", noteInstall: "从留存的源代码中本地安装软件包，也可以只安装应用实际需要的部分。",
      terminalDate: "2026年12月24日", terminalMeta: "项目说明"
    }
  };
  const $ = (s) => document.querySelector(s);
  const terminal = $("#terminal-text"), replay = $("#replay-terminal"), caption = $("#terminal-caption"), terminalMetaLabel = $("#terminal-meta-label"), terminalDate = $("#terminal-date");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let runId = 0, language = "en";
  const statementText = () => language === "zh" ? "认真构建。保留依据。留下清晰记录。" : "Build carefully. Keep evidence. Leave a clear record.";
  const wait = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));
  async function typeText(text, token, speed = 52) { for (const char of text) { if (token !== runId) return; terminal.textContent += char; await wait(speed); } }
  async function playTerminal() {
    const token = ++runId, line = statementText();
    if (reduceMotion) { terminal.textContent = line; caption.textContent = translations[language].terminalCaption; return; }
    terminal.textContent = "";
    caption.textContent = language === "zh" ? "项目说明。" : "A project note.";
    await typeText(line, token);
    if (token === runId) caption.textContent = translations[language].terminalCaption;
  }
  const commands={clone:{text:"git clone https://github.com/ysnsk111/wyw.git\ncd wyw",noteKey:"noteClone"},pull:{text:"cd wyw\ngit pull --ff-only origin main",noteKey:"notePull"},install:{text:"python -m pip install -e ./packages/wyw_temporal -e ./packages/wyw_memory -e ./packages/wyw_distillation -e ./packages/wyw_providers -e ./packages/wyw_redaction",noteKey:"noteInstall"}};
  let selected="clone";
  const commandNode=$("#install-command"),noteNode=$("#code-note"),copyButton=$("#copy-command");
  function updateCommand(){const c=commands[selected];commandNode.textContent=c.text;noteNode.textContent=translations[language][c.noteKey];}
  document.querySelectorAll(".code-tab").forEach(tab=>tab.addEventListener("click",()=>{document.querySelectorAll(".code-tab").forEach(x=>{x.classList.remove("active");x.setAttribute("aria-selected","false")});tab.classList.add("active");tab.setAttribute("aria-selected","true");selected=tab.dataset.code;updateCommand()}));
  copyButton.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(commands[selected].text);copyButton.textContent=translations[language].copyDone;window.setTimeout(()=>{copyButton.textContent=translations[language].copy},1600)}catch{copyButton.textContent=language==="zh"?"请手动选择命令":"Select the command to copy"}});
  function applyLanguage(next){language=next;document.documentElement.lang=next==="zh"?"zh-CN":"en";document.title=next==="zh"?"WYW — 一份清晰的工程记录。":"WYW — A considered foundation.";const d=translations[next];
    const map={".hero-kicker":d.heroKicker,".overline":d.heroOverline,".hero h1":d.heroTitle,".hero-lede":d.heroLede,".intro-grid .section-label":d.introLabel,".intro-grid h2":d.introTitle,".intro-statement":d.introStatement,".intro-columns p:first-child":d.introA,".intro-columns p:last-child":d.introB,".libraries-section .section-label":d.toolkitLabel,".section-heading h2":d.toolkitTitle,".section-aside":d.toolkitAside,".quickstart-copy .section-label":d.quickLabel,".quickstart-copy h2":d.quickTitle,".quickstart-copy>p:not(.section-label)":d.quickDesc,".principles-heading .section-label":d.principlesLabel,".principles-heading h2":d.principlesTitle,".principles-heading .section-aside":d.principlesAside,".closing-inner .section-label":d.closingLabel,".closing-inner h2":d.closingTitle,".closing-inner>p:not(.section-label)":d.closingDesc,".footer>span:nth-of-type(1)":d.footerLine,"#terminal-caption":d.terminalCaption,"#replay-terminal":d.replay};
    for(const [sel,value] of Object.entries(map)){const el=$(sel);if(el)el.innerHTML=value;}
    const nav=document.querySelectorAll(".topbar nav a");[d.navLibraries,d.navQuickstart,d.navPrinciples,d.navOfficial].forEach((v,i)=>{if(nav[i])nav[i].textContent=v});
    const heroButtons=document.querySelectorAll(".hero-actions a");if(heroButtons[0])heroButtons[0].innerHTML=d.explore+" <span>↓</span>";if(heroButtons[2])heroButtons[2].textContent=d.officialLink;
    const libDesc=[d.temporalDesc,d.memoryDesc,d.distillDesc,d.providerDesc,d.redactDesc];document.querySelectorAll(".library-main>p").forEach((el,i)=>el.textContent=libDesc[i]);document.querySelectorAll(".api-detail summary").forEach(el=>el.textContent=d.api);
    const tabs=document.querySelectorAll(".code-tab");[d.cloneTab,d.pullTab,d.installTab].forEach((v,i)=>{if(tabs[i])tabs[i].textContent=v});copyButton.textContent=d.copy;updateCommand();
    const principles=document.querySelectorAll(".principle-grid>div");[d.principle1,d.principle2,d.principle3,d.principle4].forEach((v,i)=>{if(principles[i])principles[i].querySelector("h3").textContent=v});[d.principle1Desc,d.principle2Desc,d.principle3Desc,d.principle4Desc].forEach((v,i)=>{if(principles[i])principles[i].querySelector("p").textContent=v});
    const closeLinks=document.querySelectorAll(".closing-actions a");if(closeLinks[0])closeLinks[0].textContent=d.repository;if(closeLinks[1])closeLinks[1].textContent=d.release;
    const languageButton=$(".language-toggle");languageButton.textContent=next==="en"?"中文":"EN";languageButton.setAttribute("aria-label",next==="en"?"Switch to Chinese":"Switch to English");languageButton.setAttribute("aria-pressed",String(next==="zh"));languageButton.title=next==="en"?"Switch to Chinese":"Switch to English";
    const replayLabel=$("#replay-terminal");if(replayLabel)replayLabel.textContent=d.replay;
    if (terminalMetaLabel) terminalMetaLabel.textContent = d.terminalMeta;
    if (terminalDate) terminalDate.textContent = d.terminalDate;
    const metaDescription = $('meta[name="description"]');
    if (metaDescription) metaDescription.content = next === "zh" ? "WYW 是一份公开的工程记录，收录五个面向 Agent 系统的 Python 基础库，涵盖时间语义、带证据的记忆、可审核蒸馏、模型接口与文本脱敏。" : "WYW is a public project record for five focused Python libraries: temporal semantics, evidence-aware memory, reviewable distillation, provider-neutral model metadata, and heuristic text redaction.";
    runId++;terminal.textContent=statementText();caption.textContent=d.terminalCaption;
  }
  $(".language-toggle").addEventListener("click",(event)=>{event.preventDefault();applyLanguage(language==="en"?"zh":"en")});
  replay.addEventListener("click",playTerminal);applyLanguage("en");playTerminal();
  const themeButton=$(".theme-toggle");themeButton.addEventListener("click",()=>{const dark=document.body.classList.toggle("dark");themeButton.setAttribute("aria-label",dark?"Switch to light theme":"Switch to dark theme")});
})();