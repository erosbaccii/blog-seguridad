---
title: "ISO/IEC 27001 explained: what it is, how it works and how certification works"
description: "What ISO/IEC 27001 is, what an ISMS is, how its clauses and Annex A are structured, what the Statement of Applicability is and how the certification process works."
pubDate: 2026-12-23
category: "grc"
tags: ["GRC", "ISO 27001", "ISMS", "certification", "audit", "standards"]
nivel: "intermedio"
publico: ["empresas", "tecnicos"]
lang: "en"
translationOf: "iso-27001"
draft: false
---

ISO/IEC 27001 is the best-known international information security standard, and one of the frameworks I used as a reference in my Risk Assessment project for a fictional fintech. Here I explain what it requires, how it is organised and how an organisation gets certified, with a section further down on how I applied part of its logic in that project.

## Who this is for

For anyone who works or wants to work in GRC or security, and for companies considering certification or whose customers ask for it. If the concepts of risk, control or evidence are not clear to you yet, it is worth reading [What is GRC](/en/articles/que-es-grc/) first.

*This article is part 1 of a series on frameworks and standards: ISO 27001, [ISO 27002](/en/articles/iso-27002/), [NIST CSF 2.0](/en/articles/nist-csf-2/) and [PCI DSS](/en/articles/pci-dss/).*

## What ISO/IEC 27001 is

ISO/IEC 27001 is a **standard** published by ISO (the International Organization for Standardization) and the IEC (the International Electrotechnical Commission). The current version is from **2022**, and its full name is *Information security, cybersecurity and privacy protection — Information security management systems — Requirements*.

The key is in the last word: **requirements**. ISO 27001 does not tell you which firewall to buy. It tells you **what has to exist** in the organisation for security to be managed properly: who decides, how risks are assessed, how controls are chosen, how it is measured and how it improves.

### What an ISMS is

**ISMS** stands for **Information Security Management System**. It is the set of policies, processes, roles, controls and records an organisation uses to protect its information and improve that protection over time.

An ISMS aims to protect three properties of information:

| Property | What it means | Example of what breaks it |
| --- | --- | --- |
| Confidentiality | Only those with permission can access it | A leak of the customer database |
| Integrity | The information is correct and is not altered without permission | Someone changes the prices in the system |
| Availability | The information is accessible when needed | Ransomware takes the system offline |

:::tip[A management system, not a project]
An ISMS is never "finished". It is a cycle that repeats: plan, implement, review and improve. That is why ISO 27001 requires periodic internal audits and management reviews.
:::

## Why companies ask for it

- **It organises security.** It forces a move from isolated actions to a system with owners, measured risks and evidence.
- **It builds trust.** A certificate issued by an independent third party is a globally recognised way to show that security is managed seriously.
- **It opens commercial doors.** Many large customers, banks and tenders require it from their suppliers.
- **It helps with other obligations.** A well-built ISMS makes it easier to comply with laws such as personal data protection, because it already has an information inventory, controls and records.

## How it is structured

The standard has two main parts.

### Part 1: clauses 4 to 10 (mandatory)

Clauses 0 to 3 are introductory (scope, references and terms). The ones that matter are **4 to 10**: they are the requirements an organisation is certified against. None of them can be excluded.

| Clause | Topic | What it asks for, simply put |
| --- | --- | --- |
| 4 | Context of the organisation | Understand the organisation, who the interested parties are (customers, regulators, employees) and define the scope of the ISMS |
| 5 | Leadership | Management commits, approves the security policy and assigns roles and responsibilities |
| 6 | Planning | Define how risks are assessed and treated, and set measurable security objectives |
| 7 | Support | Resources, competent and aware people, communication and controlled documentation |
| 8 | Operation | Carry out what was planned: perform the risk assessments and apply the treatment plan |
| 9 | Performance evaluation | Measure, run internal audits and have management review the system |
| 10 | Improvement | Correct nonconformities and improve continually |

:::important[Scope defines everything]
The **scope** (clause 4) states which part of the organisation the ISMS covers: it can be the whole company or just one service, site or department. An ISO 27001 certificate is valid **only for the declared scope**. So when a supplier says "we are certified", it is worth asking: certified for what scope?
:::

### Part 2: Annex A (the reference controls)

Annex A lists **93 controls** organised into **four themes**:

| Theme | Number | Examples |
| --- | --- | --- |
| Organisational (A.5) | 37 | Policies, asset management, access control, suppliers, incident management |
| People (A.6) | 8 | Background screening, awareness, remote working, event reporting |
| Physical (A.7) | 14 | Perimeters, physical entry, equipment protection, clear desk |
| Technological (A.8) | 34 | Privileged access management, malware, backups, logging, cryptography, secure development |

Previously, in the 2013 version, there were 114 controls in 14 domains. In 2022 they were grouped into 93, and 11 of them are new (for example, threat intelligence, information security for cloud services and data leakage prevention).

**You do not have to apply all 93.** You choose the ones you need based on the risks you found. The detail on how to implement each control is in another standard, [ISO/IEC 27002](/en/articles/iso-27002/).

## The Statement of Applicability (SoA)

The **Statement of Applicability** (SoA) is one of the most important documents in the ISMS. It is a table that goes through **all 93 controls** in Annex A and states, for each one:

- Whether it **applies** or not.
- **Why** it is included or excluded.
- Whether it is already **implemented**.

| Control | Applies? | Justification | Status |
| --- | --- | --- | --- |
| A.5.15 Access control | Yes | Risk of unauthorised access to the customer database | Implemented |
| A.7.4 Physical security monitoring | Yes | There is a room with on-premises servers | Being implemented |
| A.8.28 Secure coding | No | The company does not develop its own software | Not applicable |

The auditor uses the SoA to understand what the organisation decided and why, and then asks for evidence that what was declared as implemented actually works.

## How it is implemented, step by step

A typical path for an organisation starting out:

1. **Management commitment.** Without management support there is no budget, no roles and no priority.
2. **Define the scope.** Which processes, sites, systems and people are included in the ISMS.
3. **Gap analysis.** Compare where the organisation is today against the standard's requirements.
4. **Security policy and roles.** Management approves the policy and owners are assigned.
5. **Risk methodology.** Define how risks will be identified, analysed and evaluated, and with what criteria.
6. **Risk assessment and treatment.** Carry out the analysis and build the treatment plan.
7. **Statement of Applicability.** Choose the Annex A controls and justify each decision.
8. **Implement the controls** and train people.
9. **Measure and audit.** Define indicators, run an internal audit and a management review.
10. **Correct** what is found, and only then request the certification audit.

### Documents you cannot do without

The standard requires **documented information**. Among the documents and records an auditor expects to find are:

- The ISMS **scope**.
- The information **security policy**.
- The risk assessment and treatment **methodology**.
- The risk assessment **results** and the **treatment plan**.
- The **Statement of Applicability**.
- The security **objectives**.
- **Evidence of competence** of the people involved (training, education).
- The results of **monitoring and measurement**.
- The **internal audit programme and results**.
- The results of the **management review**.
- **Nonconformities** and **corrective actions**.

## How I applied it in a project

In my portfolio project **NovaPay** (a fictional fintech with a payment gateway and a digital wallet) I carried out a full risk assessment following the logic that ISO 27001 requires in its planning and operation clauses:

1. **Context:** I defined the business, its critical assets (the payment gateway, the customer portal, the cardholder data environment, the cloud and the on-premises data centre) and the standards that apply to it.
2. **Methodology:** I used a 5 × 5 likelihood-by-impact matrix, with three bands (low, medium and high) and a medium risk appetite: residual risk could be at most 12.
3. **Identification and rating:** I recorded 10 technical, operational and compliance risks, and rated each one twice: inherent (without controls) and residual (with controls).
4. **Treatment:** I chose controls for each risk, built a treatment plan and defined KPI and KRI indicators.
5. **Reporting:** I finished with an executive report designed for management to make decisions.

Two things I took away from the exercise:

- The highest risk, exposure of card data, dropped from 15 to 10 with controls such as encryption and tokenisation, MFA, segregation of duties and log monitoring. The impact stayed high: preventive controls lower the likelihood, not the severity of a leak.
- Phishing against staff ended up with a residual of 9, one of the highest. Training reduces it but does not eliminate it, and I thought it was more honest to show it that way.

You can see the project in the [Projects](/en/projects/) section.

## How certification works

Certification is carried out by an accredited **certification body**, which is independent of the organisation. The cycle lasts **three years**:

| When | Audit | What is reviewed |
| --- | --- | --- |
| Year 1 | Stage 1 | The documentation and whether the organisation is ready for the audit |
| Year 1 | Stage 2 | That the ISMS is implemented and works in practice |
| Years 2 and 3 | Surveillance audits | That the system is maintained and the controls keep working |
| Year 3 | Recertification | A new full audit to renew the certificate |

If the auditor finds **major nonconformities** (for example, no management review was held or there is no risk assessment), the certificate is not issued until they are corrected. **Minor nonconformities** are corrected through an action plan.

:::warning[What fails most is not the technical part]
In audits, the **management** requirements often fail: a management review that never happened, an incomplete internal audit or risks that were never updated. A missing technical control usually weighs less than a management system that does not work.
:::

### The 2022 version and the transition

The 2022 version replaced the 2013 one. Certification bodies had to move all their clients to the new version before **31 October 2025**. In addition, an amendment published in 2024 requires **climate change** to be considered as part of the organisation's context (clauses 4.1 and 4.2).

## Common mistakes

- **Treating it as paperwork.** Nice documents without real controls do not pass a stage 2 audit.
- **Choosing too large a scope** at the start. It is better to start with one critical service and expand later.
- **Copying another company's Statement of Applicability.** The justifications have to come from your own risks.
- **Not involving management.** The standard requires its participation and the auditor checks it.
- **Forgetting the ISMS after certification.** Surveillance audits catch it.

## Summary

- ISO/IEC 27001 sets the **requirements** for an information security management system (ISMS).
- **Clauses 4 to 10** are mandatory; **Annex A** has 93 controls that are chosen according to risk.
- The **Statement of Applicability** justifies which controls are applied and why.
- **Certification** is granted by an accredited third party, in a three-year cycle with annual audits.
- Practical detail on the controls is in [ISO/IEC 27002](/en/articles/iso-27002/), the next article in the series.

## Sources

- [ISO: ISO/IEC 27001:2022 Information security management systems](https://www.iso.org/standard/27001)
- [ANSI: comparison between ISO/IEC 27001:2013 and 27001:2022](https://blog.ansi.org/anab/iso-iec-27001-2013-2022-comparison/)
- [Plante Moran: the ISO 27001 certification cycle and the transition to 2022](https://www.plantemoran.com/explore-our-thinking/insight/2023/01/the-iso-27001-information-security-update)
- [SGS: transition to ISO/IEC 27001:2022](https://www.sgs.com/en-ar/showcases/iso-iec-27001-2022-transition-support)
- [Secureframe: guide to the Annex A controls](https://secureframe.com/hub/iso-27001/controls)
