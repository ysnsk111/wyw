(() => {
  const terminal = document.getElementById("terminal-text");
  const replay = document.getElementById("replay-terminal");
  const caption = document.getElementById("terminal-caption");
  const initial = "我（们）喜爱 WYW，以及她的一切。";
  const finalText = "我（们）热爱 WYW，以及维护她的一切。";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let runId = 0;
  const wait = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));
  async function typeText(text, token, speed = 72) {
    for (const char of text) { if (token !== runId) return; terminal.textContent += char; await wait(speed); }
  }
  async function erase(count, token, speed = 95) {
    for (let i = 0; i < count; i += 1) { if (token !== runId) return; terminal.textContent = Array.from(terminal.textContent).slice(0, -1).join(""); await wait(speed); }
  }
  async function playTerminal() {
    const token = ++runId;
    if (reduceMotion) { terminal.textContent = finalText; caption.textContent = "Some commitments are better shown in what we keep building."; return; }
    terminal.textContent = ""; caption.textContent = "A first draft.";
    await typeText(initial, token, 78); if (token !== runId) return;
    await wait(2100); caption.textContent = "A small correction.";
    await erase("喜爱".length, token, 150); await typeText("热爱", token, 170);
    await wait(1050); await erase("她的一切。".length, token, 105); await typeText("维护她的一切。", token, 105);
    await wait(350); if (token === runId) caption.textContent = "Some commitments are better shown in what we keep building.";
  }
  if (replay) replay.addEventListener("click", playTerminal);
  playTerminal();
  const commands = {
    clone:{text:"git clone https://github.com/ysnsk111/wyw.git\ncd wyw",note:"Clone the public repository, then enter the project directory."},
    pull:{text:"cd wyw\ngit pull --ff-only origin main",note:"Update an existing checkout without creating an implicit merge commit."},
    install:{text:"python -m pip install -e ./packages/wyw_temporal -e ./packages/wyw_memory -e ./packages/wyw_distillation -e ./packages/wyw_providers -e ./packages/wyw_redaction",note:"Install all five editable packages. You can install only the package directories your application needs."}
  };
  const commandNode=document.getElementById("install-command"),noteNode=document.getElementById("code-note"),copyButton=document.getElementById("copy-command");
  let selectedCommand=commands.clone.text;
  document.querySelectorAll(".code-tab").forEach((tab)=>tab.addEventListener("click",()=>{
    document.querySelectorAll(".code-tab").forEach((item)=>{item.classList.remove("active");item.setAttribute("aria-selected","false");});
    tab.classList.add("active");tab.setAttribute("aria-selected","true");
    const choice=commands[tab.dataset.code];selectedCommand=choice.text;commandNode.textContent=choice.text;noteNode.textContent=choice.note;
  }));
  copyButton.addEventListener("click",async()=>{
    try{await navigator.clipboard.writeText(selectedCommand);copyButton.textContent="Copied ✓";window.setTimeout(()=>{copyButton.innerHTML='Copy command <span>↗</span>';},1600);}
    catch{copyButton.textContent="Select the command to copy";}
  });
  const themeButton=document.querySelector(".theme-toggle");
  themeButton.addEventListener("click",()=>{const dark=document.body.classList.toggle("dark");themeButton.setAttribute("aria-label",dark?"Switch to light theme":"Switch to dark theme");});
})();