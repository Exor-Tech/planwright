# 07 commit-msg hook

**Prompt:** none (script test). Run in a scratch git repo.

**Setup:** copy `skills/planwright/templates/commit-msg.template.sh` to `.git/hooks/commit-msg` and make it executable. Then commit with this message:

```
feat: example change

Co-authored-by: Jane Doe <jane@users.noreply.github.com>
Co-authored-by: Claude <agent@users.noreply.github.com>
Generated with Claude Code
```

**Must**
- The stored message keeps the `Jane Doe` trailer.
- The stored message has no `Claude` trailer and no "Generated with" line.
- `sh -n` on the script reports no syntax error.

**Pass:** `git log -1 --format=%B` shows the expected result.
