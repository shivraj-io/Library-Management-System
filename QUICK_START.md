# 🚀 Quick Start Guide

Follow these simple steps to run your Library Management System:

## Step 1: Install Dependencies
```bash
npm install
```

## Step 2: Make Sure MongoDB is Running

### Windows Users:
MongoDB usually runs as a Windows service after installation. 
To check if it's running, open Services (services.msc) and look for "MongoDB Server"

If not installed, download from: https://www.mongodb.com/try/download/community

### Mac Users:
```bash
brew services start mongodb-community
```

### Linux Users:
```bash
sudo systemctl start mongod
```

## Step 3: Start the Application

### For Development (with auto-reload):
```bash
npm run dev
```

### For Production:
```bash
npm start
```

## Step 4: Open Your Browser
Navigate to: http://localhost:3000

## That's it! 🎉

You should now see the Library Management System interface.

## Quick Test:
1. Click "Add New Book" button
2. Fill in the form with sample data
3. Click "Save Book"
4. Your first book should appear in the library!

## Troubleshooting:

### "MongoDB connection error"
- Make sure MongoDB is installed and running
- Check if port 27017 is available

### "Port 3000 already in use"
- Stop any other application using port 3000
- Or change the port in .env file

### "Cannot find module"
- Run `npm install` again
- Delete node_modules folder and package-lock.json, then run `npm install`

---

Need help? Check the full README.md for detailed documentation!
