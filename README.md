# 🎬 NAZEEL MUHAMMED — Cinematic Video Editor Portfolio

> **"Every Frame Tells a Story."**  
> A premium, dark cinematic portfolio website designed for **Nazeel Muhammed**, a professional video editor specializing in long-form narratives, short-form impact, documentary-style editing, and retro-inspired visuals.

---

## 📽️ Design & Creative Direction

- **Theme**: Dark Cinematic
- **Primary Background**: Deep Black (`#080808`)
- **Secondary Background**: Charcoal (`#121212`)
- **Typography**: Display font *Syne* + Editorial body font *Plus Jakarta Sans* + Technical timecode *JetBrains Mono*
- **Accent**: Subtle Warm Yellow (`#e5b85c`)
- **Atmosphere**: Independent filmmaker, high-end creative studio, A24 aesthetic — zero generic templates, zero cheesy rainbow gradients, zero cluttered freelancer cards.

---

## 🏛️ Website Structure

1. **Hero Section (Full-Screen Opening)**
   - Bold oversized typography: **NAZEEL MUHAMMED**
   - Subhead: **Video Editor & Visual Storyteller**
   - Quote: *"Every Frame Tells a Story."*
   - Subtle looping cinematic video background with film scrim and technical timecode (`00:01:24:18`).
   - Two prominent CTA buttons: `Explore My Work` and `Let's Work Together`.

2. **About Me**
   - Editorial magazine-style portrait layout with film still frame markings.
   - Exact bio:
     > I am a professional video editor with 1.5 years of experience, specializing in short-form and long-form content. My creative approach focuses on storytelling, documentary-style editing, and distinctive retro-inspired visuals.  
     > I believe great editing is more than just transitions and effects; it's about creating an experience, building emotion, and keeping viewers engaged. With expertise in Adobe Premiere Pro and After Effects, I combine creative visuals, sound design, pacing, and storytelling to bring ideas to life.
   - Three core pillars: *Storytelling & Documentary Style*, *Distinctive Retro-Inspired Aesthetics*, and *Sound Design & Pacing Precision*.

3. **Featured Work — Long-Form Videos & Showreel**
   - **Featured Long-Form Showreel**: Full-width master showreel showcase (2.39:1 Anamorphic, 4K DCI) highlighting documentary pacing, multi-track audio, and color science.
   - **Two Long-Form Projects Side-by-Side**:
     - Project 1: *Chronicles of Silence — Documentary Short* (14:28)
     - Project 2: *Echoes of Time — Cinematic Visual Essay* (18:42)
     - Balanced 2-column layout with compact widescreen frames and direct video triggers.

4. **Short-Form Videos & Showreel**
   - **Featured Short-Form Showreel**: Dedicated showcase card featuring a 9:16 vertical hook showreel montage with retention breakdown highlights.
   - **Three Sample Short-Form Videos**:
     - Sample 1: *Analog Reverie* (Retro-Style Visual Short)
     - Sample 2: *The Craftsman* (Documentary Micro Story)
     - Sample 3: *Pulse & Motion* (Kinetic Story Reel)
     - Responsive 3-column vertical 9:16 grid with interactive playback.

5. **Skills & Software**
   - **Creative Skills**: Video Editing, Motion Graphics, Color Grading, Sound Design, Storytelling, Documentary Editing, AI-Powered Creative Workflows.
   - **Software Suite**: Adobe Premiere Pro, Adobe After Effects, Adobe Photoshop, Adobe Illustrator.

6. **Education**
   - **SAFI Institute of Advanced Study**
   - Location: Malappuram, Kerala, India
   - Course: Multimedia
   - Current Year: First Year
   - Expected Graduation: 2029

7. **Contact Section**
   - Heading: **Let's Create Something Together.**
   - Clean, centered direct connection channels:
     - **WhatsApp**: [6282665679](https://wa.me/916282665679) (opens WhatsApp chat)
     - **Email**: [bynazeel@gmail.com](mailto:bynazeel@gmail.com) (launches default email client)
     - **Instagram**: [@by.nazeel](https://instagram.com/by.nazeel) (opens Instagram profile)
   - Real-time availability notice for independent films and global collaborations.

8. **Footer**
   - **NAZEEL MUHAMMED**
   - *"Every Frame Tells a Story."*
   - Direct Instagram, email, phone links, and copyright notice.

9. **Cinematic Animation & Details**
    - Smooth scrolling & section spy.
    - Custom desktop cursor (precision dot with lagging golden ring that switches to `PLAY` or `VIEW` on hover).
    - Minimal curtain preloader with brand mark.
    - Subtle 24 FPS running timecode.
    - Scroll-triggered reveal animations.

---

## ⚡ How to Run Locally

1. Open your workspace directory:
   ```
   c:\Users\NAZEEL\Music\by.nazeel-porfolio
   ```
2. Double-click **`index.html`** to open it immediately in any browser (Chrome, Edge, Safari, Firefox).
3. No Node.js, npm, or local server required.

---

## 🎥 How to Replace the Videos With Your Own Work

In `index.html`, every project card has a button with the class `video-trigger`:

### To use YouTube or Vimeo videos:
```html
<button class="video-trigger" 
        data-video-title="Your Project Title" 
        data-video-src="https://www.youtube-nocookie.com/embed/YOUR_VIDEO_ID?autoplay=1"
        data-video-type="embed">
```

### To use your own MP4 video files:
1. Place your video file inside `assets/videos/` (e.g. `assets/videos/my-documentary.mp4`).
2. Update the button attribute in `index.html`:
```html
<button class="video-trigger" 
        data-video-title="Your Project Title" 
        data-video-src="assets/videos/my-documentary.mp4"
        data-video-type="video">
```

---

© 2026 Nazeel Muhammed. All rights reserved.
