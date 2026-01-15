# 💖 Love Letter AI

A beautiful, AI-powered application that generates personalized, romantic love letters using the Groq API (Llama 3).

## ✨ Features

- **AI Generation**: Uses the `llama-3.3-70b-versatile` model to write heartfelt, creative letters.
- **Customizable**: Input the recipient's name, a special memory, and a specific feeling to tailor the letter.
- **Typewriter Effect**: Watch your letter appear character by character for a nostalgic feel.
- **Private Mode**: Toggle to ensure your inputs feel secure (though we don't store anything anyway!).
- **Download & Copy**: Easily copy the text or download it as a `.txt` file.
- **Responsive Design**: Looks great on desktop and mobile.

## 🛠️ Tech Stack

- **Framework**: React (Vite)
- **Language**: TypeScript
- **Styling**: CSS (Custom styling with a romantic theme)
- **AI Model**: Llama 3 via Groq API
- **Build Tool**: SWC + Vite

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- A Groq API Key (Get one at [console.groq.com](https://console.groq.com))

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/alokgoldy/love-letter-ai.git
    cd love-letter-ai
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Set up Environment Variables**
    Create a `.env` file in the root directory:
    ```bash
    touch .env
    ```
    Add your API key:
    ```env
    VITE_GROQ_API_KEY=your_groq_api_key_here
    ```

4.  **Run the development server**
    ```bash
    npm run dev
    ```

5.  **Open the app**
    Visit `http://localhost:5173` in your browser.

## 🔒 Privacy

This application runs entirely on the client-side after the initial load. Your personal inputs are sent *only* to the Groq API for generation and are not stored on any other server or database.

## 📄 License

MIT
