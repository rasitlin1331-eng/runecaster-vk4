# Rune Caster VK4 · Karen decision prototype

Rune Caster VK4 turns a three-rune draw into a structured reflection exercise. The runes suggest questions; they do not predict outcomes. The project demonstrates a public decision model inspired by **Rob Z’s design brief for Karen**, his executive-assistant persona: protect stability and personal security, support creative progress, check what’s known, and leave consequential choices with the person.

## Run it

Download or clone this repository and open [`index.html`](index.html) in a modern browser. No install, API key, build step, account, or network connection is required.

1. Enter a question, such as “What small step would move my project forward?”
2. Choose a focus: **stability**, **personal security**, or **creative momentum**.
3. Cast three different runes for the **situation**, **trade-off**, and **next step**. Use Karen’s five-step checklist to decide what to verify and try.

## Karen’s public decision model

```text
Question + user-selected focus
          ↓
Three rune prompts (no duplicates)
          ↓
Orient → Verify → Weigh → Choose → Review
```

| Stage | What it does |
| --- | --- |
| Orient | Makes the decision and chosen priority explicit. |
| Verify | Separates confirmed facts from assumptions and identifies one fact to check. |
| Weigh | Prompts reflection on costs, constraints, or alternatives. |
| Choose | Suggests a small, reversible step suited to the chosen focus. |
| Review | Sets a criterion to revisit the choice and keeps consequential actions subject to approval. |

The prototype does not claim to understand the question semantically: it displays it for context, and the **selected focus** changes the guidance. It does not include Karen’s actual private instructions, memory, or service code. It never sends the question to a server or saves it, and it takes no external actions.

## Implementation and tests

Plain HTML, CSS and JavaScript. The browser samples three runes without replacement using Web Crypto. The decision function accepts an injected random source for repeatable tests. All user text is rendered as text, not markup.

Run `node --test test.cjs` with Node.js 20 or later. The suite reads the same inline engine used by the page and checks unique draws, focus-specific guidance, validation, and the approval boundary.

[Deployed Rune Caster VK4](https://runecaster-vk4.rasitlin1331.workers.dev/) is a separate project experience. This repository contains the Karen decision prototype; the deployed service was not changed.
