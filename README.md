# gonzaga-website

# DES.ART | Digital Creative Portfolio and Commission Website

A personal portfolio and commission website for **DES.ART**, where I can showcase my digital artworks and offer services such as digital illustration, graphic design, and photo editing.

This website is my project for **FT-LAB Activity 2: Website Proposal & Landing Page Development**.

**Status:** Front-end only website (no backend; the forms only forward messages to my email through FormSubmit)  
**Target Completion:** November 30, 2026

---

## About the Project

DES.ART is a personal creative website where visitors can view my artworks, check the services I offer, and see their starting prices. It also includes an availability calendar where clients can check my schedule before sending a commission request.

The website is also designed to make it easier for interested clients to contact me. They can use the booking form to send their commission details or the message form to send inquiries.

Please note that this website has no backend. Submitting the booking form does not save, process, or confirm a commission, and the website does not return any booking result or status. The form only forwards the details to my email, and I reply to the client personally after reviewing the request.

## Website Features

- **Home** – Introduces DES.ART with a short description, a "See rates" button, a "View artworks" button, and a "Book now" tab.
- **Artworks** – Shows 18 works in three groups: 13 digital artworks, 2 graphic designs, and 3 photo edits. Clicking any piece opens my Facebook page, where visitors can see more of my work.
- **Services & Rates** – Lists seven services and three add-ons, with their starting prices in Philippine pesos.
- **Availability** – Displays a December 2026 calendar showing which dates are open, busy, or closed. Clicking an open or busy date fills in the start date in the booking form.
- **Commission Information** – Explains the commission process in six steps and answers frequently asked questions.
- **Book Now** – A form where clients can fill in their commission details. The details are forwarded to my email only; the website does not store the request or return a confirmation.
- **Contact / Message Me** – Shows my contact information and a form for sending messages.
- **About the Artist** – A short introduction about me, my photo, and the software I use.
- **Extras** – A scroll progress bar, a menu that highlights the section you are reading, fade-in effects, and a small notification box at the side of the screen after sending a form.

## Folder Structure

```text
gonzaga-website/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── digital-art-01.jpg ... digital-art-13.jpg
│   ├── graphic-01.jpg, graphic-02.jpg
│   └── photo-01.jpg ... photo-03.jpg
├── designs2/
│   └── images/
│       └── blur.jpg, swirl.webp, card.webp, girl.webp, d1.webp, d2.webp, d3.webp
└── README.md
```

- `index.html` – Contains the main content and structure of the website.
- `css/style.css` – Handles the colors, fonts, spacing, and layout.
- `js/script.js` – Handles the fade-in effects, the clickable calendar, the menu highlight, and sending the forms.
- `images/` – Contains the artworks shown in the Artworks section.
- `designs2/images/` – Contains the background and design pictures used in the Home section and page background.
- `README.md` – Contains the project information and instructions.

## How to Run the Website

1. Download or clone the project from its repository.
2. Open the project folder.
3. In Visual Studio Code, right-click `index.html` and select **Open with Live Server**. You can also upload the folder to a web host such as GitHub Pages.
4. Keep the `css`, `js`, `images`, and `designs2` folders in the same place as `index.html`. Otherwise, some styles, images, or features may not work.
5. The forms need a web server to forward messages. They may not send if you open `index.html` by double-clicking it.

## Tools and Technologies Used

- Visual Studio Code – for writing and editing the code.
- HTML – for the structure and content of the website.
- CSS – for the design and layout.
- JavaScript – for the effects, the clickable calendar, and the forms.
- FormSubmit – a free service that forwards the form messages to my email (it is not a backend and does not store or confirm anything).
- Git and GitHub – for version control and project storage.
- Google Chrome – for testing and checking the website.

## Design and Color Scheme

For the overall appearance, I chose a dark green theme with glowing green accents. The colors come from my green-haired girl artwork, and I wanted the website to look modern while still matching the style of my digital artworks.

| Color        | Hex Code  | Purpose                                         |
| ------------ | --------- | ----------------------------------------------- |
| Night green  | `#06120A` | Page background                                 |
| Deep green   | `#0B3016` | Header, boxes, and the start of the gradients   |
| Forest green | `#25752B` | End of the header and box gradients             |
| Lime         | `#B6F55A` | Headings, hover colors, and the progress bar    |
| Leaf green   | `#7FD24A` | Buttons, step numbers, and prices               |
| Soft cream   | `#F1F5EC` | Main text                                       |
| Sage gray    | `#CFDAC8` | Small and descriptive text                      |
| Moss         | `#2A4030` | Lines and borders                               |
| Amber        | `#D49A45` | Busy dates on the calendar                      |

**Fonts:**

- Poppins – for headings and body text.
- Arial – as the backup font if Poppins does not load.

## CSS Techniques Used

- **CSS Grid** – Used for the Home section, the calendar, and the forms.
- **CSS Columns** – Used to arrange the artwork gallery.
- **CSS Counters** – Used to automatically number the steps in the Commission Information section.
- **HTML `<details>` element** – Used for the FAQ section so visitors can click and expand the answers.
- **Gradients and `backdrop-filter`** – Used for the glass-like boxes and the header.
- **Animations and transitions** – Used for the floating girl picture, the fade-in effects, and the hover effects.
- **Media Queries** – Used to adjust the layout for tablets (900px and below) and phones (700px and below).

## JavaScript Features

- **Fade-in effects** – Sections slide in when you scroll to them.
- **Progress bar and menu highlight** – The bar at the top shows how far you scrolled, and the menu marks the current section.
- **Clickable calendar** – Clicking a date fills in the preferred start date in the booking form.
- **Form sending** – Both forms forward their messages to my email through FormSubmit. The visitor stays on the same page, and a small notification box slides in at the side to say the message was sent to my email. This does not mean the commission is booked or approved, since there is no backend to record it. If sending fails, the box shows a button to send the message with an email app instead.

## Notes and Limitations

- The website has no backend or database. Commission requests are not saved, tracked, or confirmed by the website, and no booking result is returned after submitting. All confirmations are done personally through email or Facebook.
- The first time a form is sent, FormSubmit sends an activation email to my inbox. I need to click the link in that email once. Until then, messages will not arrive.
- If the JavaScript file does not load, the forms still post quietly to FormSubmit in a hidden frame, so the visitor is never taken to another page. The notification box will not show in that case.
- The calendar is a fixed December 2026 sample and does not update by itself, and booking a date does not mark it as taken.
- The prices and commission policies are sample information and can still be updated.

## Developer Information

**Destiny Andrea Gonzaga**  
Bachelor of Science in Information Technology (BSIT)  
Central Mindanao University

- **Phone:** 09195123105
- **Email:** shizuxin1@gmail.com
- **Facebook:** [facebook.com/sh1zu.1](https://www.facebook.com/sh1zu.1)

---

© 2026 DES.ART. All rights reserved.