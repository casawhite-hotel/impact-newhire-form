# New Hire Data Form — Impact Hospitality Group

A single-page, bilingual (Arabic RTL default, English toggle) new-hire form for the hotels.
Static site: plain HTML, CSS and JavaScript. No build step, no server, no database, no tracking.

## Files

```
index.html                  the form (the logo is embedded in it, so there is no image folder)
assets/css/styles.css       screen + A4 print styles
assets/js/app.js            language switch, validation, message builder, signature pad
```

The two logo files (white for the dark header, dark for print) are embedded in `index.html` as
base64 so the site is plain text and can be edited or uploaded anywhere without an image step.

Open `index.html` directly in a browser to use it. It also works from any static host.

## Set the destination before going live

Everything is in one place, at the top of `assets/js/app.js`:

```js
var CONFIG = {
  hrEmail: 'hr@impacthospitality.example',  // TODO real HR mailbox
  hrWhatsapp: '200000000000',               // TODO real number: country code + number, digits only
  orgName: 'Impact Hospitality Group',
  formRef: 'HR-NH-01 v1.0'
};
```

While either value is still the placeholder, a yellow admin note shows at the top of the page
and the submit buttons warn that the message will not reach anyone. Nothing is ever sent
automatically: the form only builds the message and opens an email draft or a WhatsApp chat.

## How submission works

1. The employee fills the form and presses **تجهيز النموذج للإرسال**.
2. Required fields are checked; the first problem is highlighted and scrolled to.
3. A plain-text summary of every filled section is shown for review.
4. Three hand-off buttons:
   - **Open an email to HR** — `mailto:` with the summary as the body.
   - **Send via WhatsApp** — `wa.me` chat with the summary pre-filled.
   - **Copy the text** — for pasting into any other channel.

Email clients cut `mailto:` bodies at roughly 2,000 characters. For a fully filled form, copy the
text or print to PDF instead and attach it.

The data stays in the browser tab. Nothing is stored, nothing is uploaded. Closing or reloading
the page clears it, so the employee should finish in one sitting or print a copy.

## Print

`طباعة` (or Ctrl/Cmd+P) prints an A4 copy: the dark header becomes a white header with the dark
logo, controls and buttons disappear, fields print as ruled lines, and sections avoid splitting
awkwardly. A blank printed copy can also be handed out to fill by hand. The HR-only section prints
as a grey block so it is obviously not for the applicant.

## Structure

1. البيانات الشخصية — Personal details (name per national ID, ID number and expiry, birth date and place, nationality, gender, marital status, military status, dependants)
2. بيانات الاتصال والعنوان — Contact details and address
3. شخص للاتصال به في حالات الطوارئ — Emergency contact
4. بيانات الوظيفة — Job details (hotel/branch, department, position, reporting to, start date, employment and contract type, probation, notice, shifts, work permit and residency for non-Egyptians)
5. الراتب وبيانات البنك — Pay and bank details (salary fields marked "set by HR"; bank transfer details by the employee)
6. التأمينات الاجتماعية والتأمين الصحي — Social insurance and medical cover
7. المؤهل الدراسي والشهادات — Education and certifications
8. الخبرة السابقة — Previous experience
9. اللغات ومستوى الإجادة — Languages and level
10. اليونيفورم والخزانة — Uniform and locker sizes
11. المعارف الشخصية — References
12. قائمة المستندات المُسلَّمة — Documents checklist with received / not received boxes
13. إقرار الموظف والتوقيع — Declaration, signature (drawn on screen) and date
14. للاستخدام الداخلي — HR only: confirmed employee code, personnel file number, uniform issued, locker and key, ID card, system and email access, payroll, insurance registration, HR sign-off

Section 14 is excluded from validation and from the submitted message.

The position list is the vocabulary from the HR manpower sheet (Chief Steward, Chef De Partie,
Demi Chef de Partie, Commis I/II/III, Hostess, Bellman, Chief Engineer, Director of Finance,
Front Office Manager, Housekeeping Supervisor, Waiter, Bartender, Security Officer and the rest),
in one flat dropdown, exactly as the sheet names them. No personal data from the sheet is in the
site.

## Policy blanks

No Impact policy figure is invented. Probation length, notice period, salary, allowances and
service charge print as blank lines with a visible hint that HR sets them. Change the hints in
`index.html` if the wording should differ.

## Language

Arabic is the default (`dir="rtl"`). The English toggle switches direction, labels, placeholders
and option text, and remembers the choice in the browser. A direct link can force a language:
`index.html?lang=en`.

## Hosting

Any static host works: upload the folder as-is (GitHub Pages, Netlify Drop, Cloudflare Pages, or
the hotel's own web space). No server-side code, no build command. Keep the folder structure so
`assets/` stays next to `index.html`.
