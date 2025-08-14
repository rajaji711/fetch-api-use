# 📄 Fetch and Display User Data from a Public API

This project demonstrates how to **fetch data from a public API** using JavaScript's `fetch()` method, display it dynamically on a webpage, handle errors gracefully, and style the output with an **eye-soothing design**.

## 📌 Features
- Fetches **user information** from [`https://jsonplaceholder.typicode.com/users`](https://jsonplaceholder.typicode.com/users)
- Displays:
  - User **Name**
  - **Email Address**
  - **Street & City** from Address
- Responsive card-based layout with hover animations
- **Error handling** for network or API issues
- **Reload button** to refetch the data without refreshing the page
- Styled with modern, clean CSS


## 🛠️ Tools & Technologies
- **HTML5**
- **CSS3** (Responsive Grid Layout)
- **JavaScript (ES6)** – `fetch()` API, async/await
- **VS Code** (Editor)
- **Google Chrome** (Browser for testing)

## 📂 Project Structure
📦 Fetch-API-User-Data
┣ 📜 index.html # Main HTML structure
┣ 📜 style.css # Styling for layout and user cards
┣ 📜 script.js # Fetch API logic and DOM manipulation
┗ 📜 README.md # Project documentation

## 🚀 How to Run
1. **Clone this repository** or download the project files.
2. Open the folder in **VS Code**.
3. Open `index.html` in your **browser**.
4. The page will automatically fetch and display the user data.
5. Click the **Reload Data** button to fetch fresh data.

## ⚠️ Error Handling
- If the API request fails or internet is disconnected:
  - A **red error message** will be shown.
  - The **Reload button** can be used once the connection is restored.

## 📚 Learning Outcomes
- Using **Fetch API** with `async/await`
- Parsing and displaying **JSON data** dynamically
- Responsive and modern **CSS styling**
- Implementing **basic error handling** in JavaScript
