# 📚 Library Management System

A complete, modern Library Management System built with HTML, CSS, JavaScript (frontend) and Node.js, Express, MongoDB (backend). This application allows users to perform full CRUD operations on book records with an attractive and responsive UI.

## ✨ Features

- 📖 **Complete CRUD Operations**
  - Create: Add new books to the library
  - Read: View all books and individual book details
  - Update: Edit existing book information
  - Delete: Remove books from the library

- 🔍 **Advanced Search**
  - Real-time search functionality
  - Search by title, author, genre, or ISBN

- 📊 **Dashboard Statistics**
  - Total books count
  - Available copies tracking

- 🎨 **Modern UI/UX**
  - Responsive design (mobile, tablet, desktop)
  - Gradient backgrounds
  - Smooth animations and transitions
  - Modal dialogs for forms
  - Toast notifications
  - Loading states

- 🛡️ **Data Validation**
  - Frontend and backend validation
  - Unique ISBN constraint
  - Required field checks

## 🛠️ Technology Stack

### Frontend
- HTML5
- CSS3 (with modern features like Grid, Flexbox, Animations)
- Vanilla JavaScript (ES6+)
- Font Awesome Icons

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose ODM
- CORS for cross-origin requests
- Body-parser for request handling

## 📁 Project Structure

```
Library Management System/
├── models/
│   └── Book.js              # Book schema and model
├── routes/
│   └── bookRoutes.js        # API routes for CRUD operations
├── public/
│   ├── css/
│   │   └── style.css        # Styles for the application
│   ├── js/
│   │   └── app.js           # Frontend JavaScript logic
│   └── index.html           # Main HTML file
├── .env.example             # Environment variables template
├── .gitignore               # Git ignore file
├── package.json             # Node.js dependencies
├── server.js                # Express server setup
└── README.md                # Project documentation
```

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed on your system:
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** (v4.4 or higher) - [Download here](https://www.mongodb.com/try/download/community)
- **Git** (optional) - [Download here](https://git-scm.com/)

### Installation Steps

1. **Navigate to the project folder**
   ```bash
   cd "Library Management System"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` file if needed (default values work for local setup):
   ```env
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/library_management
   ```

4. **Start MongoDB**
   
   Make sure MongoDB is running on your system:
   
   **Windows:**
   ```bash
   # MongoDB usually runs as a service after installation
   # Or manually start it:
   "C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe" --dbpath="C:\data\db"
   ```
   
   **Mac/Linux:**
   ```bash
   sudo systemctl start mongod
   # or
   brew services start mongodb-community
   ```

5. **Start the application**
   
   **Development mode (with auto-reload):**
   ```bash
   npm run dev
   ```
   
   **Production mode:**
   ```bash
   npm start
   ```

6. **Open your browser**
   
   Navigate to: [http://localhost:3000](http://localhost:3000)

## 📖 API Endpoints

### Books

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/books` | Create a new book |
| GET | `/api/books` | Get all books |
| GET | `/api/books/:id` | Get a single book by ID |
| PUT | `/api/books/:id` | Update a book |
| DELETE | `/api/books/:id` | Delete a book |
| GET | `/api/books/search/:query` | Search books |

### Request Body Example (POST/PUT)

```json
{
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "isbn": "978-0-7432-7356-5",
  "publishedYear": 1925,
  "genre": "Fiction",
  "copies": 5,
  "description": "A classic American novel set in the Jazz Age"
}
```

## 🎯 Usage Guide

### Adding a Book
1. Click the "Add New Book" button
2. Fill in all required fields (marked with *)
3. Click "Save Book"

### Viewing Book Details
1. Click the "View" button on any book card
2. A modal will display complete book information

### Editing a Book
1. Click the "Edit" button on any book card
2. Modify the fields in the form
3. Click "Save Book"

### Deleting a Book
1. Click the "Delete" button on any book card
2. Confirm the deletion in the popup
3. The book will be permanently removed

### Searching Books
1. Type in the search bar at the top
2. Results filter automatically as you type
3. Search works across title, author, genre, and ISBN

## 🎨 UI Features

- **Gradient Background**: Beautiful purple gradient backdrop
- **Glass Morphism**: Semi-transparent cards with blur effect
- **Responsive Grid**: Automatically adjusts to screen size
- **Color-coded Availability**: 
  - Green: High availability
  - Yellow: Limited copies
  - Red: No copies available
- **Smooth Animations**: Fade-in, hover effects, and transitions
- **Toast Notifications**: Success and error messages
- **Modal Dialogs**: Clean forms and confirmations

## 🔧 Configuration

### Change Port
Edit `.env` file:
```env
PORT=5000
```

### Change Database
Edit `.env` file:
```env
MONGODB_URI=mongodb://localhost:27017/your_database_name
```

### Change API URL (Frontend)
Edit `public/js/app.js`:
```javascript
const API_URL = 'http://your-domain.com:3000/api/books';
```

## 📦 Dependencies

### Production Dependencies
- `express`: ^4.18.2 - Web framework
- `mongoose`: ^8.0.0 - MongoDB ODM
- `cors`: ^2.8.5 - CORS middleware
- `dotenv`: ^16.3.1 - Environment variables
- `body-parser`: ^1.20.2 - Request body parser

### Development Dependencies
- `nodemon`: ^3.0.1 - Auto-restart on file changes

## 🐛 Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running
- Check if the port 27017 is not blocked
- Verify MONGODB_URI in `.env` file

### Port Already in Use
- Change the PORT in `.env` file
- Or stop the process using that port

### Cannot Load Books
- Check if backend server is running
- Verify API_URL in `app.js` matches your server
- Check browser console for errors

## 🚀 Deployment

### Deploy to Heroku
1. Create a Heroku account
2. Install Heroku CLI
3. Run:
   ```bash
   heroku create your-app-name
   heroku config:set MONGODB_URI=your_mongodb_atlas_uri
   git push heroku main
   ```

### Deploy to Railway/Render
1. Connect your GitHub repository
2. Set environment variables
3. Deploy automatically

## 📝 Future Enhancements

- [ ] User authentication and authorization
- [ ] Book borrowing/return system
- [ ] Due date tracking
- [ ] Fine calculation
- [ ] Email notifications
- [ ] Book categories/tags
- [ ] Multiple user roles (admin, librarian, member)
- [ ] Export to CSV/PDF
- [ ] Book cover image upload
- [ ] Advanced filtering options

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is open source and available under the [ISC License](LICENSE).

## 👨‍💻 Author

Created with ❤️ by GitHub Copilot

## 🙏 Acknowledgments

- Font Awesome for icons
- MongoDB for database
- Express.js community
- All open-source contributors

---

**Happy Coding! 📚✨**

For questions or support, please open an issue on GitHub.
