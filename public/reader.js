"use strict";

const slot = "atlas.offline.v1";
const form = document.querySelector("form");
const passphrase = form.querySelector("input");
const submit = form.querySelector("button");
const removeButton = document.querySelector("#remove");
const content = document.querySelector("article");
const message = document.querySelector("#message");
const retry = document.querySelector("#retry");
const selected = new URL(location.href).searchParams.get("pick");
const encoder = new TextEncoder();
let candidate;

function line(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  content.append(node);
  return node;
}

async function readOnline(id) {
  const response = await fetch("/api/reading?id=" + encodeURIComponent(id), { cache: "no-store", signal: AbortSignal.timeout(12000) });
  if (!response.ok) throw new Error(response.status === 401 ? "다시 로그인해 주세요." : "온라인 원본을 불러오지 못했습니다.");
  return response.json();
}

async function keyFor(password, salt) {
  const base = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", salt, iterations: 600000, hash: "SHA-256" },
    base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}

async function storeCopy(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await keyFor(password, salt);
  const bytes = encoder.encode(JSON.stringify({ ...candidate, saved: new Date().toISOString() }));
  const data = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, bytes);
  localStorage.setItem(slot, JSON.stringify({ salt: [...salt], iv: [...iv], data: [...new Uint8Array(data)] }));
}

async function openCopy(password) {
  const data = JSON.parse(localStorage.getItem(slot));
  const key = await keyFor(password, new Uint8Array(data.salt));
  const bytes = await crypto.subtle.decrypt({ name: "AES-GCM", iv: new Uint8Array(data.iv) }, key, new Uint8Array(data.data));
  return JSON.parse(new TextDecoder().decode(bytes));
}

function present(copy) {
  content.replaceChildren();
  content.hidden = false;
  form.hidden = true;
  message.textContent = "이 기기의 보관본 · " + new Date(copy.saved).toLocaleString("ko-KR");
  line("h2", copy.name);
  line("p", copy.definition);
  line("p", copy.summary);
  line("p", copy.body);
  if (copy.comparisonTable) {
    const { caption, columns, rows } = copy.comparisonTable;
    line("h3", caption);
    for (const [label, ...values] of rows) {
      line("p", label + "\n" + values.map((v, i) => columns[i + 1] + " " + v).join(" · "));
    }
  }
  line("h3", "출처와 검토 상태");
  line("p", (copy.verification === "draft" ? "초안" : "검토 필요") + " · " + copy.aiAssistance);
  for (const source of copy.sources) {
    if (new URL(source.url).protocol === "https:") line("a", source.title + " ↗").href = source.url;
    line("p", source.scope + " · " + source.checked);
  }
  const status = line("p", "최신 여부 미확인");
  const check = line("button", "온라인 원본과 비교");
  check.onclick = async () => {
    try {
      const latest = await readOnline(copy.id);
      status.textContent = latest.revision === copy.revision ? "현재 원본과 같습니다." : "원본이 변경됐습니다. 온라인에서 다시 보관하세요.";
    } catch { status.textContent = "연결이나 로그인 상태를 확인하세요. 최신 여부 미확인"; }
  };
  line("p", "");
  line("a", "온라인 개념 열기").href = "/concepts/" + encodeURIComponent(copy.id);
}

async function prepareReader() {
  let timer;
  try {
    await Promise.race([
      navigator.serviceWorker.register("/reader-worker.js").then(() => navigator.serviceWorker.ready),
      new Promise((_, reject) => { timer = setTimeout(reject, 15000); }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

async function start() {
  removeButton.hidden = !localStorage.getItem(slot);
  if (!crypto.subtle) throw new Error();
  const instruction = document.querySelector("#instruction");
  if (selected) {
    message.textContent = "온라인 원본과 오프라인 읽기 화면을 준비하고 있습니다.";
    try {
      const article = await readOnline(selected);
      await prepareReader();
      candidate = article;
      message.textContent = candidate.name;
      instruction.textContent =
        "이 기기에 선택한 글 한 편을 암호화해 보관합니다. 기존 보관본은 교체됩니다. 로그인과 다른 암호를 12자 이상 입력하세요. 암호 복구는 지원하지 않습니다. 로그아웃하면 삭제됩니다.";
      submit.textContent = removeButton.hidden ? "이 글 보관" : "기존 보관본 교체";
      form.hidden = false;
      return;
    } catch (error) {
      message.textContent = error?.message === "다시 로그인해 주세요."
        ? error.message : "새 글을 준비하지 못했습니다. 연결과 브라우저의 오프라인 저장 권한을 확인하세요.";
      retry.hidden = false;
    }
  }
  if (!removeButton.hidden) {
    instruction.textContent = "기존 보관본을 열려면 보관할 때 정한 암호를 입력하세요.";
    submit.textContent = "보관본 열기";
    form.hidden = false;
  } else if (!selected) {
    message.textContent = "보관한 글이 없습니다. 온라인에서 개념을 열고 ‘오프라인 보관’을 선택하세요.";
  }
}

retry.onclick = () => location.reload();
form.onsubmit = async event => {
  event.preventDefault();
  submit.disabled = true;
  removeButton.disabled = true;
  try {
    if (candidate) {
      await storeCopy(passphrase.value);
      location.replace("/reader.html");
    } else {
      present(await openCopy(passphrase.value));
    }
  } catch {
    message.textContent = candidate ? "보관하지 못했습니다. 기기 저장 공간과 브라우저 설정을 확인하세요." : "암호나 보관본을 확인하세요.";
  } finally {
    passphrase.value = "";
    submit.disabled = false;
    removeButton.disabled = false;
  }
};
removeButton.onclick = () => {
  if (confirm("이 기기에 보관한 글 한 편을 삭제할까요?")) {
    localStorage.removeItem(slot);
    location.replace("/reader.html");
  }
};
window.addEventListener("storage", event => {
  if (event.key === slot || event.key === null) location.replace("/reader.html");
});
window.addEventListener("pagehide", () => { content.replaceChildren(); passphrase.value = ""; });
window.addEventListener("pageshow", event => { if (event.persisted) location.reload(); });
start().catch(() => { message.textContent = "이 브라우저에서 보관본을 열 수 없습니다. 보안 연결과 저장소 권한을 확인하세요."; });
