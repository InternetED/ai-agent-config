# Security policy

Security fixes go into the latest release only.

Please do not describe a vulnerability in a public issue. Use **Report a vulnerability** on
the repository's [Security tab](https://github.com/InternetED/ai-agent-config/security). If
that button is missing, open an issue that asks for a private contact and gives no details.

Useful reports name the version, the operating system, the client (Claude Code or Codex),
and the steps to reproduce.

In scope: the installer (`Scripts/`), the release workflow, and instructions in a bundled
Skill that would make an agent leak data or damage the user's work. Report a problem in the
original of an imported Skill to its upstream project too; `upstreams.lock.json` names it.
