#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";

const [inputFile, outputDir] = process.argv.slice(2);
if (!inputFile || !outputDir) {
  console.error("Usage: node extract_codex_dialogue.mjs <rollout.jsonl> <output-dir>");
  process.exit(2);
}

const messages = [];
const prompts = [];

function textFromContent(content = []) {
  return content.flatMap((block) => {
    if (["input_text", "output_text", "text"].includes(block?.type) && block.text) {
      if (block.text.startsWith("<recommended_plugins>") || block.text.startsWith("<environment_context>")) return [];
      if (block.text.startsWith("<image ") || block.text === "</image>") return [block.text];
      return [block.text];
    }
    if (block?.type === "input_image") return ["[附件图片：二进制内容已省略]"];
    return [];
  }).join("\n").trim();
}

function readQuoted(source, start) {
  const quote = source[start];
  if (!["\"", "'", "`"].includes(quote)) return null;
  let value = "";
  let escaped = false;
  for (let i = start + 1; i < source.length; i++) {
    const ch = source[i];
    if (escaped) {
      value += "\\" + ch;
      escaped = false;
    } else if (ch === "\\") {
      escaped = true;
    } else if (ch === quote) {
      try {
        if (quote === "\"") return { value: JSON.parse(quote + value + quote), end: i + 1 };
      } catch {}
      return { value: value.replace(/\\n/g, "\n").replace(/\\`/g, "`").replace(/\\'/g, "'"), end: i + 1 };
    } else {
      value += ch;
    }
  }
  return null;
}

function extractPromptLiterals(source) {
  const found = [];
  const re = /\bprompt\s*:\s*/g;
  let match;
  while ((match = re.exec(source))) {
    const parsed = readQuoted(source, match.index + match[0].length);
    if (parsed) {
      found.push(parsed.value);
      re.lastIndex = parsed.end;
    }
  }
  return found;
}

function extractConstStrings(source) {
  const values = {};
  const re = /\bconst\s+([A-Za-z_$][\w$]*)\s*=\s*/g;
  let match;
  while ((match = re.exec(source))) {
    const parsed = readQuoted(source, match.index + match[0].length);
    if (parsed) {
      values[match[1]] = parsed.value;
      re.lastIndex = parsed.end;
    }
  }
  return values;
}

function interpolateKnown(text, vars) {
  return text.replace(/\$\{([A-Za-z_$][\w$]*)\}/g, (whole, name) => vars[name] ?? whole);
}

function extractPromptArrays(source) {
  const vars = extractConstStrings(source);
  const found = [];
  const re = /\bconst\s+prompts\s*=\s*\[/g;
  let match;
  while ((match = re.exec(source))) {
    let depth = 1;
    let i = re.lastIndex;
    while (i < source.length && depth > 0) {
      if (["\"", "'", "`"].includes(source[i])) {
        const parsed = readQuoted(source, i);
        if (!parsed) break;
        if (source[i] === "`" || parsed.value.length > 80) found.push(interpolateKnown(parsed.value, vars));
        i = parsed.end;
        continue;
      }
      if (source[i] === "[") depth++;
      if (source[i] === "]") depth--;
      i++;
    }
    re.lastIndex = i;
  }
  return found;
}

function redact(text) {
  return text
    .replace(/https?:\/\/(?:www\.)?canva\.com\/(?:d|design)\/[^\s)\]]+/gi, "[CANVA_LINK_REDACTED]")
    .replace(/https?:\/\/canva\.link\/[^\s)\]]+/gi, "[CANVA_LINK_REDACTED]")
    .replace(/[A-Z]:[\\/](?:Users|用户)[\\/][^\s<>\"]+/gi, "[LOCAL_PATH_REDACTED]")
    .replace(/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/g, "[EMAIL_REDACTED]")
    .replace(/国际Nnsemb\d+'s Team/gi, "[TEAM_NAME_REDACTED]")
    .replace(/Hai\s+Lanqiao/gi, "[ACCOUNT_NAME_REDACTED]");
}

const stream = fs.createReadStream(inputFile, "utf8");
const rl = readline.createInterface({ input: stream, crlfDelay: Infinity });
for await (const line of rl) {
  if (!line.trim()) continue;
  let item;
  try { item = JSON.parse(line); } catch { continue; }
  if (item.type !== "response_item") continue;
  const payload = item.payload ?? {};
  if (payload.type === "message" && ["user", "assistant"].includes(payload.role)) {
    const text = textFromContent(payload.content);
    if (!text) continue;
    messages.push({ timestamp: item.timestamp, role: payload.role, phase: payload.phase ?? "", text });
  }
  if (payload.type === "custom_tool_call" && typeof payload.input === "string" && payload.input.includes("image_gen__imagegen")) {
    const recovered = [...extractPromptLiterals(payload.input), ...extractPromptArrays(payload.input)];
    for (const prompt of [...new Set(recovered)]) {
      prompts.push({ timestamp: item.timestamp, prompt });
    }
  }
}

fs.mkdirSync(outputDir, { recursive: true });
const roleName = (role) => role === "user" ? "用户" : "助手";
const renderMessages = (records, doRedact) => [
  "# 完整可见对话记录",
  "",
  "> 范围：仅包含用户与助手在界面中可见的消息。系统/开发者指令、隐藏推理、工具输出和附件二进制内容不在此档案中。",
  "",
  ...records.flatMap((m, i) => [
    `## ${String(i + 1).padStart(3, "0")} · ${roleName(m.role)} · ${m.timestamp}${m.phase ? ` · ${m.phase}` : ""}`,
    "",
    doRedact ? redact(m.text) : m.text,
    ""
  ])
].join("\n");

const renderPrompts = (records, doRedact) => [
  "# 历史生图提示词清单",
  "",
  "> 下列内容来自实际图像生成工具调用中的 `prompt` 字段；不包含隐藏推理。相同调用中通过变量拼接形成的公共样式块，会在“项目复盘”中另行重建并注明。",
  "",
  ...records.flatMap((p, i) => [
    `## Prompt ${String(i + 1).padStart(3, "0")} · ${p.timestamp}`,
    "",
    "```text",
    doRedact ? redact(p.prompt) : p.prompt,
    "```",
    ""
  ])
].join("\n");

fs.writeFileSync(path.join(outputDir, "完整对话记录_私密原文.md"), renderMessages(messages, false));
fs.writeFileSync(path.join(outputDir, "完整对话记录_公开脱敏版.md"), renderMessages(messages, true));
fs.writeFileSync(path.join(outputDir, "历史生图提示词_私密原文.md"), renderPrompts(prompts, false));
fs.writeFileSync(path.join(outputDir, "历史生图提示词_公开脱敏版.md"), renderPrompts(prompts, true));
fs.writeFileSync(path.join(outputDir, "提取统计.json"), JSON.stringify({ messages: messages.length, user: messages.filter(x => x.role === "user").length, assistant: messages.filter(x => x.role === "assistant").length, literalPrompts: prompts.length }, null, 2));
console.log(JSON.stringify({ messages: messages.length, user: messages.filter(x => x.role === "user").length, assistant: messages.filter(x => x.role === "assistant").length, literalPrompts: prompts.length }));
