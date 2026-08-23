import fs from "node:fs"
import readline from "node:readline"
import { spawnSync } from "node:child_process"

if (fs.existsSync(".env")) {
  console.log("• .env already exists, leaving it untouched")
} else if (!fs.existsSync(".env.example")) {
  console.error("• FAIL  .env.example is missing — cannot create .env")
  process.exit(1)
} else {
  console.log("• creating .env from .env.example")
  fs.copyFileSync(".env.example", ".env")
}

if (fs.existsSync(".cursor/mcp.json")) {
  console.log(
    "• MCP is committed (.cursor/mcp.json). Run `pnpm run mcp:env`, then\n" +
      "  `pnpm run mcp:env -- --write-file /tmp/mcp-env.sh` if you need exports.",
  )
} else {
  console.log(
    "• hint: .cursor/mcp.json is missing — restore it from git so clones inherit MCP",
  )
}

console.log("• setup complete")

const isClientClone =
  !fs.existsSync("template.lock.json") &&
  process.stdin.isTTY &&
  process.env.CI !== "true"

if (isClientClone) {
  console.log(
    "\n• For a client project, run `pnpm run bootstrap` before the first deploy.\n" +
      "  It sets production domain, locale, and template.lock.json.\n" +
      "  Or use: pnpm run setup:client",
  )

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  })

  const answer = await new Promise((resolve) => {
    rl.question("Run bootstrap now? [y/N] ", resolve)
  })
  rl.close()

  if (answer.trim().toLowerCase() === "y") {
    const result = spawnSync("node", ["scripts/bootstrap.mjs"], {
      stdio: "inherit",
      shell: false,
    })
    process.exit(result.status ?? 1)
  }
}
