---
title: "PCI DSS explained: the security standard for card data"
description: "What PCI DSS is, who it applies to, its 12 requirements and 6 goals, what changed with version 4.0.1, how compliance is validated and how to reduce scope."
pubDate: 2026-12-23
category: "grc"
tags: ["GRC", "PCI DSS", "payments", "cards", "compliance", "standards"]
nivel: "intermedio"
publico: ["empresas", "tecnicos"]
lang: "en"
translationOf: "pci-dss"
draft: false
---

PCI DSS is the standard I have worked with most in practice: I built my Windows security auditor using several of its requirements as a reference. In this article I explain who it applies to, what it requires and how it is validated, and further down I describe how I used it in my projects.

## Who this is for

For merchants, fintechs, payment processors and technology providers that handle card payments, and for anyone working in GRC or security in those sectors.

*This article is part 4 of a series on frameworks and standards: [ISO 27001](/en/articles/iso-27001/), [ISO 27002](/en/articles/iso-27002/), [NIST CSF 2.0](/en/articles/nist-csf-2/) and PCI DSS.*

## What PCI DSS is

**PCI DSS** stands for *Payment Card Industry Data Security Standard*. It is managed by the **PCI Security Standards Council (PCI SSC)**, an organisation founded by the major card brands: American Express, Discover, JCB, Mastercard and Visa.

It has a single goal: **protect card data** to prevent fraud.

### Which data it protects

PCI DSS protects **account data**, which is split into two groups:

| Group | What it includes | Can it be stored? |
| --- | --- | --- |
| Cardholder data | Card number (PAN), cardholder name, expiry date, service code | Yes, but protected (the PAN must be unreadable: encrypted, truncated or tokenised) |
| Sensitive authentication data | Full magnetic stripe or chip data, security code (CVV/CVC), PIN | Cannot be stored after the payment is authorised |

:::danger[The security code is never stored]
The card's 3- or 4-digit code (CVV or CVC) **cannot be stored** after authorisation, not even encrypted. Keeping it "for the next purchase" is a serious violation.
:::

### Who it applies to

To **any organisation** that stores, processes or transmits card data, regardless of its size or the number of transactions. It also applies to **service providers** that can affect the security of that data, such as a hosting provider or a developer of the payment platform.

### Why it is mandatory if it is not a law

PCI DSS is an **industry standard**, not a law. It becomes mandatory through **contracts**: to accept cards, a merchant signs an agreement with an acquiring bank or a processor, and that agreement requires PCI DSS compliance. Non-compliance can lead to contractual fines, higher costs or losing the ability to accept cards.

## The 12 requirements and 6 goals

| Goal | Requirement |
| --- | --- |
| 1. Build and maintain a secure network and systems | 1. Install and maintain network security controls |
| | 2. Apply secure configurations to all system components |
| 2. Protect account data | 3. Protect stored account data |
| | 4. Protect cardholder data with strong cryptography during transmission over open, public networks |
| 3. Maintain a vulnerability management programme | 5. Protect all systems and networks from malicious software |
| | 6. Develop and maintain secure systems and software |
| 4. Implement strong access control measures | 7. Restrict access to system components and cardholder data by business need to know |
| | 8. Identify users and authenticate access to system components |
| | 9. Restrict physical access to cardholder data |
| 5. Regularly monitor and test networks | 10. Log and monitor all access to system components and cardholder data |
| | 11. Test security of systems and networks regularly |
| 6. Maintain an information security policy | 12. Support information security with organisational policies and programmes |

Each of these 12 requirements is broken down into **many more specific sub-requirements**, each with its own testing procedure.

## The cardholder data environment (CDE) and scope

The **CDE** (*Cardholder Data Environment*) is the set of people, processes and technologies that store, process or transmit card data, **plus everything connected to them** or that can affect their security.

Everything in the CDE is within the **scope** of PCI DSS and has to meet the requirements. That is why one of the most important strategies is to **reduce scope**:

- **Segment the network:** separate payment systems from everything else, so the office network does not end up inside the CDE.
- **Outsource payment:** use a payment gateway or a payment page hosted by a certified provider, so card data **never passes** through your own systems.
- **Tokenise:** replace the card number with a code (*token*) that is useless outside the payment system.
- **Do not store what you do not need.**

:::tip[Less data, less scope]
An online shop that uses a payment page from a certified provider can reduce its scope a great deal. But be careful: **it does not eliminate it**. It still has to protect its website, because if an attacker modifies the page, they can redirect customers or steal the data before it reaches the provider.
:::

## What changed with version 4.0 and 4.0.1

- **PCI DSS v4.0** was published in **March 2022** and replaced v3.2.1, which was retired on 31 March 2024.
- **PCI DSS v4.0.1** was published in **June 2024** as a limited revision (corrections and clarifications, no new requirements). Since 31 December 2024 it has been the **only active version**.
- v4.0 brought **64 new requirements**, of which **51** were "future-dated": they were best practices until **31 March 2025** and have been **mandatory** since then.

Some of the most important changes:

- **MFA for all access into the CDE**, not just for remote or administrator access.
- **Passwords of at least 12 characters** (with complexity), where passwords are used.
- **Automated log review** instead of manual review.
- **Protection against digital skimming** on e-commerce sites: controlling the scripts loaded on the payment page and detecting unauthorised changes (requirements 6.4.3 and 11.6.1).
- **Targeted risk analyses** to justify certain frequencies, such as how often to perform a task.
- **Customised approach:** in addition to the defined approach (meeting the requirement as written), mature organisations can meet a requirement's **objective** with their own control, as long as they prove it works.

The PCI SSC has already started work on the next version of the standard: between 3 June and 20 July 2026 it opened a request for comments on version 4.0.1 to gather feedback from the industry.

## How compliance is validated

Not every organisation validates in the same way. The card brands define **levels** based on the number of transactions per year, and the level determines how compliance is demonstrated.

| Tool | What it is | Who generally uses it |
| --- | --- | --- |
| SAQ (Self-Assessment Questionnaire) | A questionnaire the organisation completes itself. There are different types depending on how payments are processed | Merchants with fewer transactions |
| ROC (Report on Compliance) | A detailed report from an on-site assessment | Merchants and providers with many transactions |
| QSA (Qualified Security Assessor) | An external assessor certified by the PCI SSC who produces the ROC | Hired by organisations that need a ROC |
| ASV (Approved Scanning Vendor) | An approved company that scans external vulnerabilities every quarter | Organisations with internet-facing systems in scope |
| AOC (Attestation of Compliance) | The document that summarises and signs off the result of the assessment | Everyone: it is what is handed to the bank or to customers |

Compliance is validated **every year**, but PCI DSS requires security to be maintained **all the time**, not just on the day of the assessment.

## How I used it in my projects

**In my Windows security auditor.** The tool, written in Python, checks a computer's configuration and flags what passes and what does not, using PCI DSS requirements as a reference. For example:

- **2.2.2:** enabled default accounts, such as the guest account.
- **2.2.4:** insecure services installed or running, such as Telnet or FTP.
- **5.2.1:** an active antivirus with up-to-date signatures.
- **8.3.6 and 8.3.4:** minimum password length and account lockout after several failed attempts.
- **8.2.8:** the screen locking automatically after a period of inactivity.
- **10.2.1 and 10.6.1:** event logging working and the computer's clock being synchronised.

It generates a TXT and CSV report with the evidence for each check. Running it on a personal computer shows several "fail" results (for example, a minimum password length of 0), and that is exactly what makes it useful: it shows the distance between a default configuration and what the standard requires.

**In my NovaPay Risk Assessment.** The highest risk for the fictional fintech was the exposure of card data in its cardholder data environment (CDE). With controls aligned to PCI DSS, such as tokenisation of the card number, MFA and log monitoring, the risk dropped from 15 to 10.

## How it relates to other standards

- **ISO 27001:** a certified ISMS helps a lot, but **does not replace** PCI DSS. Many organisations use both: ISO 27001 to manage security across the whole company and PCI DSS for the payment environment.
- **NIST CSF:** can be used to organise the security programme, with PCI DSS as a specific requirement within the payments area.
- **Data protection laws:** PCI DSS is not a privacy law, but complying with it helps protect personal and financial data.

## Common mistakes

- **Believing it "does not apply" because you use a payment processor.** It does, even if the scope is smaller.
- **Storing the security code** or full card data in logs, spreadsheets or emails.
- **Not segmenting the network**, which brings the whole company into scope.
- **Complying only on audit day.** Incidents usually happen between one assessment and the next.
- **Forgetting the website in e-commerce**, where many card data thefts happen today.

## Summary

- PCI DSS protects **card data** and applies to anyone who **stores, processes or transmits** it.
- It is mandatory through **contracts** with banks and processors, not by law.
- It has **12 requirements** grouped into **6 goals**. The current version is **4.0.1** and all its requirements have been mandatory since **31 March 2025**.
- **Reducing scope** (segmenting, outsourcing, tokenising and not storing more data than needed) is the most effective strategy.
- It is validated every year with an **SAQ** or a **ROC**, depending on the organisation's level.

## Sources

- [PCI Security Standards Council: PCI DSS v4.0.1 published](https://blog.pcisecuritystandards.org/just-published-pci-dss-v4-0-1)
- [PCI Security Standards Council: the future-dated requirements of PCI DSS v4.x](https://blog.pcisecuritystandards.org/now-is-the-time-for-organizations-to-adopt-the-future-dated-requirements-of-pci-dss-v4-x)
- [PCI Security Standards Council: guidance on the e-commerce requirements effective after March 2025](https://blog.pcisecuritystandards.org/coffee-with-the-council-podcast-guidance-for-pci-dss-e-commerce-requirements-effective-after-31-march-2025)
- [PCI Security Standards Council: request for comments on PCI DSS v4.0.1, June 2026](https://blog.pcisecuritystandards.org/request-for-comments-pci-data-security-standard-pci-dss-v4.0.1)
- [SecurityMetrics: a guide to the new requirements in PCI DSS 4.0.1](https://www.securitymetrics.com/blog/a-guide-to-new-requirements-in-pci-dss-4-0-1)
- [SecureTrust: the PCI DSS 4.0.1 requirements](https://www.securetrust.com/blog/pci-4-0-requirements)
