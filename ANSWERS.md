# Answers

## 1. How to run

Install Node.js version 20 or higher.

Then run:

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal. Usually:

http://localhost:5173

I have not deployed this version yet.

---

## 2. Stack & design choices

I used React with Vite because this application contains several interactive features such as adding habits, toggling checkmarks, renaming habits, navigating between weeks, and saving data with localStorage. React made state management and UI updates easier to organize, while Vite provided a fast and lightweight setup.

I chose Monday as the start of the week because it matches a typical work and study schedule. It makes weekly progress tracking feel more structured and natural for a habit-tracking application.

### Visual decision 1

I used a weekly grid instead of a vertical list because users should be able to scan habits and days quickly at a glance. The layout behaves similarly to a lightweight calendar, making it easier to compare consistency across the week.

### Visual decision 2

I highlighted the entire column for today's date instead of only highlighting the header. This makes the current day immediately visible across every habit row. Checked cells use strong filled colors while unchecked cells remain visually quiet, helping completed progress stand out clearly.

---

## 3. Responsive & accessibility

On a 360px-wide phone, the input form stacks vertically and the habit grid becomes horizontally scrollable. This keeps checkmark buttons large enough to tap comfortably without shrinking the entire layout too aggressively.

On a 1440px laptop, the layout stays centered with more whitespace and the entire weekly grid remains visible at once, making the application feel more like a dashboard.

### Accessibility handled

The application uses real button elements for actions and checkmarks, allowing keyboard users to tab through the interface properly. Focus states remain visible, and the contrast between text and backgrounds was designed to stay readable.

### Accessibility skipped

I did not implement live screen-reader announcements for streak updates. With more time, I would add `aria-live` regions so screen readers could announce streak changes dynamically.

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