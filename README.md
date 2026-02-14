# 🚑 Emergency Ambulance Website

A mobile-first, static website designed for one critical purpose: **calling an ambulance immediately**.

## 🌟 Features

- **Instant Call**: Clicking "Book Ambulance" immediately triggers the phone dialer with `+91 9176257316`.
- **Mobile-First**: Optimized for phones with large, thumb-friendly buttons.
- **Fast & Light**: Pure HTML/CSS/JS. No backend, no database, instant loading.
- **Visual Feedback**: Pulse animations and clear trust indicators.
- **Offline Ready**: Works even with slow internet connections once loaded.

## 🚀 Deployment Guide

This website is **static**, meaning you can host it anywhere for free.

### Option 1: Netlify (Recommended)
1.  Drag and drop the `ambucall` folder into [Netlify Drop](https://app.netlify.com/drop).
2.  That's it! You'll get a live URL instantly.

### Option 2: Vercel
1.  Install Vercel CLI or go to [Vercel.com](https://vercel.com).
2.  Import your GitHub repository or drag-and-drop the folder.
3.  Click **Deploy**.

### Option 3: GitHub Pages
1.  Push this code to a GitHub repository.
2.  Go to **Settings** > **Pages**.
3.  Select the `main` branch and click **Save**.

## 🛠️ How to Customize

### Change Phone Number
1.  Open `index.html`.
2.  Find the line:
    ```html
    <a href="tel:+919176257316" class="cta-button" ...>
    ```
3.  Replace `+919176257316` with your emergency number.
4.  Also update the text in the "desktop-hint" section below it.

### Change Colors
1.  Open `style.css`.
2.  Update the variables at the top:
    ```css
    :root {
        --primary-red: #E53935; /* Change this hex code */
        ...
    }
    ```

## 📂 Project Structure

```
ambucall/
├── index.html      # Main structure and content
├── style.css       # Visual styles and animations
├── script.js       # Basic interactions
└── README.md       # This guide
```

## 🧪 Testing

1.  Open the website on a mobile phone.
2.  Tap the **Book Ambulance** button.
3.  Ensure your phone's dialer opens with the correct number pre-filled.
