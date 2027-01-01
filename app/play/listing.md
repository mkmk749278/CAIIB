# OfficerOS on the Play Store: what goes into each box (30 Dec 2026)

Pictures: Drive `CAIIB/app/OfficerOS_store_pictures/` (`tools/app/play_art.js` makes them from the app's own test pictures). Package: `tools/app/android_build.sh play <number>`.

## Create app
- App name: `OfficerOS: CAIIB BFM Study`
- Default language: English (India). App. Free.

## Store listing
- Short description (80 at most): `CAIIB BFM classes, mock tests and revision cards for busy bank officers`
- Full description:

```
OfficerOS helps bank officers prepare for the CAIIB paper Bank Financial Management (BFM), in the time they really have: an hour in the evening, on a phone.

CLASSES
Short chapters in plain Indian English. Each idea starts with a real branch situation, then the rule, then a worked sum. The app remembers the minute where you stopped.

TESTS
A full paper of 100 questions in two hours, a quick ten, or one module at a time. Say whether you were sure or guessing, and the result shows what to fix first: the answers you were sure of and got wrong. Every question explains the slip behind a wrong answer, and opens the class at the moment that teaches it.

REVISION CARDS
Finish a class and its cards come back over the next days, just before you would forget them.

SUMS THE EXAM WAY
A basic calculator like the one allowed in the exam, with the keys shown step by step.

MADE FOR TIRED EYES
Five calm themes, three text sizes, and no advertising.

You can study without an account. Sign in with Google or your mobile number only if you want your progress to follow you to a new phone.

Rules are taught as at 31 December 2026, for the May/June 2027 exam. New classes are added as they are ready. Save a class on your phone to watch it without internet.

OfficerOS is independent. It is not affiliated with, or approved by, the Indian Institute of Banking and Finance (IIBF) or any bank. A practice score shows where to study, not whether you will pass.
```
- Category: Education. Contact email: the owner's choice, shown to everyone on the store page.

## App content
- Privacy policy: https://officeros-gate.officeros.workers.dev/privacy
- Ads: no.
- Sign-in details: nothing is locked; signing in is optional. Give Google the test number and its code, so that they can try it.
- Target audience: 18 and over. Not made to appeal to children.
- Content rating questionnaire: Reference / education app; every question "No".
- Government app: no. Financial features: none ("My app doesn't provide any financial features"). Health: none. News: no. Advertising ID: not used (check the merged manifest before each upload).

## Data safety
- Collects data: yes. Encrypted on the way: yes. Can be deleted: yes, https://officeros-gate.officeros.workers.dev/delete
- Other user-generated content, under App activity (from package 16, "Report a mistake"): collected, not shared, optional, for app functionality. It carries no name and no account.
- Email address (from package 11, Google sign-in): collected, not shared, optional, for app functionality and account management.
- Phone number: collected, not shared, optional, for app functionality and account management.
- Name: collected, not shared, optional, for app functionality.
- User IDs: collected, not shared, optional, for account management.
- App activity (other user-generated content / other actions: classes watched, answers, cards): collected, not shared, optional, for app functionality.
- Firebase and Cloudflare work for us, so this is not "sharing".

## Closed test
- 12 testers opted in for 14 days running, without a break. List 15 to 20: some always drop out. Then Dashboard, Apply for production.
- After the first upload: Test and release, App integrity, App signing: copy the SHA-256 and SHA-1 of the **app signing key** into Firebase, app `in.officeros.app`. Without them a phone from the store cannot get a code.
- **Google signs a new app with three keys** (Play help, read 30 Dec 2026): the classical and the post-quantum key shown as "In use" serve Android 17 and newer; Android 16 and below get the classical key listed under "Previous app signing keys". Put the SHA-1 and SHA-256 of all three into Firebase. Google sign-in needs them too: without the SHA-1 of the key on that phone, Google refuses, and the app says "GOOGLE" with a number.
- Before testers get the link, sign in once with a **real** number, on a phone with Android 16 or below too. The test number sends no SMS and proves nothing: on 30 Dec 2026 it worked in package 10 while real numbers failed, with India allowed and Blaze on. **Confirmed the same day in package 12:** the phone showed "APP NOT AUTHORIZED" and Google "GOOGLE 16"; Firebase had both "In use" keys and the upload key but not the previous one, and once the owner added its fingerprints sign-in worked, with no new package. That row has no copy button: use "Copy all certificate fingerprints" below it. From package 11 the app shows Firebase's short reason in brackets.

## Selling subjects: what to make in Play Console (only for testing until the owner says "sell")
1. **The public key:** Monetize with Play, Monetization setup, Licensing: the long text. It goes into the gate's setting PLAY_KEY.
2. **Eight one-time products** (after package 15 is on the closed test): `subjects_1`, `subjects_2`, `subjects_3`, `subjects_4`, `again_1`, `again_2`, `again_3`, `again_4`. Names: "1 subject, 6 months" and so on; "1 subject, 6 more months" and so on. Only India, one purchase option "Buy", no multiple quantity.
3. **Settings, License testing:** the Google address the tester uses in the Play Store. Google then shows "Test card" and takes no money.
4. **Prices (owner, 1 Jan 2027: "Prices are fine"), in rupees, tax included as Play shows it:** subjects_1 999, subjects_2 1,799, subjects_3 2,499, subjects_4 2,999; half for six more months: again_1 499, again_2 899, again_3 1,249, again_4 1,499.
