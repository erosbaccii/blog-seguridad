---
title: "NIST Cybersecurity Framework 2.0 explained: the 6 functions, profiles and tiers"
description: "What NIST CSF 2.0 is, how its 6 functions, 22 categories and 106 subcategories are organised, what profiles and tiers are, and how to use it step by step."
pubDate: 2026-12-23
category: "grc"
tags: ["GRC", "NIST", "NIST CSF", "frameworks", "risk management"]
nivel: "intermedio"
publico: ["empresas", "tecnicos"]
lang: "en"
translationOf: "nist-csf-2"
draft: false
---

The NIST Cybersecurity Framework is free and can be read in full on the NIST website, which makes it a very good starting point for anyone getting into GRC. I used it, together with ISO 27001 and PCI DSS, as a reference for choosing controls in my Risk Assessment project. In this article I explain how it is built and how it is used.

## Who this is for

For any organisation, of any size or sector, that wants to organise its cybersecurity, and for anyone working in GRC or security. If the concepts of framework, standard and control are not clear to you yet, read [What is GRC](/en/articles/que-es-grc/) first.

*This article is part 3 of a series on frameworks and standards: [ISO 27001](/en/articles/iso-27001/), [ISO 27002](/en/articles/iso-27002/), NIST CSF 2.0 and [PCI DSS](/en/articles/pci-dss/).*

## What NIST CSF is

**NIST** (the National Institute of Standards and Technology) is a United States government agency. In 2014 it published the first version of the Cybersecurity Framework, designed for that country's critical infrastructure. Over time, companies of every size around the world started using it.

Version **2.0** came out in **February 2024**, with two big changes:

- It is no longer focused only on critical infrastructure and is now presented as useful for **any organisation**.
- It added a sixth function: **Govern**.

### Why it is a framework and not a standard

NIST CSF **is not certified** and **does not say how** to do each thing. It describes **outcomes** an organisation should achieve (for example, "access is managed according to the principle of least privilege") and leaves each organisation to decide how to get there, based on its size, its risks and its budget.

| | NIST CSF 2.0 | ISO/IEC 27001 |
| --- | --- | --- |
| Type | Framework | Standard |
| Is it certified? | No | Yes |
| Is it free? | Yes | No, it is purchased |
| Focus | Cybersecurity outcomes to achieve | Requirements for a management system |
| Flexibility | Very high | High, but with mandatory requirements |

:::tip[They do not compete: they complement each other]
Many organisations use NIST CSF to **organise and communicate** their cybersecurity, and ISO 27001 to **certify** their management system. The controls in [ISO 27002](/en/articles/iso-27002/) even have an attribute that classifies them by NIST's functions.
:::

## The three components

CSF 2.0 has three parts:

1. **The Core:** the list of cybersecurity outcomes, organised into functions, categories and subcategories.
2. **Organizational Profiles:** used to describe where the organisation is today and where it wants to be.
3. **Tiers:** describe how mature the risk management practices are.

## The Core: 6 functions, 22 categories and 106 subcategories

The Core is a hierarchy:

```
FUNCTION         → the overall goal                    (6 in total)
  CATEGORY       → an area within the function         (22 in total)
    SUBCATEGORY  → a specific outcome to achieve       (106 in total)
```

Each subcategory has a code. For example, **PR.AA-01** is subcategory 1 of category **AA** (identity management, authentication and access control) in the **PR** (Protect) function.

### The 6 functions

| Function | Code | Question it answers | Examples of what it includes |
| --- | --- | --- | --- |
| Govern | GV | Who decides, with what strategy, and how is it overseen? | Context, risk strategy, roles, policies, oversight, supplier risk |
| Identify | ID | What do we have and what risks are there? | Asset inventory, risk assessment, improvement |
| Protect | PR | How do we stop something from happening? | Access and authentication, training, data security, platform and infrastructure security |
| Detect | DE | How do we notice that something is happening? | Continuous monitoring, event analysis |
| Respond | RS | What do we do when it happens? | Incident management, analysis, communication, containment |
| Recover | RC | How do we get back to normal? | Executing the recovery plan, communication |

The functions **are not steps in order**: NIST makes clear they are worked on **at the same time and continuously**. **Govern** sits at the centre because it defines how the other five are applied.

### The 22 categories

| Function | Categories |
| --- | --- |
| Govern (6) | Organizational context · Risk management strategy · Roles, responsibilities and authorities · Policy · Oversight · Cybersecurity supply chain risk management |
| Identify (3) | Asset management · Risk assessment · Improvement |
| Protect (5) | Identity management, authentication and access control · Awareness and training · Data security · Platform security · Technology infrastructure resilience |
| Detect (2) | Continuous monitoring · Adverse event analysis |
| Respond (4) | Incident management · Incident analysis · Incident response reporting and communication · Incident mitigation |
| Recover (2) | Incident recovery plan execution · Incident recovery communication |

:::important[What is new in version 2.0]
The **Govern** function includes a whole category on **supply chain risk**: suppliers and third parties. It responds to attacks that came in through a supplier, which are now among the most common.
:::

## Profiles: where I am and where I want to be

A **profile** describes an organisation's cybersecurity situation using the Core's outcomes. There are two main types:

- **Current profile:** which Core outcomes the organisation **already achieves** today, and how.
- **Target profile:** which outcomes it **wants or needs** to achieve, according to its risks, obligations and budget.

The difference between the two is the **gap**, and the **action plan** comes from it.

| Subcategory (summarised) | Current profile | Target profile | Gap | Action |
| --- | --- | --- | --- | --- |
| Inventory of devices and systems | Partial, in an outdated spreadsheet | Complete and updated every quarter | Devices are missing and there is no owner | Assign an owner and an inventory tool |
| User authentication | Password only | MFA on all critical systems | No MFA on the customer system | Enable MFA within 60 days |
| Incident response plan | Does not exist | Written plan tested once a year | No plan | Write it and run a tabletop exercise |

There are also **community profiles**: target profiles built for a sector or a type of organisation, which serve as a starting point.

## Tiers: how mature the management is

**Tiers** describe the **rigour** with which the organisation manages its cybersecurity risks. There are four:

| Tier | Name | What it looks like in practice |
| --- | --- | --- |
| 1 | Partial | Security is handled case by case, reacting to problems |
| 2 | Risk informed | Management knows the risks, but practices are not formalised across the organisation |
| 3 | Repeatable | There are approved policies and processes that are always applied the same way and kept up to date |
| 4 | Adaptive | The organisation improves continuously and adapts to new threats based on what it learns |

:::warning[Not everyone has to reach tier 4]
Tiers are not a competition. A small business can reasonably aim for tier 2 or 3. The right tier depends on each organisation's risks, obligations and resources.
:::

## How to use it, step by step

1. **Define the scope:** the whole organisation or one area, service or system.
2. **Gather information:** assets, known risks, legal and contractual obligations, existing policies.
3. **Build the current profile:** go through the subcategories and note what is met and how.
4. **Build the target profile:** decide which outcomes are needed and with what priority.
5. **Analyse the gap** and build an **action plan** with owners, deadlines and budget.
6. **Implement** and **measure** progress.
7. **Repeat** the cycle periodically.

### Tools NIST provides

NIST publishes free resources for applying the framework:

- **Implementation examples:** concrete ideas for achieving each subcategory (there are 363).
- **Informative references:** mappings between each subcategory and other standards, such as ISO 27001 or NIST SP 800-53.
- **Quick-start guides:** short guides to get started, including one for small businesses.
- **An online reference tool** to explore and download the Core.

## Common mistakes

- **Treating it as a 106-item checklist.** They are outcomes to prioritise, not boxes to tick.
- **Skipping the Govern function.** Without roles, strategy and oversight, the rest does not hold up.
- **Setting an impossible target profile** for the available budget.
- **Doing it once and forgetting about it.** The framework is designed to be repeated.

## Sources

- [NIST: The NIST Cybersecurity Framework (CSF) 2.0 (CSWP 29)](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf)
- [NIST: CSF 2.0 Resource & Overview Guide (SP 1299)](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1299.pdf)
- [NIST: Cybersecurity Framework FAQs](https://www.nist.gov/cyberframework/faqs)
- [The Register: NIST publishes CSF 2.0](https://www.theregister.com/2024/02/27/nist_cybersecurity_framework_2/)
