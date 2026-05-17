# Image Zoom on Hover 🔎✨

[![Made with Vanilla JS](https://img.shields.io/badge/Made%20with-Vanilla%20JS-f7df1e?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)

A sleek and interactive image zoom effect that follows your mouse cursor with precision! This project implements a smooth, lens-like zoom effect without any external libraries - just pure HTML, CSS, and Vanilla JavaScript.

### ✨ Live Demo

[![Live Demo](https://img.shields.io/badge/Live_Demo-FF5722?style=for-the-badge&logo=google-chrome&logoColor=white)](https://shahzadhpr.github.io/Image-Zoom)

*Click on the badge above to view the live demo 👆*

&nbsp;

## 🎯 Features

- 🔍 **Precision Zoom** - Zoom exactly where your mouse points
- 🎨 **Smooth Animation** - Butter-smooth transition effects
- ⚡ **Performance Optimized** - Lightweight and fast
- 📱 **Responsive Design** - Works on different screen sizes
- 🖱️ **Auto Reset** - Returns to normal when mouse leaves
- 🧩 **Zero Dependencies** - No jQuery, no React, no frameworks!

&nbsp;

## 🚀 How It Works

The zoom effect is achieved by dynamically adjusting the image's `transform-origin` property based on mouse coordinates, combined with a smooth CSS `transform: scale()` effect.

```javascript
// Core concept
const x = (mouseX / imageWidth) * 100;
const y = (mouseY / imageHeight) * 100;
image.style.transformOrigin = `${x}% ${y}%`;
image.style.transform = "scale(2)";
```

&nbsp;

## 🌟 Use Cases
- 🛍️ E-commerce Product Gallery - Show product details

- 🖼️ Photography Portfolios - Display high-res images

- 🎨 Art Galleries - Explore artwork details

- 🏠 Real Estate Listings - View property photos

- 📚 Digital Archives - Examine document details

&nbsp;

## 🔧 Technical Details
- Event Handlers: mousemove, mouseleave

- CSS Properties: transform, transform-origin, transition

- Performance: Uses requestAnimationFrame for smooth rendering

- No external dependencies - Pure Web APIs

&nbsp;

## 📝 License
This project is open source and available under the MIT License.

&nbsp;

## 📬 Contact

<div align="left">
  <a href="https://www.linkedin.com/in/hassanpourshahzad" target="_blank" style="display: inline-block; margin-right: 10px; vertical-align: middle;">
    <img src="https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png" height="35" width="35" alt="LinkedIn"/>
  </a>
  <a href="https://t.me/Shahzad_hpr" target="_blank" style="display: inline-block; margin-right: 10px; vertical-align: middle;">
    <img src="https://upload.wikimedia.org/wikipedia/commons/8/82/Telegram_logo.svg" height="35" width="35" alt="Telegram"/>
  </a>
  <a href="mailto:hprshahzad29@gmail.com" target="_blank" style="display: inline-block; margin-right: 10px; vertical-align: middle;">
    <img src="https://upload.wikimedia.org/wikipedia/commons/4/4e/Gmail_Icon.png" height="35" width="35" alt="Email"/>
  </a>
</div>

&nbsp;

## 🌟 Like this project?
If you find this useful, please consider:

- ⭐ Starring this repository

- 🍴 Forking for your own use

- 🔄 Sharing with others

- 💬 Leaving feedback or suggestions

&nbsp;

<div align="center">
👨‍💻 Developed with ❤️ by Shahzad Hassanpour

"Every great project starts with a single line of code"

Thanks for visiting! 🎉🙌

</div>