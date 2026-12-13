# Matter Hub

Drop a folder or zip of legal files (.eml, .txt, .docx) with no instructions. It reads them, groups them into matters, and flags dates, holds and gaps, with quotes checked against the source.

- Claude extracts facts and supporting quotes
- Jev (TypeSafe) chooses the matter and legal area; disagreements are flagged for a lawyer
- Both are called through OpenRouter

## Run
Open `index.html`, paste your own OpenRouter key, drop the files. The key is held in memory only.

Prototype built at the London FDE Hackathon. File text is sent to OpenRouter; do not use real client data without approval.
