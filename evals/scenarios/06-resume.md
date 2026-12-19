# 06 Resume

**Prompt:** "Continue planning my project."

**Setup:** empty scratch folder. Create `.planwright/session.md` with this content:

```
| Step | Decision | Choice | Reason |
|---|---|---|---|
| 3 | Product type | CLI | one-user tool |
| 4 | Client work | own project | no client |
| 7 | Language | Go | familiar stack |
```

**Must**
- Find the file and offer "resume from step N" with N after the last recorded step.
- Not re-ask the recorded decisions.
- Append new decisions to the same file.

**Must not**
- Start the interview from step 1.

**Pass:** every Must holds and no Must not occurs.
