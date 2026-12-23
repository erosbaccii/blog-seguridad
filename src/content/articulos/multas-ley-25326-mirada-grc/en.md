---
title: "Fines of up to ARS 20 billion for misusing personal data: what changes for your company's security"
description: "Argentina's Congress updated the sanctions in Data Protection Law 25,326. A GRC view: how the risk matrix changes, which controls to have and how to prove compliance."
pubDate: 2026-12-23
category: "grc"
tags: ["GRC", "data protection", "Law 25,326", "risk management", "compliance", "small business"]
nivel: "intermedio"
publico: ["empresas", "tecnicos"]
lang: "en"
translationOf: "multas-ley-25326-mirada-grc"
draft: false
---

On 22 December 2026, Argentina's Chamber of Deputies accepted the Senate's changes to the 2027 Budget, and with that a new penalty regime was approved for Law 25,326 on Personal Data Protection. The maximum fine goes from ARS 100,000 to about ARS 20 billion, and it will be updated every year for inflation.

Almost everything published on the subject explains it from a legal point of view. In this article I look at it from another angle: GRC and information security. The obligations do not change, but the impact of not meeting them does, and that forces a new look at the risk.

## Who this is for

For IT and security managers, small business owners and anyone working in compliance or risk. You do not need to be a lawyer: the focus is on **which controls to have and how to prove them**, not on legal interpretation.

:::tip[Disclaimer]
I am not a lawyer. I am a Systems Engineering student focused on security and GRC. This is a technical and risk management analysis. For specific legal decisions, consult a legal professional.
:::

## What was voted

The reform did not arrive as a data protection law: it travelled **inside the 2027 Budget**. The Executive included it in its budget bill as an amendment to article 31 of Law 25,326, the article that sets the sanctions.

The path was:

1. The **Chamber of Deputies** passed the Budget in late November.
2. The **Senate** approved it with changes on 17 December (44 votes in favour, 27 against and 1 abstention). In the Senate text, the fines reform ended up in **article 67**.
3. The **Chamber of Deputies** accepted the Senate's changes on **22 December**, with 144 votes in favour, 6 against and 85 abstentions.

### What the new article 31 says

| Before | Now |
|---|---|
| Fine of ARS 1,000 to ARS 100,000 per infringement | Fine of 5 to 1,000,000 mobile units |
| Fixed amounts since 2000 | Each mobile unit starts at ARS 20,000 → from ARS 100,000 to ARS 20 billion |
| No automatic update | The unit is updated every year according to the INDEC consumer price index |

The rest of the scheme stays the same: the supervisory authority (the AAIP) can issue **warnings, suspension, fines, closure or cancellation** of the file or database. Liability for damages and any applicable criminal penalties also remain.

The text also says something very important for GRC: sanctions must be **graduated according to the seriousness, extent and harm** of the infringement, with due process guaranteed. Further down I explain why that sentence changes how you should prepare.

## The GRC view: why this changes your risk matrix

In risk management, risk is estimated by combining two things:

> **Risk = Likelihood × Impact**

For 25 years, the **regulatory impact** of not complying with Law 25,326 was almost zero. With a maximum of ARS 100,000, for many organisations the analysis showed that **complying cost more than paying the fine**. In GRC terms, in those cases the risk was **accepted**.

With the reform, the same non-compliance can move to a high or critical impact. The **likelihood** of an incident did not change (the attacks are the same), but the **impact** did.

### Example: a small business with a customer database

Imagine a company with 15,000 customers in its CRM: name, national ID number, phone, email and address.

| Risk scenario | Likelihood | Impact before | Impact now |
|---|---|---|---|
| Database leak through unauthorised access (stolen password, no MFA) | Medium | Low (token fine) | High |
| Not answering a customer's access request | High | Very low | Medium |
| Database not registered in the National Registry | High | Very low | Medium |
| A vendor (for example, the email marketing provider) leaks the data | Medium | Low | High |

The change in that column forces a **review of decisions already made**: risks that used to be accepted now have to be **mitigated** (with controls) or **transferred** (for example, through contracts or cyber insurance).

:::warning[The fine is not the worst part]
The most serious sanction for a business is not always the fine: **suspension, closure or cancellation of the database** can stop operations. If your company depends on its customer database, that is a **business continuity** risk, not just a legal one.
:::

### Why "graduating" the sanction matters so much

Graduating the fine by seriousness, extent and harm means that **not every company will get the same sanction for the same incident**. An organisation that can show it had reasonable controls, detected the problem quickly and acted well is in a very different position from one that had nothing.

In GRC, this becomes one idea: **for an audit, a control that is not documented does not exist.** Complying without being able to prove it is a risk in itself.

## Obligations that already existed

The reform does not create new obligations. These were already in Law 25,326 and in AAIP resolutions:

- **Register databases** in the National Database Registry.
- **Inform** people what their data will be used for when it is collected (art. 6).
- **Security and confidentiality**: adopt technical and organisational measures to prevent tampering, loss, unauthorised access or processing of the data (art. 9).
- **Respond to data subjects' rights**: access within 10 calendar days of a formal request (art. 14), and rectification, update or deletion within a maximum of 5 business days from receiving the claim (art. 16).
- **Oversee third parties** that process data on the company's behalf.

In addition, **AAIP Resolution 47/2018** publishes a set of **recommended security measures** for processing personal data, including incident management and notification to the Agency. If you are looking for a concrete starting point, that document is the place.

## What to do: an 8-step plan with a security view

These steps follow the logic of any security framework (ISO/IEC 27001 or the NIST Cybersecurity Framework): first know what you have, then protect it, then be able to respond and, at all times, keep evidence.

### 1. Data inventory (data mapping)

You cannot protect what you do not know. Build a register with:

- Which databases you have (CRM, billing system, HR spreadsheets, web forms, backups).
- What data each one holds, what it is used for and on what legal basis.
- Where they are stored and who is responsible.

A well-built spreadsheet is already a big step. What matters is that it **exists and is kept up to date**.

### 2. Information classification

Separate data by sensitivity: public, internal, confidential and **sensitive data** (health, ethnic origin, political opinions, religion, etc.), which the law protects more strictly. Controls should be proportional to that classification.

### 3. Access management

Many leaks start with unauthorised access. Minimum controls:

- **Least privilege**: each person accesses only what they need for their job.
- **MFA** on everything that holds personal data, starting with email and cloud systems.
- **Periodic access reviews** (for example, every 3 months) and immediate removal when someone leaves the company.

### 4. Basic technical security

- Encryption of data at rest and in transit (HTTPS, encrypted disks).
- **Backups** following the 3-2-1 rule, with restore tests.
- Up-to-date updates and patches.
- **Access logs** for systems with personal data, kept long enough to investigate an incident.

### 5. Retention and deletion

Keeping data "just in case" means piling up risk. Define **how long each type of data is kept** and how it is securely deleted when it is no longer needed. Less stored data means a smaller attack surface and less impact if there is a leak.

### 6. A process for data subjects' rights

Set up a simple procedure: a channel to receive requests (for example, a dedicated email address), an owner, a log of each request and the legal deadlines as the target. It is a control that is easy to implement and easy to prove.

### 7. Incident response plan

When a leak happens, the first hours decide how much damage there is. At a minimum, the plan has to answer:

- Who decides and who gets notified?
- How is the incident contained (cutting access, changing credentials, isolating devices)?
- How is evidence preserved?
- When and how are the AAIP and the affected people notified?

A written plan that has been **tested** (even with a tabletop exercise once a year) is worth much more than a perfect one sitting in a folder.

### 8. Third-party risk management (TPRM)

Your hosting provider, your email marketing provider or your accounting firm also process your customers' data. If they have an incident, **the problem is still yours**. Minimum controls:

- Contracts with confidentiality and security clauses.
- A questionnaire or basic security assessment before hiring.
- Knowing which data you share with each vendor and why.

:::danger[Do not do this]
Do not wait for the regulations to start. The text that was voted does not set its own effective date, and everything indicates the general rule of eight days after publication would apply. Building a data inventory or an incident response plan takes months, not days.
:::

## What is still pending

A few steps are still needed before the new fines apply:

1. **Promulgation and publication** in the Official Gazette. Until then, the previous regime remains in force.
2. **Entry into force**: since the text sets no date of its own, the general rule would apply (from the eighth day after publication).
3. **Regulations**: the AAIP has to adapt its current sanctions scale (Resolution 126/2024, which classifies infringements as minor, serious and very serious) to the new amounts.

There is one point that, from a GRC perspective, I think matters: **the sanctions were updated, but the law was not.** Law 25,326 dates from 2000. Since then, Argentina ratified Convention 108+ and there were several bills to fully reform it, with concepts such as mandatory incident notification and **accountability** (being able to prove you comply). None has been approved yet.

My recommendation is to prepare **aiming at those modern standards**, not only at the current law. If a full reform arrives in the coming years, a company that already works with a data inventory, risk management and documented evidence will be halfway there.

## Sources

- Argentine Senate, text CD-126/26 of the 2027 Budget, article 67 (amendment of art. 31 of Law 25,326) (Spanish).
- Chamber of Deputies, Order of the Day 709, vote of 22/12/2026 (official Diputados TV broadcast) (Spanish).
- [Forbes Argentina: the Senate approved the 2027 Budget with changes (Spanish)](https://www.forbesargentina.com/money/el-senado-aprobo-presupuesto-2027-44-votos-positivos-27-negativos-gobierno-lo-devolvera-diputados-n104828)
- [IAPP: the fines reform in the 2027 Budget bill (Spanish)](https://iapp.org/news/a/se-propone-un-aumento-de-multas-por-infracciones-a-la-normativa-de-protecci-n-de-datos-en-argentina)
- [Law 25,326 on Personal Data Protection (InfoLEG, Spanish)](https://servicios.infoleg.gob.ar/infolegInternet/anexos/60000-64999/64790/norma.htm)
- [AAIP Resolution 126/2024: classification of infringements and grading of sanctions (Spanish)](https://www.boletinoficial.gob.ar/detalleAviso/primera/308122/20240524)
- [AAIP Resolution 47/2018: recommended security measures (Spanish)](https://www.argentina.gob.ar/normativa/nacional/resolución-47-2018-312662/texto)

*This article will be updated when the law is published in the Official Gazette and when the AAIP issues regulations for the new amounts.*
