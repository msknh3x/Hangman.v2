
# 🎮 Hangman Game `v2.0`

## 🛠️ Built With
![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white) 
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white) 
![JavaScript](https://img.shields.io/badge/javascript-%23F7DF1E.svg?style=for-the-badge&logo=javascript&logoColor=black) 
![Vercel](https://img.shields.io/badge/vercel-%23000000.svg?style=for-the-badge&logo=vercel&logoColor=white)

---

## 🌟 What’s New in Version 2.0?

* **Smart Word Bank:** Custom-curated lists for **Easy**, **Medium**, and **Hard** levels.
* **Phrase Support:** Guess multi-word terms like *"Solar System"* with full space-handling logic.
* **Win Streaks:** Tracks your consecutive victories. Don't lose, or your streak resets to zero!
* **Dual Game Modes:**
    *  **VS Computer:** The AI picks a random challenge for you.
    *  **2-Player:** Type a secret word and challenge a friend on the same device!
* **Dynamic Difficulty:** Level selection automatically updates your total lives (**7, 5, or 4**).
* **Ultra-Responsive:** Optimized for both desktop monitors and mobile touchscreens.

---

## 🏗️ 1. The Skeleton (HTML5)
*Structure is the foundation of the game.*

*   **The Container:** Everything lives inside a `game-container`. It acts as the "Glass Box" in the center of the screen.
*   **Mode Toggles:** Buttons allow you to swap between AI and Player modes instantly.
*   **Hidden Input:** The 2-Player area uses an `<input type="password">`. This is a clever trick to hide the secret word from the guesser while it's being typed.
*   **Dynamic Placeholders:** We use `<span>` tags with specific IDs (like `lives-count`). JavaScript uses these like "mailboxes" to drop in updated numbers.
*   **Injection Zones:** The `word-display` and `keyboard` divs start empty. JavaScript "injects" the underscores and buttons into them when the game starts.

---

## 🎨 2. The Makeup (CSS3)
*Style gives the game its Cyberpunk soul.*

*   **CSS Variables:** We use `:root` variables. If you want to change the "Neon Cyan" to "Lava Red," you only have to change it in one line!
*   **Glassmorphism:** By using `backdrop-filter: blur(16px)` and semi-transparent colors, we created a "frosted glass" effect that looks premium and modern.
*   **Neon Glow:** Using `text-shadow` and `box-shadow`, we made the title and buttons look like they are glowing tubes of neon light.
*   **Layout (Flex & Grid):**
    *  **Flexbox** keeps the game centered perfectly, no matter the screen size.
    *  **Grid** organizes the A-Z keyboard into clean, clickable rows.
*   **Animations:** The `@keyframes cardEntrance` makes the entire game slide up and fade in smoothly when the page loads.

---

## 🧠 3. The Brain (JavaScript)
*Logic brings the game to life.*

*   **The Picker:** It looks at your chosen difficulty and picks a random string from the correct list.
*   **The Matcher:** Every time you click a letter, the "Brain" scans the secret word. If it finds a match, it updates the display; if not, it takes away a life.
*   **The Win/Loss Logic:**
    *   **Win:** If every letter is found, it triggers a "Victory" message and increases your streak.
    *   **Loss:** If lives hit zero, it reveals the answer and resets the streak.
*   **Space Handling:** It contains a special rule: *“If the character is a space, don’t hide it with an underscore.”* This is why multi-word phrases now work!
*   **State Management:** It keeps track of which letters you've already clicked so you can't guess the same letter twice.

---
