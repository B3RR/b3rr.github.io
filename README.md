# b3rr.github.io

Personal resume of **Oleg Goncharov** — .NET Developer with 13+ years of experience in enterprise integrations, microservices and backend development.

- **English (default):** <https://b3rr.github.io/>
- **Русский:** <https://b3rr.github.io/ru/>

## What is inside

- A responsive, print-friendly single-page resume.
- English as the default language and a Russian version at `/ru/`.
- A header language switch (`EN` / `RU`) implemented as regular links, so it works without JavaScript.
- Light and dark themes; the preference is stored in `localStorage` and shared between languages.
- Self-hosted fonts (Manrope and JetBrains Mono), a local avatar and no external runtime dependencies.
- Matching PDF versions for both languages.

## Core stack

`C#` · `.NET 6–11` · `ASP.NET Core` · `PostgreSQL` · `EF Core` · `RabbitMQ` / `MassTransit` · `MongoDB` · `Docker` · `Kubernetes` · `GitLab CI/CD` · `OpenSearch` · `Prometheus` · `Keycloak` · `NUnit`

Domain experience: EDI / ERP integrations (Diadoc, SBIS, Kofax, SAP, 1C, KIS), Kofax enterprise products, DMS, internal automation and technical education.

## Structure

```text
.
├── index.html                  # English, default
├── ru/index.html               # Russian
├── styles.css                  # Layout, themes, responsive and print styles
├── script.js                   # Theme switch, persisted preference and active navigation
├── assets/
│   ├── avatar.jpg
│   ├── favicon.svg
│   ├── oleg-goncharov-cv-en.pdf
│   ├── oleg-goncharov-cv-ru.pdf
│   └── fonts/                  # Self-hosted WOFF2 fonts + OFL licenses
└── README.md
```

## Local preview

No build step is required. Serve the repository root over HTTP so the fonts and relative links load correctly:

```bash
python -m http.server 8000
```

Then open:

- <http://localhost:8000/>
- <http://localhost:8000/ru/>

## Contact

- Telegram: [@oleg_goncharov](https://t.me/oleg_goncharov)
- GitHub: [@B3RR](https://github.com/B3RR)

## PDF versions

The PDFs are generated from the same pages using the print stylesheet, so content and section order stay aligned with the web version. Both are linked from their respective language pages.
