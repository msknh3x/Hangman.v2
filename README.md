# 🚀 Cyberpunk Hangman Pro

An upgraded, beginner-friendly Hangman game built with a neon-glassmorphism aesthetic.

## ✨ New Features

1.  **Smart Word Bank**: Words are now objects containing categories and hints.
2.  **Hint System**: Players can use one hint per game. It automatically picks a correct missing letter and reveals it.
3.  **2-Player Mode**: Switch modes to let a friend type a secret word. The input is masked (password type) so you can't see it!
4.  **Win Streaks**: Track how many games you win in a row. Be careful—losing resets the streak to zero!
5.  **Multi-word Support**: The logic now handles spaces, allowing for phrases like "Artificial Intelligence."

## 🛠 Technical Changes Explained

-   **`innerHTML` vs `textContent`**: We used `innerHTML` for the word display to allow `&nbsp;` (spaces) to render correctly between hidden letters.
-   **Object Mapping**: Instead of just `["apple", "banana"]`, we used `{ word: "apple", hint: "..." }`. This allows the UI to show extra context to the player.
-   **Conditional Rendering**: The 2-Player mode uses `display: none` and `display: flex` to swap the UI between the "Computer thinking" state and the "Player typing" state.
-   **Array `.every()`**: Used to check win conditions. It efficiently checks if *every* letter in the secret word exists inside the `guessedLetters` array.

## 🎨 Design Notes
-   **Neon Variables**: Colors are controlled via CSS `:root` variables for easy theme changes.
-   **Glassmorphism**: Accomplished using `backdrop-filter: blur()` and semi-transparent background colors.

## 🕹 How to Play
1. Select a **Difficulty** to change the number of lives.
2. Click **Get Hint** if you're stuck (costs nothing, but only available once!).
3. Try **2-Player Mode** with a friend nearby!
