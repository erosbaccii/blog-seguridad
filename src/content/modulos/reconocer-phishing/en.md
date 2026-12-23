---
title: How to spot a phishing email
description: The signs that give away a fake message, how to check a link without opening it, and what to do if you already clicked.
order: 1
minutes: 15
pubDate: 2026-11-14
updatedDate: 2026-12-23
lang: en
translationOf: "reconocer-phishing"
quiz:
  - question: "You get an email from \"your bank\" saying your account will be locked in 24 hours unless you confirm your details. What do you do?"
    options:
      - "Click the link in the email and confirm my details quickly, just in case."
      - "Reply to the email asking whether it is real."
      - "Skip the link; open the bank's app or type its website address myself, or call the number on my card."
      - "Forward it to my contacts to warn them."
    answer: 2
    explanation: "Urgency is the classic sign. Always verify through a channel you choose (the app, the address typed by hand or the official phone number), never the one the message gives you. Replying to the email puts you in touch with whoever sent it."
  - question: "Who owns this link? https://arca.gob.ar.pagos-online.example/deuda"
    options:
      - "arca.gob.ar"
      - "pagos-online.example"
      - "deuda"
      - "ARCA, because its name comes first."
    answer: 1
    explanation: "The owner is what comes right before the first slash \"/\", looking at the end: pagos-online.example. Whoever bought that domain can write \"arca.gob.ar\" on the left without anyone’s permission."
  - question: "You get a \"Microsoft\" alert about an unusual sign-in. When you hover over it, the link reads https://account.rnicrosoft.com/seguridad. Is it Microsoft?"
    options:
      - "Yes, the domain is microsoft.com."
      - "No: it says \"rnicrosoft\" (an r and an n together), not \"microsoft\"."
      - "Yes, because it starts with \"account\", the accounts page."
    answer: 1
    explanation: "Look closely: an r and an n together look like an m. The owner is rnicrosoft.com, a different domain anyone could register. It is one of the most common tricks with well-known brands."
  - question: "Which of these addresses really belongs to ARCA, Argentina’s tax agency?"
    options:
      - "https://arca-gob-ar.com/clave"
      - "https://arca.gob.ar.validar-clave.net"
      - "https://www.arca.gob.ar/clave"
      - "https://www.arrca.com.ar/clave"
    answer: 2
    explanation: "Only in www.arca.gob.ar is the end before the first slash arca.gob.ar. The others use hyphens instead of dots, put the name on the left as decoration, or add an extra letter."
  - question: "This link came in a message with a \"deal\": https://www.mercadolibre.com.ar@ofertas-del-dia.net/producto Where does it take you?"
    options:
      - "mercadolibre.com.ar"
      - "ofertas-del-dia.net"
      - "There is no way to know."
    answer: 1
    explanation: "In a web address, everything before an \"@\" is ignored. The browser takes you to ofertas-del-dia.net. The Mercado Libre name is only there to fool you."
  - question: "You get an email from soporte@microsoft.com.alertas-cuenta.net. Which domain is it from?"
    options:
      - "microsoft.com"
      - "alertas-cuenta.net"
      - "Microsoft, because it says \"soporte@microsoft.com\"."
    answer: 1
    explanation: "In an email, the domain is what comes after the \"@\", and you also have to look at the end: alertas-cuenta.net. The \"microsoft.com\" part was made up by the sender."
  - question: "You long-press a link on your phone and see https://xn--pple-43d.com/login. What do you do?"
    options:
      - "Open it: it is apple.com written another way."
      - "Do not open it: \"xn--\" means the name uses special letters that can imitate apple.com."
      - "Open it if the page has a padlock."
    answer: 1
    explanation: "Addresses starting with \"xn--\" use letters from other alphabets. Some browsers show them as if they were \"apple.com\", but it is a different domain. The padlock changes nothing: a fake page can have one too."
  - question: "An email has no spelling mistakes, uses the right logo and greets you by name. Is that enough to trust it?"
    options:
      - "Yes, fake emails always have mistakes."
      - "No. Logos are easy to copy, your name may be in a data breach, and automated tools now write texts without errors."
      - "Yes, if it has my name they must know me."
    answer: 1
    explanation: "A polished design proves nothing. Look at what they ask for (details, payments, hurrying up) and at the real domain of the sender and the links."
  - question: "You clicked a link and typed your email password into a fake page. What should you do first?"
    options:
      - "Nothing, as long as nothing strange has happened yet."
      - "Delete the email so there is no trace."
      - "Change that password on the official website (and on any other site where you use it), turn on two-step verification and tell support or the security team."
    answer: 2
    explanation: "The sooner you change the password, the less time the attacker has. Reporting it lets someone check for logins and protect other people who got the same message."
  - question: "You get a text message from a \"delivery company\" with a link to pay a pending fee for your package. What is it?"
    options:
      - "Probably smishing, phishing by text message. I check the delivery status on the official website, typing the address myself."
      - "It must be real, because text messages cannot be faked."
      - "It is real if the amount is small."
    answer: 0
    explanation: "Phishing is not only email. Text messages, WhatsApp, phone calls and QR codes use the same tricks. A small amount is exactly what keeps you from thinking twice."
---

**Phishing** is a trick to get you to do something that benefits the attacker: open a link, type your password, download a file or make a payment. It almost always pretends to come from someone you already trust, such as your bank, an online store, a government agency, a delivery company or your own workplace.

In this module you will learn to stop in time: which signs to look for, how to check a link without opening it, and what to do if you already fell for it.

:::tip[The golden rule]
If a message asks you to **hurry** and **do something** (pay, log in, confirm details), stop. Verify through a channel you choose: the official app, the address typed by hand or the phone number on your card.
:::

## Warning signs

No single sign is proof, but the more of them show up together, the more likely it is a scam.

### Urgency, fear or a prize

"Your account will be locked today", "final notice", "you won a prize", "your package will be returned unless you pay". The goal is to make you act before you think. Real companies almost never give you a deadline of hours by email.

### The sender does not add up

Anyone can set the **name** you see ("Example Bank"). What matters is the full **address**, especially what comes after the @. Be wary of domains with swapped letters, extra words ("-security", "-support") or free email accounts claiming to be a company. For example, ARCA, Argentina’s tax agency, warns that its emails come from `@arca.gob.ar`, and that fake ones use variants such as "arc4" or "arrca", or Gmail or Outlook accounts.

In an email, the domain is what comes **after** the `@`. Web links work differently, as we will see below.

### They ask for details, codes or a payment

Passwords, verification codes you receive by text message, full card details, photos of your ID. A legitimate service **does not ask for your password or codes**: those codes are the key to your account.

### Links and attachments you did not expect

An "invoice" you never asked for, a compressed file, a document asking you to "enable content" or "enable macros". If you were not expecting it, confirm with the supposed sender through another channel.

### Generic greeting or something that does not fit

"Dear customer", a company you have no account with, an odd request from your boss outside working hours. Careful: **the lack of mistakes proves nothing**. A fake message today can be perfectly written and carry the right logo.

:::warning
A message that includes your name, your ID number or the last digits of your card is not necessarily real. That data may come from earlier breaches.
:::

## How to check a link without opening it

The text of a link (what you see in blue or on a button) can say anything. What matters is **where it really takes you**. Checking it takes three steps.

### Step 1: see the real address without tapping it

- **On a computer:** hover the mouse over the link without clicking. The real address shows up at the bottom left of the screen.
- **On a phone:** long-press the link until a menu with the address appears. Do not tap "Open".

If the link text says one thing and the real address says another, that is already a reason not to open it.

### Step 2: find the owner of the site

Every web address has an **owner**: the company or person who registered it. That owner is the **domain**, and it is the only thing that tells you whose site it is. To find it:

1. Remove the beginning: `https://` or `http://`.
2. Find the **first slash** `/`. Everything after it is the "path" inside the site and does not tell you who owns it: cover it up.
3. Of what is left, look at **the end**. The last parts, separated by dots, are the owner.

For example, with an official address of ARCA (Argentina’s tax agency):

```
https://serviciosweb.arca.gob.ar/consultas/deuda
        └─────┬────┘ └────┬────┘└───────┬──────┘
              │           │             └─ path: ignore it
              │           └─ OWNER: arca.gob.ar
              └─ chosen by the owner
```

In Argentina many domains end in two parts, such as `.com.ar`, `.gob.ar` or `.org.ar`. That is why the owner is the name plus that ending: `arca.gob.ar`, `mercadolibre.com.ar`.

:::important[Why does the end matter and not the beginning?]
Because the owner of a domain can write **anything they want on the left**. If someone buys `pagos-online.example`, they can build the address `arca.gob.ar.pagos-online.example` without anyone’s permission. The ARCA name there is just decoration: the site belongs to `pagos-online.example`.
:::

### Step 3: compare it letter by letter with the official one

| What you see | Real owner | Is it ARCA? | The trick |
| --- | --- | --- | --- |
| `https://www.arca.gob.ar/ingresar` | `arca.gob.ar` | ✅ Yes | None |
| `https://serviciosweb.arca.gob.ar/deuda` | `arca.gob.ar` | ✅ Yes | ARCA chose what is on the left |
| `https://arca.gob.ar.pagos-online.example/deuda` | `pagos-online.example` | ❌ No | The ARCA name is on the left, as decoration |
| `https://pagos-online.example/arca.gob.ar` | `pagos-online.example` | ❌ No | The name is in the path, after the slash |
| `https://arca-gob-ar.com/clave` | `arca-gob-ar.com` | ❌ No | Hyphens instead of dots |
| `https://www.arrca.com.ar` | `arrca.com.ar` | ❌ No | A repeated letter |

:::important
The padlock and `https://` only mean the connection is encrypted, **not that the site is who it claims to be**. A fake page can have a padlock too.
:::

### Harder tricks to spot

- **Letters that look alike.** An `r` and an `n` together look like an `m` (`rnicrosoft.com`), the number `0` looks like an `o` and `1` looks like an `l`. Read slowly, letter by letter.
- **Letters from other alphabets.** Some letters from other languages, such as Russian, look identical to ours. If the address contains `xn--`, the name uses special characters: do not open it.
- **An @ inside the link.** In a web address, everything before an `@` is ignored. In `https://www.arca.gob.ar@mi-turno.example`, the real site is `mi-turno.example`.
- **Short links and QR codes.** An address like `bit.ly/...` or a QR code does not show the destination. If you cannot see where it goes, do not open it: look up the site yourself.

:::tip[The safest shortcut]
You do not have to decode every link. If you have the slightest doubt, do not touch it: type the official address into the browser yourself or use the app.
:::

## It is not only email

The same tricks arrive through other channels:

- **Text messages** (smishing): "Your package is on hold, pay the shipping fee here".
- **WhatsApp and social media**: a contact "with a new number" asking for money, or fake technical support.
- **Phone calls** (vishing): someone claiming to be from the bank asking for the code "you just received".
- **QR codes** (quishing): a QR code stuck on the street or sent by email that leads to a fake page.

In every case the defense is the same: do not use the contact details they give you; look up the official channel yourself.

## What to do if you get one

1. **Do not click or reply.** Do not download attachments either.
2. **Verify through another channel** if in doubt: the official app, the address typed by hand or the official phone number.
3. **Report it.** At work, tell the IT or security team, using the report button if there is one. In your personal email, mark it as phishing or spam.
4. **Delete it** once you have reported it.

## What to do if you already clicked

It happens to anyone. What matters is acting fast:

1. **If you typed a password**, change it right away on the official website or app, and on any other site where you use the same one.
2. **Turn on two-step verification** for that account if you did not have it yet.
3. **If you gave card or bank details**, call your bank at its official number to block the card and check your transactions.
4. **If you downloaded or opened a file**, disconnect the device from the network and tell the IT team (at work) or run an up-to-date antivirus scan (at home).
5. **Speak up.** At work, reporting quickly helps protect everyone else: the same message probably reached other people.

:::danger
Never give anyone a verification code you received by text message, email or app, even if they say they are from the bank or support. With that code they can get into your account.
:::

## Summary

- Urgency + a request for details or payments = stop and verify.
- Find the **owner** of every link: what comes right before the first slash `/`, looking at the end. Compare it letter by letter with the official one.
- A padlock does not guarantee the site is legitimate.
- Always verify through a channel you choose.
- If you fell for it: change the password, turn on two-step verification and speak up.

## Sources

- [ARCA: phishing reports (Spanish)](https://www.afip.gob.ar/seguridad/consejos-de-seguridad/phishing/reportes.asp)
- [Con Vos en la Web (Argentina): phishing (Spanish)](https://www.argentina.gob.ar/justicia/convosenlaweb/situaciones/phishing)
- [INCIBE: how to check whether a link is malicious (Spanish)](https://www.incibe.es/ciudadania/formacion/recursosdescargables/comprobar-enlace-malicioso)
- [CISA: Recognize and Report Phishing](https://www.cisa.gov/secure-our-world/recognize-and-report-phishing)
- [Malwarebytes: how to check if a link is safe](https://www.malwarebytes.com/cybersecurity/basics/how-to-check-if-a-link-is-safe)
- [SANS Internet Storm Center: One URL, Three Different Tricks](https://isc.sans.edu/diary/33366)
- [Huntress: What Is Punycode?](https://www.huntress.com/cybersecurity-101/topic/what-is-punycode-cybersecurity-guide)
