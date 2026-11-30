# nic01asfr.github.io

Host root of the GitHub Pages sites of `nic01asFr`. It holds only `robots.txt`, which crawlers read at the root of the host, not under a project path.

- It leaves every site open as before, except that training crawlers are kept out of `/KickStarteringAgentPlatform/` ([BigStarter](https://github.com/nic01asFr/KickStarteringAgentPlatform)).
- It points to BigStarter's sitemap.
- Each project site stays served from its own repository; this repository does not touch them.

BigStarter generates its own `robots.txt` from `apps/platform/src/lib/agent-text.ts`. If its policy changes, update the path rules here to match.
