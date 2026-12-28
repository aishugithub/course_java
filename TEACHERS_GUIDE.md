# Foothold for Teachers — run this Java course for your own students

Foothold Java is a free, self-paced course in object-oriented programming with Java.
Students type real Java in the browser, compile and run it there, and every program is
checked instantly. This guide shows you how to run **your own copy**: your web address,
your students, your Google Sheet. Nobody else can see your students' data.

**What you need:** a GitHub account, a Google account, and about 30 minutes.
No programming is needed: you only follow the steps below.

**What it costs:** nothing. GitHub Pages hosts the site; a Google Sheet stores sign-ins
and progress.

**New modules reach you on their own.** Your copy is a *fork* of the original. Every night
it rebuilds your site from the original's latest lessons, with your own settings. You never
edit a file, so there is nothing to merge and nothing to break.

---

## How it fits together

| Part | Where it lives | What it does |
|---|---|---|
| The course site | Your fork on GitHub → GitHub Pages | Lessons, editor, Java (runs in the student's browser) |
| The record book | Your Google Sheet + its Apps Script | Sign-ins, progress, feedback, usage events |
| Your settings | Your fork's **repository variables** | Your Sheet's address, the name on the certificate |

---

## Part 1 — Get your copy (5 minutes)

In the links below, put your GitHub username in place of `USERNAME` and your
repository's name in place of `REPO`.

1. Open **https://github.com/aishugithub/course_java/fork**. Owner: you. Keep the name, or
   choose another (for example `java-course`); the site's address follows the name. Press
   **Create fork**.
2. Open **https://github.com/USERNAME/REPO/actions** and press **I understand my
   workflows, go ahead and enable them**. (GitHub switches workflows off in a new fork
   until you say so. This one builds your site and brings in new modules every night.)
3. Open **https://github.com/USERNAME/REPO/settings/actions**, scroll to **Workflow
   permissions**, choose **Read and write permissions** → **Save**.

## Part 2 — Set up the record book (10 minutes)

Sign in to Google with the account that should hold your class records.

1. Open this link and press **Make a copy**:
   **https://docs.google.com/spreadsheets/d/1ckCXkmwDD59Jb4lQnN371QSMFYs3bQZJLHv23CotmYY/copy**
   You get your own Sheet with both scripts already attached (`Code.gs` and
   `ClassDashboard.gs`); there is nothing to paste. Rename it, for example
   `Java course records`.
2. In your copy: **Extensions → Apps Script**. In the toolbar, pick the function
   **`setupSheets`** and press **Run**. Google asks for permission: choose your account,
   then **Advanced → Go to Foothold Java backend (unsafe) → Allow**. ("Unsafe" only
   means Google has not reviewed this script; it is the script in your own Sheet.)
   Google lists what the script may do: use this Sheet, run once a week, and connect to
   an external service (that is the weekly usage signal, see *Credit and the usage
   signal* below). This creates the `Students` and `Progress` tabs. Run it once. It
   refuses to run on a Sheet that already has students, so it can never wipe a class.
3. **Deploy → New deployment →** the gear icon **→ Web app.** Set *Execute as* **Me** and
   *Who has access* **Anyone**. Deploy, then copy the **Web app URL** (it ends in `/exec`).

> Whenever `Code.gs` changes later, use **Deploy → Manage deployments → Edit → New
> version**. That keeps the same URL.

## Part 3 — Your settings, then switch the site on (10 minutes)

1. Open **https://github.com/USERNAME/REPO/settings/variables/actions** → **New repository
   variable**, and add these three, one at a time:

   | Name | Value |
   |---|---|
   | `FOOTHOLD_GAS_URL` | the Web app URL from Part 2 |
   | `FOOTHOLD_SIGNER` | your name, as it should appear on the certificate |
   | `FOOTHOLD_SIGNER_ROLE` | e.g. `Course teacher · Your College` |

2. Open **https://github.com/USERNAME/REPO/actions/workflows/deploy.yml** → **Run
   workflow** → **Run workflow**. Wait for the green tick (about 2 minutes).
3. Open **https://github.com/USERNAME/REPO/settings/pages** → **Deploy from a branch** →
   Branch **`gh-pages`**, folder **/ (root)** → **Save**.
4. Your course is live at `https://USERNAME.github.io/REPO/` after a minute or two.

Open it, choose **Sign In / Register**, create an account, and finish one exercise.
A row should appear in the `Progress` tab of your Sheet.

To change a setting later, edit the variable and run the workflow again (step 2).

**Prefer to be guided?** Open a new chat with Claude (a free or paid account), attach
`SETUP_WITH_CLAUDE.md` from your repository, and say *start*. Claude shows you this
checklist with your own direct links. Follow it yourself, or let Claude take you through
it one step at a time; either way it helps if anything looks different on your screen.

---

## Your students

- **They register themselves** with an email and a password of their choice, or
- **you add them**: one row each in the `Students` tab — `RollNo | Password | Name |
  Batch | Email`. They sign in with the roll number. The password you type is replaced
  by a scrambled form the first time they sign in, so nobody can read it afterwards.
- **Forgotten password:** type a new one into that student's `Password` cell.
- **Progress** is in the `Progress` tab (one row per finished unit or exercise).
  **Events** has one row per lesson opened, finished or skipped.

## Your class dashboard

Reload the Sheet and a new menu appears: **Foothold → Open class dashboard**. It reads
your Sheet and shows:

> **Open it from the Sheet's menu, not from the Apps Script editor.** If you press
> *Run* in the editor, the dashboard still opens, but in the Sheet's browser tab, not in
> the editor, so it looks as if nothing happened. The editor's log then tells you to
> switch to the Sheet's tab.

- **Students** — course progress, units covered, programs written, Crucibles cleared,
  active time and last active date for each student. Click a student to see every unit
  and exactly which programs are still to be written.
- **Units** — how much of the class has covered each unit, how many tries a program
  took on average, the most common Java error, and how often sections were skipped.
- **Needs attention** — students who have gone quiet for a week, students who have not
  started, students who keep leaving out the final "Make It" program, and the programs
  the class finds hard.
- **Export table to a tab** — writes the student table to a tab named `Class export`.

A unit counts as *covered* at 80% of its programs. *Active time* counts only minutes
when the student was typing, clicking or scrolling. Progress is checked in the student's
browser, so read it as evidence of practice; the Crucibles are the stronger evidence of
skill. Only people you share the Sheet with can open the dashboard.

**Looking after their data.** The Sheet holds names, emails and learning records. Keep
it private (do not share it by link), and never upload an export of it to GitHub.

## The lab (optional)

The course includes lab experiments (module **LAB**, for the OOP with Java Laboratory).
Each one has four tabs: Aim, Algorithm, Test the algorithm and Code it. Students
put the jumbled steps in order, then type the program into a half-filled editor where
pasting is switched off.

**The lab is off until you switch it on**, experiment by experiment, in
**Foothold → Admin console**.

**Using the lab.**

1. In Apps Script, add a script file named `LabDashboard` and paste
   [`LabDashboard.gs`](LabDashboard.gs) into it.
2. Save, then deploy a new version (Deploy → Manage deployments → edit → New version).
3. Reload the Sheet.

The lab's records then go to their own tab, `LabEvents` (never `Events`). The menu
**Foothold → Lab dashboard** shows, per student and experiment, the time on each tab,
ordering tries, code checks, blocked pastes and the completion date. It also shows who
is done and who has not started, filtered by your class roster tabs.

**Model programs for teachers.** A teacher account (Students tab, `Role` = `Teacher`)
gets a fifth tab on every experiment, **Model program**: the full program in large type,
with a Copy button and a Projector view, to project in class or to help a student who is
stuck. Students never see it. The programs are not in the website; your Apps Script sends
them to teacher accounts only. To switch it on, add two script files, `LabModelPrograms`
and `LabSolutions`, paste [`LabModelPrograms.gs`](LabModelPrograms.gs) and
`LabSolutions.gs` into them, and deploy a new version. `LabSolutions.gs` holds the
answers, so it is not on GitHub: ask the course author for it. When the lab programs
change, ask for the new one and paste it over the old one.

**Not using the lab?** Do nothing: leave it switched off and do not add
`LabDashboard.gs`. Students never see it, nothing is logged, and the Lab dashboard menu
item does not appear. (`Code.gs` has one line, `case 'logLabEvents'`, that is simply
never called.)

---

## Keeping up with new modules

You do not need to do anything. Every night (02:00 India time) your copy's workflow
builds your site from the original course's newest lessons, using your variables. The
**Actions** tab shows each night's run. To get a new module the moment it is published,
run the workflow by hand (Part 3, step 2).

Your fork's own files are not used for the build, so please do not edit lessons in it:
a change there would not appear on your site. Found a mistake, or want a lesson added?
Write to us (below) — every teacher then gets the fix.

GitHub may show *"This branch is N commits behind"* on your fork. That is only the files
in your fork; your **site** is already up to date. Press **Sync fork → Update branch** if
you want the files to match too.

---

## Credit and the usage signal

You are welcome to use, adapt and teach from Foothold under its licence (`LICENSE.md`).
In return:

- **Keep the credit line** **"Foothold Java course by Aishwarya S."**, linked to the
  original course. Your landing page already shows it at the bottom.
- **Keep the usage signal on.** It lets the author know how many classes use the course.
  Each time your site is published (once a night), it sends your site's address,
  repository name and course title. Once a week, your Sheet sends three counts: students registered,
  students active that week and units completed that week, with a random id for your
  copy. **No student data is ever sent**: no names, emails, roll numbers, passwords,
  code or answers. You can read the code: `.github/adoption-signal.mjs` and
  `sendWeeklySignal()` in `Code.gs`.

**A line for other teachers.** Your site shows one line at the top of the landing page
and the dashboard, and a short card on the landing page, telling other teachers that
they can run Foothold for their own class too. It links to the original course. A
student can close the line on the dashboard.

Stuck, or want to tell us how it went? Write to **foothold.aishwarya@gmail.com**.

---

## If something goes wrong

| What you see | Likely cause | Fix |
|---|---|---|
| Blank page or 404 after publishing | GitHub Pages is not switched on yet | Part 3, step 3 |
| Red cross in the Actions tab | Workflow permissions still read-only | Part 1, step 3 |
| No runs in the Actions tab | Workflows not enabled in the fork | Part 1, step 2 |
| "Network error" on sign-in | Wrong or old Web app URL, or access is not "Anyone" | Part 2 step 3, Part 3 step 1 |
| "This page is out of date" | The browser has an old copy of the site | Refresh with Ctrl+F5 |
| Sign-in works but nothing is saved | `Code.gs` was changed but not redeployed as a new version | See the note under Part 2 |
| "Starting Java" never finishes | The school network blocks `cjrtnc.leaningtech.com` | Ask IT to allow it |
