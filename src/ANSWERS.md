# Answers

## 1. How to run

Install Node.js version 20 or higher.

Then run:

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal. Usually it is:

http://localhost:5173

I have not deployed this version yet.

---

## 2. Stack & design choices

I used React with Vite because this application has multiple interactive states such as adding habits, toggling checkmarks, renaming habits, week navigation, and localStorage persistence. React made it easier to manage UI updates cleanly, while Vite provided a simple and fast development setup.

I chose Monday as the start of the week because it matches a typical work and study planning cycle. It also makes weekly progress feel more structured for a habit-tracking application.

Visual decision 1:
I used a weekly grid instead of a vertical list because users should be able to scan all habits and all days quickly at a glance. The layout behaves like a lightweight calendar, which improves readability when multiple habits exist.

Visual decision 2:
I highlighted the entire column for today's date instead of only highlighting the header. This makes the current day instantly visible across every habit row. Checked cells use strong green filled circles while unchecked cells stay visually quiet, helping completed progress stand out clearly.

---

## 3. Responsive & accessibility

On a 360px-wide phone, the input form stacks vertically and the habit grid becomes horizontally scrollable. This keeps the checkmark buttons large enough to tap comfortably instead of shrinking the entire layout too aggressively.

On a 1440px laptop, the content stays centered with more whitespace and the entire weekly grid is visible at once, making it feel more like a dashboard.

Accessibility handled:
The application uses real buttons for actions and checkmarks, which allows keyboard users to tab through the interface correctly. Focus states are visible, and the layout maintains readable contrast between text and backgrounds.

Accessibility skipped:
I did not implement screen-reader live announcements for streak updates. With more time, I would add aria-live regions so screen readers could announce streak changes dynamically.

---

## 4. AI usage

I used ChatGPT to help structure the React application, create the localStorage persistence logic, implement weekly date calculations, streak calculations, README documentation, and answer formatting.

I also used Claude for UI and interaction ideas, especially the suggestion to highlight the entire current-day column, make checked states visually stronger than unchecked states, and design a clearer empty state.

One thing I changed from the original AI-generated design was the color palette. The earlier version used a more generic purple SaaS-style appearance, but I replaced it with a warmer cream-and-forest-green theme. This made the application feel more personal and journal-like while improving the visual hierarchy.

Another change I made was adjusting the streak logic. The initial implementation counted only active consecutive streaks ending today or yesterday. I changed it to display the strongest visible streak within the current week because the assignment specifically focuses on weekly streak tracking.

---

## 5. Honest gap

The application is fully functional, but the rename interaction is still not obvious enough because it relies on double-clicking the habit name. With another day, I would add a visible edit icon and small inline feedback after saving a renamed habit.

I would also improve the mobile experience further by making the weekly grid partially sticky so habit names remain visible while horizontally scrolling through the days.