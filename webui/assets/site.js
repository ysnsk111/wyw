(() => {
  const translations = {
    en: {
      navLibraries: "Libraries", navQuickstart: "Quick start", navPrinciples: "Principles", navOfficial: "Official site ↗",
      heroKicker: "A SMALL FOUNDATION FOR SOMETHING MEANINGFUL", heroOverline: "OPEN-SOURCE PYTHON LIBRARIES · v0.1.0", heroTitle: "Built with<br><em>care.</em>",
      heroLede: "Five focused libraries for building agents that can place events in time, keep evidence with memory, distill without guessing, work across model providers, and treat private text with care.",
      explore: "Explore the libraries", viewSource: "View source ↗", officialLink: "Veyino official site ↗", terminalCaption: "Some commitments are better shown in what we keep building.", replay: "↻ Replay the edit",
      introLabel: "01 / THE PROJECT", introTitle: "What is WYW<span class=\"accent\">?</span>", introStatement: "WYW is a set of small, reusable Python building blocks for agent systems that need more than a prompt and a model call.",
      introA: "It gives applications explicit contracts for time, evidence-aware memory, reviewable distillation proposals, provider-neutral model metadata, and first-pass text redaction.", introB: "Each package is intentionally lightweight: Python 3.9+, standard-library runtime dependencies, and clear boundaries. Bring only the pieces your application needs.",
      toolkitLabel: "02 / THE TOOLKIT", toolkitTitle: "Five libraries.<br><em>One considered foundation.</em>", toolkitAside: "Independent by design.<br>Composable by choice.",
      temporalDesc: "Give events two clocks: when they happened, and when the system learned about them.", memoryDesc: "Keep a claim attached to what supports it—and distinguish observation, report, inference, and the unknown.", distillDesc: "Turn source material into reviewable proposals—not silent writes to a memory store.", providerDesc: "Describe models and register adapters through provider-neutral contracts, without putting secrets in metadata.", redactDesc: "Make a conservative first pass over common credential and contact patterns before text is shared.", api: "API & example",
      quickLabel: "03 / GET STARTED", quickTitle: "Start small.<br><em>Build deliberately.</em>", quickDesc: "Clone the repository, install one package or all five, and compose them inside your own application. No runtime service is required.",
      cloneTab: "Fresh clone", pullTab: "Update existing", installTab: "Install libraries", copy: "Copy command ↗", copyDone: "Copied ✓",
      principlesLabel: "04 / DESIGN PRINCIPLES", principlesTitle: "Care, expressed<br><em>as engineering.</em>", principlesAside: "Not a promise of magic.<br>A set of boundaries you can inspect.",
      principle1: "Evidence over assumption", principle1Desc: "Keep source references and epistemic labels visible. Unknown should remain unknown.", principle2: "Review before persistence", principle2Desc: "Distillation produces proposals. Applications decide when and how a human approves them.", principle3: "Small, composable pieces", principle3Desc: "Use one library or combine all five. No provider credentials or hosted runtime are bundled in.", principle4: "Honest privacy boundaries", principle4Desc: "Redaction is heuristic, not guaranteed anonymization. Sensitive material still needs careful review.",
      closingLabel: "05 / CONTINUE THE WORK", closingTitle: "For what matters,<br><em>we keep building.</em>", closingDesc: "WYW is an open foundation. Its direction is shaped by the systems people build with it—and by the care they choose to put into those systems.", repository: "Explore the repository ↗", release: "Release v0.1.0 ↗", footerLine: "Five libraries. One thoughtful foundation.",
      noteClone: "Clone the public repository, then enter the project directory.", notePull: "Update an existing checkout without creating an implicit merge commit.", noteInstall: "Install all five editable packages. You can install only the package directories your application needs.",
      terminalDate: "14 DEC 2026", terminalMeta: "A NOTE TO SELF"
    },
    zh: {
      navLibraries: "五个基础库", navQuickstart: "快速开始", navPrinciples: "设计原则", navOfficial: "官方网站 ↗",
      heroKicker: "为有意义的事，构建一套小小的基础", heroOverline: "开源 Python 基础库 · v0.1.0", heroTitle: "用心<br><em>构建。</em>",
      heroLede: "五个专注而轻量的基础库，帮助 Agent 理解时间、保留记忆证据、生成可审核的蒸馏提案、适配不同模型提供商，并在分享文本前进行初步脱敏。",
      explore: "探索五个基础库", viewSource: "查看源代码 ↗", officialLink: "访问 Veyino 官方网站 ↗", terminalCaption: "有些承诺，不如体现在持续建设的事情里。", replay: "↻ 重播文字修改",
      introLabel: "01 / 项目介绍", introTitle: "WYW 是什么<span class=\"accent\">？</span>", introStatement: "WYW 是一组小型、可复用的 Python 构件，面向那些不满足于一次提示词和一次模型调用的 Agent 系统。",
      introA: "它为时间、带证据的记忆、可审核的蒸馏提案、与模型提供商无关的元数据，以及初步文本脱敏提供明确的接口约定。", introB: "每个软件包都刻意保持轻量：支持 Python 3.9+，运行时仅依赖标准库，并保持清晰的职责边界。应用需要什么，就使用什么。",
      toolkitLabel: "02 / 五个基础库", toolkitTitle: "五个基础库。<br><em>一套审慎的基础。</em>", toolkitAside: "独立设计。<br>按需组合。",
      temporalDesc: "为事件保留两种时间：事情实际发生的时间，以及系统获知它的时间。", memoryDesc: "让记忆声明始终关联其依据，并区分观察、用户陈述、推断与未知。", distillDesc: "将来源材料转化为可审核的提案，而不是悄悄写入记忆库。", providerDesc: "通过与提供商无关的协议描述模型、注册适配器，不把密钥放进元数据。", redactDesc: "在文本分享前，对常见凭据和联系方式模式进行保守的初步识别与脱敏。", api: "接口与示例",
      quickLabel: "03 / 快速开始", quickTitle: "从小处开始。<br><em>有意识地构建。</em>", quickDesc: "克隆仓库，安装一个软件包或全部五个，并在自己的应用中组合使用。不需要额外运行服务。",
      cloneTab: "首次克隆", pullTab: "更新已有仓库", installTab: "安装基础库", copy: "复制命令 ↗", copyDone: "已复制 ✓",
      principlesLabel: "04 / 设计原则", principlesTitle: "让关怀，<br><em>成为工程实践。</em>", principlesAside: "不承诺魔法。<br>只提供可检查的边界。",
      principle1: "证据优先于假设", principle1Desc: "保留来源引用和认知状态。未知的信息就应该继续保持未知。", principle2: "持久化前先审核", principle2Desc: "蒸馏只生成提案。由应用决定何时、以及如何获得人工确认。", principle3: "小而可组合的构件", principle3Desc: "可以只用一个库，也可以组合全部五个。不捆绑提供商凭据或托管运行环境。", principle4: "诚实的隐私边界", principle4Desc: "脱敏基于启发式规则，并不保证匿名化。敏感材料仍然需要仔细检查。",
      closingLabel: "05 / 继续建设", closingTitle: "为了重要的事，<br><em>我们持续构建。</em>", closingDesc: "WYW 是一套开放的基础。它将走向何处，取决于人们用它构建怎样的系统，也取决于他们愿意为这些系统投入多少认真与关怀。", repository: "查看项目仓库 ↗", release: "v0.1.0 正式发布 ↗", footerLine: "五个基础库，一套值得认真对待的基础。",
      noteClone: "克隆公开仓库，然后进入项目目录。", notePull: "更新已有仓库，并使用 --ff-only 避免隐式创建合并提交。", noteInstall: "以可编辑模式安装全部五个软件包。也可以只安装应用实际需要的包。",
      terminalDate: "2026年12月14日", terminalMeta: "写给自己的话"
    }
  };
  const $ = (s) => document.querySelector(s);
  const terminal = $("#terminal-text"), replay = $("#replay-terminal"), caption = $("#terminal-caption");
  const initial = "我（们）喜爱 WYW，以及她的一切。", finalText = "我（们）热爱 WYW，以及维护她的一切。";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let runId = 0, language = "en";
  const wait = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));
  async function typeText(text, token, speed = 72) { for (const char of text) { if (token !== runId) return; terminal.textContent += char; await wait(speed); } }
  async function erase(count, token, speed = 95) { for (let i=0;i<count;i++) { if(token!==runId)return; terminal.textContent=Array.from(terminal.textContent).slice(0,-1).join(""); await wait(speed); } }
  async function playTerminal() {
    const token=++runId;
    if(reduceMotion){terminal.textContent=finalText;caption.textContent=translations[language].terminalCaption;return;}
    terminal.textContent="";caption.textContent=language==="zh"?"初稿。":"A first draft.";
    await typeText(initial,token,78);if(token!==runId)return;await wait(2100);caption.textContent=language==="zh"?"稍作修订。":"A small correction.";
    await erase("喜爱".length,token,150);await typeText("热爱",token,170);await wait(1050);await erase("她的一切。".length,token,105);await typeText("维护她的一切。",token,105);await wait(350);
    if(token===runId)caption.textContent=translations[language].terminalCaption;
  }
  const commands={clone:{text:"git clone https://github.com/ysnsk111/wyw.git\ncd wyw",noteKey:"noteClone"},pull:{text:"cd wyw\ngit pull --ff-only origin main",noteKey:"notePull"},install:{text:"python -m pip install -e ./packages/wyw_temporal -e ./packages/wyw_memory -e ./packages/wyw_distillation -e ./packages/wyw_providers -e ./packages/wyw_redaction",noteKey:"noteInstall"}};
  let selected="clone";
  const commandNode=$("#install-command"),noteNode=$("#code-note"),copyButton=$("#copy-command");
  function updateCommand(){const c=commands[selected];commandNode.textContent=c.text;noteNode.textContent=translations[language][c.noteKey];}
  document.querySelectorAll(".code-tab").forEach(tab=>tab.addEventListener("click",()=>{document.querySelectorAll(".code-tab").forEach(x=>{x.classList.remove("active");x.setAttribute("aria-selected","false")});tab.classList.add("active");tab.setAttribute("aria-selected","true");selected=tab.dataset.code;updateCommand()}));
  copyButton.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(commands[selected].text);copyButton.textContent=translations[language].copyDone;window.setTimeout(()=>{copyButton.textContent=translations[language].copy},1600)}catch{copyButton.textContent=language==="zh"?"请手动选择命令":"Select the command to copy"}});
  function applyLanguage(next){language=next;document.documentElement.lang=next==="zh"?"zh-CN":"en";document.title=next==="zh"?"WYW — 用心构建。":"WYW — Built with care.";const d=translations[next];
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
    runId++;terminal.textContent=finalText;caption.textContent=d.terminalCaption;
  }
  $(".language-toggle").addEventListener("click",(event)=>{event.preventDefault();applyLanguage(language==="en"?"zh":"en")});
  replay.addEventListener("click",playTerminal);applyLanguage("en");playTerminal();
  const themeButton=$(".theme-toggle");themeButton.addEventListener("click",()=>{const dark=document.body.classList.toggle("dark");themeButton.setAttribute("aria-label",dark?"Switch to light theme":"Switch to dark theme")});
})();
