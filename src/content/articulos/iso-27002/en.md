---
title: "ISO/IEC 27002 explained: the guide to implementing security controls"
description: "What ISO/IEC 27002 is, how it differs from ISO 27001, how its 93 controls are organised, what the five attributes are and which 11 controls are new in the 2022 version."
pubDate: 2026-12-23
category: "grc"
tags: ["GRC", "ISO 27002", "ISO 27001", "controls", "standards"]
nivel: "intermedio"
publico: ["empresas", "tecnicos"]
lang: "en"
translationOf: "iso-27002"
draft: false
---

If ISO 27001 says what has to exist to manage security, ISO 27002 explains how to apply each control in practice. It is the most useful standard when a control has to be made concrete, and the one that causes the most confusion, because it is often mixed up with ISO 27001.

## Who this is for

For anyone who has to **implement** security controls (IT managers, analysts, consultants) and for anyone preparing an ISO 27001 audit. It helps to have read the article on [ISO/IEC 27001](/en/articles/iso-27001/) first.

*This article is part 2 of a series on frameworks and standards: [ISO 27001](/en/articles/iso-27001/), ISO 27002, [NIST CSF 2.0](/en/articles/nist-csf-2/) and [PCI DSS](/en/articles/pci-dss/).*

## What ISO/IEC 27002 is

ISO/IEC 27002 is a **code of practice** for information security controls. Its current version was published on **15 February 2022**.

For each control, the standard explains what it is, what it is for and how to implement it. It is the "instruction manual" for the controls in Annex A of ISO 27001.

### How it differs from ISO 27001

This is the most common confusion, so it is worth making it clear:

| | ISO/IEC 27001 | ISO/IEC 27002 |
| --- | --- | --- |
| What it is | Requirements for a management system (ISMS) | Guidance for implementing controls |
| Question it answers | What has to exist to manage security? | How is each control applied? |
| Is it certified? | Yes | No |
| Controls | Lists them in Annex A, one line each | Explains them in detail, with implementation guidance |
| Language | "The organisation shall…" (mandatory for certification) | "It is recommended…" (guidance) |

Both documents have **the same 93 controls, with the same numbering**. That is why they are used together: control A.8.13 in ISO 27001 ("Information backup") is control 8.13 in ISO 27002, where it explains how to do it.

## How it is organised

### Four themes

The 2013 version had 14 domains. In 2022 they were reorganised into **four themes**, with a simple criterion: is the control about the organisation, people, the physical space or technology?

| Theme | Clause | Number | Examples |
| --- | --- | --- | --- |
| Organisational | 5 | 37 | Policies, roles, asset inventory, information classification, suppliers, incidents, continuity |
| People | 6 | 8 | Background screening, terms of employment, awareness, remote working |
| Physical | 7 | 14 | Security perimeters, physical entry, clear desk and clear screen, equipment protection |
| Technological | 8 | 34 | Privileged access, authentication, malware, vulnerabilities, backups, logging, networks, cryptography, secure development |

### What each control looks like inside

Each ISO 27002 control follows the same structure:

1. **Title:** the short name of the control.
2. **Attribute table:** its five attributes (covered below).
3. **Control:** what should be done, in one or two sentences.
4. **Purpose:** why the control exists.
5. **Guidance:** how to implement it. This is the most useful part.
6. **Other information:** clarifications, references to other standards, examples.

For example, control **8.13 Information backup** explains, among other things, that a backup policy must be defined, that copies have to be **tested** with restores and that they should be kept in a different location from the original systems.

## The five attributes

The big new feature in 2022 is that each control has **five attributes**. They are used to **filter and sort** controls according to what you need to look at. Think of them as tags.

| Attribute | What it indicates | Possible values |
| --- | --- | --- |
| Control type | When it acts in relation to an incident | Preventive, Detective, Corrective |
| Information security properties | What it protects | Confidentiality, Integrity, Availability |
| Cybersecurity concepts | Which stage of cybersecurity it belongs to | Identify, Protect, Detect, Respond, Recover |
| Operational capabilities | Which work area carries it out | 15 capabilities, for example: governance, asset management, identity and access management, continuity, supplier security |
| Security domains | Which broad domain it belongs to | Governance and ecosystem, Protection, Defence, Resilience |

:::tip[What they are useful for in practice]
With the attributes you can build different views of the same controls. For example:
- A SOC team can filter only the **detective** controls.
- Someone preparing a continuity plan can filter the ones that protect **availability**.
- Someone working with NIST can sort the controls by **Identify, Protect, Detect, Respond and Recover**, which match the functions of the [NIST CSF](/en/articles/nist-csf-2/).
:::

## The 11 new controls in 2022

Of the 93 controls, **11 are new**. They show how threats and technology have changed since 2013:

| Control | Name | What it covers, simply put |
| --- | --- | --- |
| 5.7 | Threat intelligence | Collecting and analysing information about threats to anticipate them |
| 5.23 | Information security for use of cloud services | Rules for acquiring, using and exiting cloud services |
| 5.30 | ICT readiness for business continuity | Making sure technology is ready to keep working during a crisis |
| 7.4 | Physical security monitoring | Watching physical spaces (cameras, alarms, sensors) |
| 8.9 | Configuration management | Defining and controlling secure system configurations |
| 8.10 | Information deletion | Securely deleting information when it is no longer needed |
| 8.11 | Data masking | Hiding sensitive data (for example, showing only the last digits) |
| 8.12 | Data leakage prevention | Detecting and preventing information from leaving without permission |
| 8.16 | Monitoring activities | Monitoring networks and systems to detect anomalous behaviour |
| 8.23 | Web filtering | Blocking access to malicious websites |
| 8.28 | Secure coding | Applying security good practices when programming |

In addition, **24 controls** from the previous version were merged and **58** were revised.

## How it is used in practice

ISO 27002 is used at three points:

1. **When choosing controls.** After assessing risks, the guidance helps you understand what each control does and whether it treats a specific risk. The result goes into the ISO 27001 Statement of Applicability.
2. **When implementing.** The "Guidance" section of each control works as a list of things to take into account.
3. **When auditing.** Internal auditors use it to know what to look for and what evidence to ask for.

### Example: from risk to control

A small business identifies this risk: *"An employee who left the company still has their user account and logs into the customer system"*.

1. It looks up the related controls in ISO 27002: **5.18 Access rights** and **6.5 Responsibilities after termination or change of employment**.
2. It reads the guidance for each one: remove access when employment ends, review permissions periodically and keep a record.
3. It implements an offboarding procedure with a checklist and a quarterly review of active users.
4. In the Statement of Applicability it marks those controls as applicable and justifies them with the risk.
5. It keeps the evidence: the minutes of the quarterly reviews and the offboarding tickets.

:::warning[It is not a list to comply with from start to finish]
ISO 27002 does not ask you to apply all 93 controls as they are. It is a reference guide: you take what is useful for your risks and adapt it to the size and reality of the organisation.
:::

## An example with my Windows auditor

My Windows security auditor, written in Python, checks a computer's configuration. Many of those checks map to ISO 27002 controls:

- Detecting the antivirus and the status of its signatures relates to control **8.7 Protection against malware**.
- Checking the password policy (minimum length and expiry) and account lockout after failed attempts relates to **5.17 Authentication information** and **8.5 Secure authentication**.
- Looking for insecure services, such as Telnet or FTP, relates to **8.9 Configuration management**.
- Checking event logging and SIEM agents relates to **8.15 Logging** and **8.16 Monitoring activities**.
- Checking time synchronisation relates to **8.17 Clock synchronisation**: without the correct time, logs from different machines cannot be compared during an investigation.

The tool does not replace an audit, but it shows something important: a control from the standard can be turned into a concrete, repeatable check that leaves evidence.

## Other standards in the family

ISO 27002 has "sister" standards that adapt it to specific contexts. The best known are:

- **ISO/IEC 27017:** controls for cloud services.
- **ISO/IEC 27018:** protection of personal data in the cloud.
- **ISO/IEC 27701:** an extension for privacy management.

## Sources

- [ISO: ISO/IEC 27002:2022 Information security controls](https://www.iso.org/standard/75652.html)
- [Cloud Security Alliance: ISO/IEC 27002:2022, understanding the update](https://cloudsecurityalliance.org/blog/2022/02/23/iso-iec-27002-2022-understanding-the-update)
- [EY: what the updated ISO 27002:2022 means for you](https://www.ey.com/en_be/technical/financial-services/financial-services-alerts/what-does-the-updated-iso-27002-2022-mean-for-you)
- [BSI: what changed in ISO/IEC 27001:2022 (infographic)](https://www.bsigroup.com/globalassets/localfiles/pl-pl/ISO%2027001/bsi-isoiec-27001-changes-infographic.pdf)
