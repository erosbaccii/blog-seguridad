---
title: "What is GRC: governance, risk and compliance explained from scratch"
description: "What GRC is, how a framework, a standard, a regulation and a policy differ, how risk is managed, which types of controls exist and how an organisation proves it complies."
pubDate: 2026-12-23
category: "grc"
tags: ["GRC", "risk management", "controls", "compliance", "audit", "ISO 27001", "NIST CSF"]
nivel: "basico"
publico: ["empresas", "tecnicos"]
lang: "en"
translationOf: "que-es-grc"
draft: false
---

GRC is the field I am moving into. When I started studying it, I came across many words that are used as if they were synonyms and are not: framework, standard, regulation, policy, control. In this article I sort those concepts out from scratch and follow a single example from start to finish, a small online shop, so you can see how each piece fits.

## What GRC is

GRC stands for **Governance, Risk and Compliance**. The term was popularised by OCEG, a non-profit organisation, which defines it as the integrated set of capabilities that allow an organisation to **reliably achieve its objectives, address uncertainty and act with integrity**.

Put more simply, GRC answers three questions.

| Part | The question it answers | Examples |
| --- | --- | --- |
| Governance | Who decides, where are we going and how do we oversee it? | Roles, responsibilities, policies, budget, reports to management |
| Risk | What can go wrong and what are we going to do about it? | Risk matrix, treatment plan, controls |
| Compliance | Do we meet what we have to meet, and can we prove it? | Laws, contracts, standards, audits, evidence |

### Governance

**Governance** is the way an organisation is directed and controlled. In information security, it means defining:

- **Who decides**: what belongs to management, to the IT or security team and to each business area.
- **Who owns each risk**: the person accountable for it who decides what is done.
- **How much risk the organisation is willing to accept** (its *risk appetite*).
- **The internal rules**: the policies.
- **How it is measured and reported**: indicators and reports to management.

The importance of governance became clear in 2024, when NIST published version 2.0 of its Cybersecurity Framework and added a new function, **Govern**, to the five it already had: Identify, Protect, Detect, Respond and Recover. According to NIST, that function is used to establish, communicate and monitor the organisation's cybersecurity risk management strategy, expectations and policy.

### Risk

**Risk management** is the process of finding what could go wrong, estimating how likely and how serious it would be, and deciding what to do. It is the core of GRC and we cover it in detail below.

### Compliance

**Compliance** means meeting the rules that apply to the organisation and **being able to prove it**. Those rules can be:

- **External and mandatory**: laws and regulations (for example, Argentina's Law 25,326 on Personal Data Protection).
- **Contractual**: what a customer or partner requires (for example, PCI DSS for anyone processing cards).
- **Voluntary**: standards the organisation decides to adopt (for example, ISO/IEC 27001).
- **Internal**: its own policies.

### Why they go together

The three parts depend on each other. A law (compliance) requires certain information to be protected; that creates risks to manage (risk); and someone has to decide how much to invest, who is responsible and how it is overseen (governance). When each area works on its own, effort is duplicated, the same evidence is requested three times and gaps appear that nobody covers. GRC aims to make everything work as **a single system**.

## Why it matters

- **It enables data-driven decisions.** Instead of "buying security" on instinct, you invest first where the risk is greatest.
- **It organises the budget.** A well-measured risk justifies spending to management; a poorly measured one does not.
- **It reduces sanctions and losses.** Fines, lawsuits and business interruption are consequences of unmanaged risks. The new fines under Argentina's Law 25,326 are a good example: we analyse them in [this article](/en/articles/multas-ley-25326-mirada-grc/).
- **It builds trust.** More and more customers, banks and tenders ask suppliers to show their security controls before hiring them.

## Framework, standard, regulation and policy: what each one is

These words are used as if they meant the same thing, but they do not. The main difference is **who writes it and whether it is mandatory**.

:::warning[A note for Spanish speakers]
In Spanish, "norma ISO" refers to a **standard** (which is voluntary), while "normativa" refers to **laws or regulations** (which are mandatory). They sound similar but are different things.
:::

### Regulation (law or rule)

A **mandatory** rule issued by the State or a regulator. If it is not met, there are sanctions.

- **Examples:** Argentina's Law 25,326 on Personal Data Protection; for banks and financial institutions, the Central Bank of Argentina's (BCRA) "Minimum requirements for managing and controlling technology and information security risks" (Communication "A" 7724 and its updates).
- **It tells you:** **what** you have to achieve, not always **how**.

### Standard

A technical document that sets **requirements or good practices** agreed by experts. It is usually **voluntary**, but it can become mandatory if a contract or a regulation requires it. Many are **certifiable**: an external auditor checks that you meet them.

- **Examples:** ISO/IEC 27001 (requirements for an information security management system, certifiable), ISO/IEC 27002 (detailed guidance on controls) and PCI DSS (security for card data, required by contract of anyone who processes it).
- **It tells you:** **which** requirements to meet and, sometimes, **how**.

### Framework

A **reference structure** for getting organised. It is more flexible than a standard: you do not "pass" it, you **adapt** it to each organisation. It is usually not certified.

- **Examples:** the NIST Cybersecurity Framework 2.0, COBIT (IT governance) and ISO 31000 (guidelines for risk management).
- **It tells you:** **how to think about and organise** the work.

### Policy

An **internal** document, approved by management, that sets the organisation's own rules. It is mandatory **for the people who work there**.

- **Examples:** information security policy, password policy, acceptable use policy for devices.
- **It tells you:** **what** is expected inside the company.

Below the policies there are usually **procedures**, which explain **step by step how** to follow them (for example, "how to create and remove a user account").

### The difference in one table

| | Who writes it? | Is it mandatory? | Is it certified? | Example |
| --- | --- | --- | --- | --- |
| Regulation | The State or a regulator | Yes, by law | No: it is enforced and sanctioned | Law 25,326 |
| Standard | Standards bodies or the industry | Voluntary, unless required by contract or law | Often yes | ISO/IEC 27001, PCI DSS |
| Framework | Agencies or associations | Voluntary | Usually not | NIST CSF 2.0, ISO 31000 |
| Policy | The organisation itself | Yes, inside the organisation | No | Password policy |
| Procedure | The organisation itself | Yes, for whoever performs the task | No | Creating and removing users |

### How they relate

They work as a chain that goes from the general to the specific:

```
REGULATION          → "You must protect personal data."              (what, mandatory)
FRAMEWORK/STANDARD  → "This is how a security system is organised."  (how to organise)
POLICY              → "In this company, all remote access uses MFA." (our rules)
PROCEDURE           → "Step 1: enable MFA on the new account..."     (step by step)
CONTROL             → MFA configured and working.                    (what is done)
EVIDENCE            → The report showing 100% of users have MFA.     (the proof)
```

### When each one is used

- The **regulation** comes first, to know **what is mandatory** and non-negotiable.
- The **framework** is used when starting or reorganising the security programme, to have a structure and not forget anything.
- The **standard** is used when you need specific requirements or a **certification** (for example, because a customer asks for it).
- The **policy** is written to turn all of the above into **the organisation's own rules** that people can follow.

## Risk management

### The basic words

- **Asset:** something of value to the organisation (a customer database, a server, a key person, its reputation).
- **Threat:** what can cause harm (an attacker, a power cut, a human error).
- **Vulnerability:** the weakness the threat exploits (a weak password, an unpatched system).
- **Risk:** the possibility that a threat exploits a vulnerability and harms an asset. It is estimated by combining two things:

> **Risk = Likelihood × Impact**

### The process, step by step

The most widely used reference process is the one in **ISO 31000**. Let's follow it with an example: a small business that sells online and keeps its customers' data in a cloud system.

**0. Set the context and criteria.** Before starting, agree on what will be analysed (scope), how it will be measured (for example, scales from 1 to 5) and how much risk the organisation is willing to accept.

**1. Identify.** Build a list of what can go wrong by asking: which assets do we have? which threats affect them? which vulnerabilities are there? In the small business: *"An attacker steals an employee's password through phishing and gets into the customer system"*.

**2. Analyse.** Estimate the **likelihood** (how often could it happen?) and the **impact** (how serious would it be?) of each risk. In the small business: likelihood 4 (employees often receive phishing and there is no MFA), impact 4 (data leak, possible sanctions and lost customers). Level: **16**.

**3. Evaluate.** Compare each risk's level with the criteria set at the start to decide **which ones to treat and in what order**.

| Level | Range | What is done |
| --- | --- | --- |
| 🟢 Low | 1 to 4 | Can be accepted and monitored |
| 🟡 Medium | 5 to 12 | Treated with a plan and deadlines |
| 🔴 High | 15 to 25 | Treated immediately |

In the small business, 16 is **high**: action is needed now.

**4. Treat.** Decide what to do with each risk. There are four options (the ones described in ISO/IEC 27005, the guidance on information security risk management):

| Option | What it means | Example in the small business |
| --- | --- | --- |
| Mitigate (or reduce) | Apply controls to lower the likelihood or the impact | Enable MFA and run anti-phishing training |
| Transfer (or share) | Pass part of the consequence to a third party | Buy cyber insurance |
| Avoid | Stop the activity that creates the risk | Stop storing data that is not needed |
| Accept (or retain) | Knowingly take on the risk without doing more | Accept a low risk that costs more to treat than to suffer |

:::tip[Transferring is not eliminating]
Insurance can cover part of the cost of a leak, but **it does not stop the data from leaking** or the damage to reputation. That is why transferring is almost always combined with mitigating.
:::

**5. Monitor and review.** Risks change: new systems, new threats, new employees appear. The analysis is repeated periodically (for example, once a year) and whenever there is a significant change.

Throughout the process, the people involved are **consulted and kept informed**, and everything is **recorded** in a **risk register**: a table with each risk, its level, its owner, the chosen treatment and its status.

### Inherent risk and residual risk

- **Inherent risk:** the level of the risk **before** applying controls.
- **Residual risk:** the level that **remains after** applying them.

In the small business, after enabling MFA and training staff, the likelihood drops from 4 to 2. The residual risk becomes 2 × 4 = **8 (medium)**. Risk almost never reaches zero: the goal is for the residual risk to sit **within what the organisation is willing to accept**.

### Accepting a risk

Accepting a risk is a valid decision, but it has to be **formal**:

- It is decided by **the risk owner** or by management, not by the technician who found it.
- It is **in writing**: which risk is accepted, why, until when and who approved it.
- It has to be **within the defined risk appetite**.
- It is **reviewed** from time to time, because conditions change.

:::danger[Ignoring is not accepting]
A risk that nobody analysed or approved is not "accepted": it is **ignored**. The difference is huge when an incident happens or an audit arrives.
:::

## Security controls

A **control** is any measure that **modifies a risk**: it can be a process, a policy, a tool, a practice or a configuration. Controls are the concrete way to treat risks.

### By when they act

| Type | What it does | When it acts | Examples |
| --- | --- | --- | --- |
| Preventive | Stops the incident from happening | Before | MFA, firewall, training, encryption |
| Detective | Warns that something is happening or happened | During | Alerts for unusual sign-ins, log monitoring, antivirus |
| Corrective | Limits the damage and restores normal operation | After | Restoring a backup, locking a compromised account, incident response plan |

A useful rule of thumb: **preventive controls lower the likelihood** and **corrective controls lower the impact**.

### By their nature

| Type | What it is | Examples |
| --- | --- | --- |
| Administrative | Rules, processes and people | Policies, procedures, training, access reviews |
| Technical (or technological) | Technology that enforces the protection | MFA, encryption, firewall, EDR, automatic backups |
| Physical | Protection of spaces and equipment | Locks, cameras, access control to the server room |

The two classifications combine: training is an **administrative and preventive** control; a system alert is **technical and detective**; restoring a backup by following a procedure is **technical, administrative and corrective**.

For reference, Annex A of **ISO/IEC 27001:2022** lists 93 controls grouped into four themes: organisational (37), people (8), physical (14) and technological (34). You do not have to apply all of them: they are chosen according to the risks.

### How to turn a risk into a control

This is the step that connects theory and practice. With the small business's risk:

1. **Risk:** credential theft through phishing and access to the customer system (level 16).
2. **Cause:** employees do not recognise phishing and a stolen password is enough to get in.
3. **Control objective:** a stolen password should not be enough to get in, and any attempt should be detected quickly.
4. **Controls**, combining types:
   - **Technical preventive:** mandatory MFA on the system and on email.
   - **Administrative preventive:** anti-phishing training every six months.
   - **Technical detective:** an alert for sign-ins from new countries or devices.
   - **Administrative corrective:** a procedure to lock the account and change passwords in under an hour.
5. **Control owner:** who implements and maintains it (for example, the IT manager).
6. **Evidence:** how it will be shown to work (report of users with MFA, training attendance records, generated alerts).
7. **Indicator:** how it is measured (for example, "% of users with MFA" or "% of employees who report the test phishing email").

:::tip[Defence in depth]
No control is perfect. That is why several types are combined: if the preventive one fails, the detective one warns; if something does happen, the corrective one limits the damage.
:::

## Compliance: how to prove an organisation complies

Complying is not enough: you have to **be able to prove it**. Five pieces are used for that.

### 1. Requirement

What the regulation, the standard, the contract or the policy **asks for**. For example: *"Access to systems with personal data must be controlled"*.

### 2. Evidence

The **proof** that the requirement is met. It can be:

- **Documents:** approved policies, procedures, contracts.
- **Records:** logs, tickets, minutes, attendance lists.
- **Configurations:** screenshots or exports showing how a system is configured.
- **Interviews and observation:** the auditor asks or watches how the task is done.

Good evidence is **dated, complete, verifiable and from the period being audited**. An unapproved policy or an undated screenshot is worth little.

### 3. Gap analysis

Comparing **where we are today** with **where we should be** according to the requirement. The difference is the **gap**. It is usually done before an audit or when starting to adopt a standard.

| Requirement | Current state | Gap | Action | Owner | Date |
| --- | --- | --- | --- | --- | --- |
| Access with MFA | Only email has MFA | The customer system has no MFA | Enable MFA on the system | IT | 31/03 |
| Periodic access review | Not done | No review or record | Quarterly review with signed minutes | IT + HR | 30/04 |
| Approved security policy | There is a draft | Not approved by management | Approve and communicate | Management | 15/02 |

### 4. Audit

A **systematic and independent** review that checks whether the requirements are met, based on evidence.

- **Internal:** carried out by the organisation itself (or someone it hires), to find problems before anyone else does.
- **External:** carried out by an independent third party. It can be for **certification** (for example, to obtain ISO/IEC 27001), on behalf of a customer or by a regulator.

The result is a set of **findings**: nonconformities (something that is not met), observations (something that could fail) and opportunities for improvement.

### 5. Follow-up

Each finding generates an **action plan** with an owner and a date. Follow-up checks that the actions are carried out and that **they work**. It relies on indicators:

- **KPI** (key performance indicator): measures whether the controls work. Example: "% of users with MFA".
- **KRI** (key risk indicator): warns if a risk is growing. Example: "number of blocked access attempts per month".

Then the cycle starts again: new risks, new controls, new evidence. It is a process of **continual improvement**, not a one-off task.

## The full cycle

```
GOVERNANCE   → sets objectives, owners, policies and risk appetite
     ↓
RISK         → identify → analyse → evaluate → treat → monitor
     ↓
CONTROLS     → preventive, detective and corrective (administrative, technical, physical)
     ↓
COMPLIANCE   → requirement → evidence → gap → audit → follow-up
     ↓
GOVERNANCE   → management reviews the results and adjusts course
```

## Sources

- [OCEG: What is GRC?](https://oceg.org/about/what-is-grc/)
- [NIST: Cybersecurity Framework 2.0 — Resource & Overview Guide (SP 1299)](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1299.pdf)
- [NIST CSRC: definition of control](https://csrc.nist.gov/glossary/term/control)
- [ISO 31000:2018 Risk management — Guidelines (table of contents preview, Spanish)](https://webstore.ansi.org/preview-pages/ISO/preview_ISO+31000-2018[S].pdf)
- [ANSI: comparison between ISO/IEC 27001:2013 and 27001:2022](https://blog.ansi.org/anab/iso-iec-27001-2013-2022-comparison/)
- [BCRA: Minimum requirements for managing and controlling technology and information security risks (consolidated text, Spanish)](https://www.bcra.gob.ar/archivos/Pdfs/Texord/t-rmgcti.pdf)

*This article is part of the GRC section. To see these concepts applied to a real case, read the analysis of the [new fines under Argentina's Law 25,326](/en/articles/multas-ley-25326-mirada-grc/).*
