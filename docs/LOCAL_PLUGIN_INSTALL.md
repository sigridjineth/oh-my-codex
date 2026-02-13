# Local Plugin Installation

How to install oh-my-codex from a local development directory as a Codex plugin.

## Quick Install

```bash
# 1. Add local directory as a marketplace
codex plugin marketplace add /path/to/oh-my-codex

# 2. Install the plugin from the local marketplace
codex plugin install oh-my-codex@oh-my-codex

# 3. Restart Codex to pick up the plugin
```

## Commands Reference

```bash
# List configured marketplaces
codex plugin marketplace list

# Update marketplace (re-read from source)
codex plugin marketplace update oh-my-codex

# Update the installed plugin
codex plugin update oh-my-codex@oh-my-codex

# List installed plugins
codex plugin list

# Uninstall
codex plugin uninstall oh-my-codex@oh-my-codex

# Remove marketplace
codex plugin marketplace remove oh-my-codex
```

## Plugin Structure

The plugin requires a `plugin.json` manifest:

```json
{
  "name": "oh-my-codex",
  "version": "3.4.0",
  "description": "Multi-agent orchestration system for Codex",
  "hooks": {
    "PreToolUse": ["scripts/pre-tool-enforcer.mjs"],
    "PostToolUse": ["scripts/post-tool-verifier.mjs"],
    "SessionStart": ["scripts/session-start.mjs"]
  },
  "agents": ["agents/*.md"],
  "commands": ["commands/**/*.md"],
  "skills": ["skills/*.md"]
}
```

## Development Workflow

After making changes to the plugin:

```bash
# 1. Build (if TypeScript changes)
npm run build

# 2. Update the marketplace cache
codex plugin marketplace update oh-my-codex

# 3. Update the installed plugin
codex plugin update oh-my-codex@oh-my-codex

# 4. Restart Codex session
```

## Vs. npm Global Install

| Method | Command | Files Location |
|--------|---------|----------------|
| Plugin | `codex plugin install` | `~/.codex/plugins/cache/` |
| npm global | `npm install -g` | `~/.codex/agents/`, `~/.codex/commands/` |

**Plugin mode is preferred** - it keeps files isolated and uses the native Codex plugin system with `${CODEX_PLUGIN_ROOT}` variable for path resolution.

## Troubleshooting

**Plugin not loading:**
- Restart Codex after installation
- Check `codex plugin list` shows status as "enabled"
- Verify plugin.json exists and is valid JSON

**Old version showing:**
- The cache directory name may show old version, but the actual code is from latest commit
- Run `codex plugin marketplace update` then `codex plugin update`
