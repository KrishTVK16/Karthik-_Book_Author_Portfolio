# Book Author Portfolio Website

A modern, elegant portfolio website for book authors built with React, Tailwind CSS, and React Router.

## Features

### 📚 Main Modules

1. **Home** - Hero section, featured book showcase, author bio, testimonials, newsletter signup, and social links
2. **About the Author** - Full biography, writing journey, awards, media mentions, and personal note
3. **Books** - Book listing with grid/list view, genre filtering, and book details
4. **Single Book Page** - Full synopsis, author notes, reader reviews, and related books
5. **Blog/Journal** - Writing updates, behind-the-scenes stories, writing tips, and announcements
6. **Media/Press Kit** - Author bios, high-res photos, book covers, press releases, and interview highlights
7. **Events & Appearances** - Book signings, author talks, workshops, and webinars with registration
8. **Testimonials/Reviews** - Reader reviews, critic quotes, and Goodreads ratings
9. **Contact** - Contact form with inquiry types and contact information
10. **Newsletter** - Email subscription with free chapter downloads and community updates
11. **Shop** - Signed copies, e-books, audiobooks, merchandise, and writing courses
12. **Legal Pages** - Privacy Policy and Terms & Conditions

## Design

- **Colors**: Cream (#F5F1E8), Beige (#E8E0D5), Dark Green (#2D5016), Charcoal (#1A1A1A)
- **Fonts**: 
  - Playfair Display (headings/display)
  - Merriweather (headings)
  - Lora (body text)
- **Style**: Minimal, typography-focused, literary and elegant
- **Animations**: Subtle fade-ins and page transitions

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
├── src/
│   ├── components/
│   │   └── Layout.jsx          # Main layout with navigation and footer
│   ├── pages/
│   │   ├── Home.jsx            # Homepage
│   │   ├── About.jsx           # About the author
│   │   ├── Books.jsx           # Books listing
│   │   ├── BookDetail.jsx      # Single book page
│   │   ├── Blog.jsx            # Blog/journal
│   │   ├── Media.jsx           # Media/press kit
│   │   ├── Events.jsx          # Events & appearances
│   │   ├── Testimonials.jsx    # Reviews & testimonials
│   │   ├── Contact.jsx         # Contact page
│   │   ├── Newsletter.jsx      # Newsletter subscription
│   │   ├── Shop.jsx            # Shop page
│   │   ├── PrivacyPolicy.jsx   # Privacy policy
│   │   └── Terms.jsx           # Terms & conditions
│   ├── App.jsx                 # Main app component with routing
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles and Tailwind imports
├── index.html
├── package.json
├── tailwind.config.js          # Tailwind configuration
├── vite.config.js              # Vite configuration
└── README.md
```

## Customization

### Update Author Information

1. Replace placeholder text in components with your actual information
2. Update author name in `Layout.jsx` and throughout the site
3. Replace placeholder images with your actual photos and book covers
4. Update contact information in `Contact.jsx` and `Media.jsx`

### Update Colors

Edit `tailwind.config.js` to customize the color scheme:

```javascript
colors: {
  cream: '#F5F1E8',
  beige: '#E8E0D5',
  'dark-green': '#2D5016',
  charcoal: '#1A1A1A',
}
```

### Add Your Books

Update the books array in `Books.jsx` and `BookDetail.jsx` with your actual book data.

### Connect Forms

The contact form and newsletter subscription currently log to console. Connect them to your backend/email service:

- Contact form: `src/pages/Contact.jsx`
- Newsletter: `src/pages/Newsletter.jsx`

## Technologies Used

- **React 18** - UI library
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Build tool and dev server

## License

This project is open source and available under the MIT License.

## Support

For questions or support, please contact [your-email@example.com]

