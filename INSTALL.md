# Install Sculta Skills in Codex

## From a release archive

1. Download `sculta-skills-codex-v0.1.0.zip` from the [GitHub release](https://github.com/Chixiisreallynotme/sculta-skills/releases/tag/v0.1.0).
2. Extract it and open the extracted project root in Codex. It contains `package.json` and `.agents/skills/` with all four skills.
3. If you have Node.js 24 and npm, run `npm ci --ignore-scripts` from the project root to install the pinned Sculta CLI and GLB validator locally.
4. Invoke `$sculta-director` in Codex. To test the CLI without a model, run `npm run eval -- plaque` from the same directory.

## From a Git checkout

From the repository root, copy all four skills together. Their relative links resolve between the folders. The following commands preserve existing skill copies.

**PowerShell**

```powershell
New-Item -ItemType Directory -Force .agents/skills | Out-Null
foreach ($skill in (Get-ChildItem -LiteralPath skills -Directory)) {
    $target = Join-Path '.agents/skills' $skill.Name
    if (-not (Test-Path -LiteralPath $target)) {
        Copy-Item -LiteralPath $skill.FullName -Destination $target -Recurse
    }
}
npm ci --ignore-scripts
```

**macOS or Linux**

```sh
mkdir -p .agents/skills
for skill in skills/sculta-*; do
  target=".agents/skills/${skill##*/}"
  if [ ! -e "$target" ]; then
    cp -R "$skill" "$target"
  fi
done
npm ci --ignore-scripts
```

Open the repository root in Codex and invoke `$sculta-director`. The available skill names are `sculta-director`, `sculta-dimensioned-part`, `sculta-silhouette`, and `sculta-assembly`. If Codex does not list newly copied skills, reopen the project. Compare old and new copies before replacing locally customized files. [How Codex discovers local skills](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills)
