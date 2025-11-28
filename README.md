# Student Projects Gallery

A beautiful, responsive image gallery for showcasing student projects built with React and Material-UI (MUI).

## Features

✨ **Responsive Design**
- Mobile-first responsive layout
- Optimized for phones, tablets, and desktop screens
- Adaptive grid that adjusts column count based on screen size

🖼️ **Image Gallery**
- Grid layout with beautiful project cards
- Smooth hover animations and transitions
- Lazy loading for images

🔍 **Modal Image Viewer**
- Click on any project card to open a detailed modal
- Large image display
- Full project details and technologies

📱 **Mobile Optimized**
- Touch-friendly interface
- Optimized spacing and typography for mobile
- Responsive modal dialogs

🎨 **Design Features**
- Modern gradient background
- Material Design components
- Smooth animations and transitions
- Technology tags and project metadata

## Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Start the development server:**
```bash
npm start
```

3. **Open your browser and navigate to:**
```
http://localhost:3000
```

## Project Structure

```
src/
├── components/
│   ├── Gallery.js          # Main gallery component
│   ├── ProjectCard.js      # Individual project card component
│   └── ImageModal.js       # Image detail modal component
├── data/
│   └── projectsData.js     # Sample project data
├── App.js                  # Main app component with theme
└── index.js               # App entry point
```

## Customization

### Adding Your Projects

Edit `src/data/projectsData.js` and add your projects to the `projectsData` array:

```javascript
{
  id: 1,
  title: 'Your Project Title',
  student: 'Student Name',
  description: 'Brief project description',
  image: 'URL to project image',
  technologies: ['React', 'Node.js', 'MongoDB'],
  date: 'Month Year',
  details: 'Detailed project description',
}
```

### Customizing Theme

Edit the theme in `src/App.js`:

```javascript
const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});
```

### Adjusting Grid Layout

In `src/components/Gallery.js`, modify the Grid item breakpoints:

```javascript
<Grid item xs={12} sm={6} md={4} lg={3}>
  {/* xs: 1 column on mobile
      sm: 2 columns on tablets
      md: 3 columns on laptops
      lg: 4 columns on large screens */}
</Grid>
```

## Responsive Breakpoints

- **xs** (< 600px): Mobile phones - 1 column
- **sm** (600px - 900px): Tablets - 2 columns
- **md** (900px - 1200px): Laptops - 3 columns
- **lg** (1200px+): Large screens - 4 columns

## Technologies Used

- **React** - UI library
- **Material-UI (MUI)** - Component library
- **Emotion** - CSS-in-JS styling
- **React Scripts** - Build tools

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Runs the test suite

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - Feel free to use this project for your purposes!

## Contributing

Feel free to fork this repository and submit pull requests for any improvements.

---

Built with ❤️ using React and Material-UI
