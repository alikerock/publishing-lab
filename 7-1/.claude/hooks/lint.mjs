// PostToolUse(Edit|Write) Hook: 수정한 파일 종류에 맞는 표준 검사를 실행한다.
// 실패하면 종료 코드 2와 stderr로 결과를 Claude에게 돌려준다.
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, extname, isAbsolute, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const input = JSON.parse(readFileSync(0, "utf8"));
const filePath = input.tool_input?.file_path;
if (!filePath) process.exit(0);

// 프로젝트 밖의 파일과 node_modules는 검사하지 않는다.
const target = relative(root, resolve(root, filePath));
if (isAbsolute(target) || target.startsWith("..") || target.split(sep).includes("node_modules")) {
  process.exit(0);
}

const script = { ".html": "lint:html", ".css": "lint:css" }[extname(target).toLowerCase()];
if (!script) process.exit(0);

const result = spawnSync(`npm run --silent ${script}`, {
  cwd: root,
  shell: true,
  encoding: "utf8",
});

if (result.status !== 0) {
  process.stderr.write(
    `npm run ${script} 실패 (${target} 수정 후)\n${result.stdout ?? ""}${result.stderr ?? ""}`,
  );
  process.exit(2);
}
