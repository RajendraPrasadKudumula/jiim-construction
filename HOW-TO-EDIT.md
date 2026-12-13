# How to Edit Website Content & Images (No Coding Required)

You **never** need to touch HTML or CSS files to update text, phone numbers, images, or projects.  
Everything you need to change is in two simple places: **`content/`** and **`assets/images/`**.

---

## 1. How to Change Images (No Code Changes Needed!)

Simply replace an image file with your new image **using the exact same filename**:

| What you want to change | Replace this file |
| --- | --- |
| Company Logo | `assets/images/logo/jim-logo.png` |
| Homepage Video | `assets/videos/hero.mp4` |
| Brand Identity Logos & Icons | `assets/images/brand/` (`signature-wing.png`, `rising-architecture.png`, etc.) |
| Hospitality / Hotels photo | `assets/images/projects/hospitality.jpg` |
| Luxury Villas photo | `assets/images/projects/luxury-villas.jpg` |
| Residential Plots photo | `assets/images/projects/residential-plots.jpg` |
| Residential Houses photo | `assets/images/projects/residential-houses.jpg` |
| Sindu Villas photo | `assets/images/projects/sindu-villas.jpg` |
| About Us photo | `assets/images/pages/about-architecture.jpg` |
| Bottom Banner background | `assets/images/pages/cta-background.jpg` |

> **Tip:** After replacing a file, open `index.html` in your browser and press `Ctrl + F5` (refresh) to see the new image.

---

## 2. How to Change Text, Phone Numbers, Email & Address

Open any **`.data.js`** file inside the **`content/`** folder using Notepad or any text editor (all website code lives separately in `scripts/` so you never need to touch code):

| What you want to update | Open this file |
| --- | --- |
| Brand name, tagline, logo, menu links, footer | `content/site-settings.data.js` |
| Home page headings, brand story, spotlight, commitments | `content/home.data.js` |
| About Us page story, vision, mission, philosophy | `content/about.data.js` |
| Projects list & adding new project cards | `content/projects.data.js` |
| Hotels, Villas, Plots, Houses page text | `content/categories.data.js` |
| Sindu Villas details, highlights & floor plan notes | `content/sindu-villas.data.js` |
| Phone number, email, office address, Google Map | `content/contact.data.js` |

### Simple Rules When Editing `content/*.data.js` Files
1. Only change the words **inside the quotes** `"like this"`.
2. Keep the commas `,` and brackets `{ }` `[ ]` where they are.
3. Save the file (`Ctrl + S`) and refresh the page in your browser (`Ctrl + F5`).

---

## 3. How to Add a New Project Card

1. Put your new project photo in `assets/images/projects/` (for example: `my-project.jpg`).
2. Open `content/projects.data.js`.
3. Copy one block inside `items: [ ... ]` and paste it below:
   ```js
   {
     category: "villas", // choose: "hotels", "villas", "plots", or "houses"
     eyebrow: "JIM DEVELOPERS",
     title: "My New Project",
     description: "Short description of the new project.",
     image: "assets/images/projects/my-project.jpg",
     imageAlt: "My New Project",
     url: "pages/contact.html#enquiry",
     linkText: "Explore"
   },
   ```
4. Save the file and refresh `pages/projects.html`!
