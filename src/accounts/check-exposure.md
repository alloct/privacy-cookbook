---
title: Check What's Been Exposed
description: Find out which breaches include your email addresses and passwords, what else about you is already public, and get alerted to the next breach.
tags:
  - accounts
  - breaches
status: published
type: recipe
time: 30 minutes, then a few minutes whenever an alert arrives
difficulty: easy
threat: Attackers using details from old breaches (passwords, phone numbers, addresses, security answers) to take over your accounts or impersonate you.
last_reviewed: 2026-12-18
---

Breach data does not expire. A password, phone number or date of birth taken
in a breach ten years ago is still being tried against accounts today, and it
is what makes a phishing call sound convincing. You cannot undo a breach, but
you can find out what is already out there and change the parts that still
work.

Use this recipe after an account takeover, after a company tells you it was
breached, or once now as a baseline.

## Steps

1. **Search each email address on Have I Been Pwned.** Enter it at
   [haveibeenpwned.com](https://haveibeenpwned.com/). Include old addresses
   and work addresses, since old accounts tend to have old, reused passwords.
   The result lists each breach and what it exposed: passwords, phone
   numbers, addresses, security questions.[^hibp]
2. **Verify your address there to see the full list.** Breaches of sensitive
   sites, and stealer logs (passwords stolen by malware on someone's
   device), are only shown after you prove you own the address. Verifying
   also turns on alerts for future breaches.[^hibp]
3. **Run your password manager's breach report.** Most managers check stored
   passwords against breach data without sending the passwords themselves:
   look for a report called security, watchtower, password health or data
   breach. If you don't use one, Have I Been Pwned's
   [Pwned Passwords](https://haveibeenpwned.com/Passwords) check works the
   same way, sending only the first five characters of a hash of the
   password.[^kanon] Google Password Manager has
   [Password Checkup](https://passwords.google.com/checkup) built in.
4. **Change every password that appears, everywhere it was used.** Start
   with email, then banking and payment, then everything else. Turn on
   [multi-factor authentication](/accounts/multi-factor-authentication/)
   as you go.
5. **Treat other exposed details as public.** If a breach included your
   phone number, expect scam calls and texts that use it, and make sure your
   [account recovery](/accounts/account-recovery/) does not rely on it alone.
   If it included security answers, replace them with random ones stored in
   your password manager.
6. **Use the company's own lookup when there is one.** After a large breach
   the company often publishes a checker or sends a notice that says exactly
   what was taken about you. That is more precise than a general search.
   Find it on the company's own site, never through a link in an email or
   text about the breach, since breach notices are a favourite phishing
   template.
7. **If identity documents or financial details were exposed, check your
   credit.** In the United States you can freeze your credit for free at
   each of the three bureaus (Equifax, Experian and TransUnion) and get free
   reports at [AnnualCreditReport.com](https://www.annualcreditreport.com/).[^ftc]
   In Canada, Equifax and TransUnion provide free credit reports, and in the
   United Kingdom you are entitled to a free statutory report from each
   agency. A freeze, where your country offers one, does more than any paid
   monitoring product.
8. **Search for what's public about you.** Search your name with your city,
   phone number and address. Google's
   [Results about you](https://myactivity.google.com/results-about-you)
   finds and requests removal of search results with your phone number,
   address or email.[^google] People-search sites are a separate problem
   covered in [Data Minimization](/data/data-minimization/).

## Done when

- Every email address you have used is checked on Have I Been Pwned, and
  the ones you still use are verified for alerts.
- Your password manager's breach report shows no exposed or reused
  passwords on email, banking or payment accounts.
- No account still uses a password, security answer or recovery phone that
  appeared in a breach without another factor protecting it.
- If identity or financial data was exposed, your credit is frozen or you
  have checked your reports.

## What these checks can and can't tell you

A clean result means your address is not in the breaches these services
have loaded. It does not mean you were never breached. Many breaches are
never disclosed, some are traded privately for years before they surface,
and lookups only cover the identifiers you search for. Treat a clean result
as "nothing known yet", and keep the alerts on.

Searching is itself a small disclosure. Have I Been Pwned says it does not
store the addresses you search, though its web server logs are kept for up
to 31 days, and signing up for alerts stores the address you
verify.[^hibpprivacy] Mozilla Monitor uses the
same breach data with a Mozilla account, if you'd rather get alerts
there.[^monitor] Google's dark web report, which some people relied on, shut
down in February 2026.[^google]

Paid "dark web monitoring" mostly repackages the same breach data. It is no
substitute for unique passwords and multi-factor authentication, and the
companies selling it are data holders too.

[^hibp]: Troy Hunt, [Have I Been Pwned 2.0 is Now Live](https://www.troyhunt.com/have-i-been-pwned-2-0-is-now-live/) (2025).
[^kanon]: Have I Been Pwned, [Pwned Passwords](https://haveibeenpwned.com/Passwords). The k-anonymity model sends a 5-character hash prefix and compares the results locally.
[^ftc]: US Federal Trade Commission, [Credit Freezes and Fraud Alerts](https://consumer.ftc.gov/articles/credit-freezes-and-fraud-alerts).
[^google]: Google, [Learn about updates to dark web report](https://support.google.com/websearch/answer/16767242).
[^hibpprivacy]: Have I Been Pwned, [Privacy Policy](https://haveibeenpwned.com/Privacy).
[^monitor]: Mozilla, [Mozilla Monitor FAQ](https://support.mozilla.org/kb/mozilla-monitor-faq).
