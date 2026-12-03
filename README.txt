# Pavithra P R — BCA Student Portfolio

A responsive personal portfolio made with **HTML5, CSS3, and vanilla JavaScript**. No frontend frameworks or JavaScript libraries are used.

## Folder structure

```text
pavithra_bca_portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    ├── images/
    ├── certificates/
    └── icons/
```

## Run the website

1. Extract the project ZIP.
2. Open the `pavithra_bca_portfolio` folder.
3. Double-click `index.html` to open it in a browser.
4. For editing, open the folder in Visual Studio Code.

The Google Fonts link requires an internet connection. The site itself uses no external JavaScript libraries.

## Customize your portfolio

### 1. Profile and personal information
- Open `index.html`.
- Search for `PAVITHRA`, `Jain University`, and the sample contact details.
- Update the email, GitHub, LinkedIn, location, degree details, and expected graduation year.
- Add your photo to `assets/images/profile.jpg`. To display it, replace the `.photo-placeholder` block in the hero section with:
  `<img src="assets/images/profile.jpg" alt="Pavithra P R" class="profile-photo">`
- Add this CSS rule if you use the photo:
  `.profile-photo { width: 100%; height: 370px; object-fit: cover; border-radius: 21px; }`

### 2. Resume
- Add your PDF resume as `assets/Pavithra-Resume.pdf`.
- Keep the download button as it is, or change its `href` to match your file name.

### 3. Skills
- In the Skills section of `index.html`, edit the `<span>` tags.
- Remove any language or tool you have not learned.
- Use honest labels such as `Learning`, `Beginner`, or `Practised`.

### 4. Achievements
- Replace every text in square brackets with a real achievement and date.
- Add a link to a genuine certificate, event page, or proof where available.
- Delete a placeholder card if you do not have an achievement in that category yet.
- Do not describe a sample idea as an award or completed achievement.

### 5. Projects
- Update the project title, description, technology tags, GitHub link, and live demo link.
- Replace `href="#"` with your real URLs only after publishing your project.
- The cards currently describe beginner project ideas; edit them to match projects you have actually built.

### 6. Certificates
- Put certificate images in `assets/certificates/`, for example `python-basics.jpg`.
- Change the relevant certificate button to:
  `<button class="view-certificate" data-image="assets/certificates/python-basics.jpg" data-title="Python Basics">View certificate ↗</button>`
- Update the issuing organization and completion date in the certificate card.

### 7. Contact form
- The form checks that all fields are completed and that the email format looks valid.
- It does **not** send, save, or store messages. To receive messages, you need a backend or a trusted form service and must configure it yourself.

## Main files
- `index.html` — page content and section structure.
- `css/style.css` — colors, layout, responsive styles, and animations.
- `js/script.js` — menu, theme toggle, typing animation, scroll effects, certificate preview, and form validation.
