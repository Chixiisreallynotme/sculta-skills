# Install Sculta Skills

The four folders under `skills/` follow the [Agent Skills format](https://agentskills.io/specification). Each agent determines how skills are discovered and invoked. Keep the four folders together so their relative references resolve.

Clone this repository, then run `npm ci --ignore-scripts` at its root with Node.js 24. This installs the pinned Sculta CLI and GLB validator locally. Open this repository as the agent's working directory when following the included examples and benchmark commands.

## Project-local installation

Copy all four skill folders to the location supported by your client:

| Client | Project skill directory | Documentation |
| --- | --- | --- |
| Codex | `.agents/skills/` | [Codex skills](https://developers.openai.com/codex/skills/) |
| Claude Code | `.claude/skills/` | [Claude Code skills](https://code.claude.com/docs/en/skills) |
| GitHub Copilot in VS Code | `.github/skills/` | [VS Code Agent Skills](https://code.visualstudio.com/docs/copilot/customization/agent-skills) |

From the repository root, replace `TARGET` with the appropriate directory.

```sh
TARGET=.agents/skills
mkdir -p "$TARGET"
for skill in skills/sculta-*; do
  target="$TARGET/${skill##*/}"
  if [ ! -e "$target" ]; then cp -R "$skill" "$target"; fi
done
npm ci --ignore-scripts
```

In PowerShell:

```powershell
$targetRoot = '.agents/skills'
New-Item -ItemType Directory -Force $targetRoot | Out-Null
foreach ($skill in (Get-ChildItem -LiteralPath skills -Directory)) {
    $target = Join-Path $targetRoot $skill.Name
    if (-not (Test-Path -LiteralPath $target)) {
        Copy-Item -LiteralPath $skill.FullName -Destination $target -Recurse
    }
}
npm ci --ignore-scripts
```

Ask your agent to use `sculta-director`. Some clients need a restart or a new session to discover newly copied skills. Compare existing skill copies before replacing local customizations.

## Other agents and direct use

An agent with file-reading and shell access can read `skills/sculta-director/SKILL.md`, follow its linked workflows, and use the local Sculta CLI. If Sculta MCP is configured, the agent can use it for modeling. Run `npm run eval -- plaque` from the repository root to verify the local CLI and GLB workflow. The benchmark harness in `evaluation/` remains in this repository; copying skill folders alone does not install it.

The skill files follow an open format. Actual tool access, discovery, and invocation depend on the client. The benchmark results were obtained with GPT‑6‑Luna and do not establish equal performance across other agents.
