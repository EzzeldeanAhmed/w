# Website Idea Generator

A full-stack web application that generates website sections based on user ideas using Next.js, NestJS, and MongoDB.

## 🚀 Features

- **AI-Powered Generation**: Generate contextual website sections based on your idea
- **Smart Content**: Different sections for different types of websites (bakery, photographer, e-commerce, etc.)
- **Ideas Management**: Browse, search, and manage all your generated ideas
- **Export Functionality**: Download ideas as JSON files
- **Copy to Clipboard**: Easy copying of sections and content
- **Responsive Design**: Works on desktop and mobile devices
- **Real-time Search**: Filter through your ideas quickly

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icons
- **Axios** - HTTP client for API calls

### Backend
- **NestJS** - Progressive Node.js framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **Class Validator** - DTO validation
- **TypeScript** - Type-safe development

### Infrastructure
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration
- **MongoDB Atlas** - Cloud database (optional)

## 📁 Project Structure

```
website-idea-generator/
├── frontend/                 # Next.js frontend application
│   ├── app/                 # App Router pages
│   ├── components/          # React components
│   ├── lib/                 # Utility functions
│   ├── types/               # TypeScript interfaces
│   └── ...
├── backend/                 # NestJS backend application
│   ├── src/
│   │   ├── website/         # Website module
│   │   │   ├── dto/         # Data transfer objects
│   │   │   ├── schemas/     # MongoDB schemas
│   │   │   ├── website.controller.ts
│   │   │   ├── website.service.ts
│   │   │   └── website.module.ts
│   │   └── main.ts
│   └── ...
├── scripts/                 # Setup and utility scripts
├── docker-compose.yml       # Docker configuration
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **MongoDB** (local or Atlas)
- **Docker** (optional, for containerized setup)

### Option 1: Local Development Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd website-idea-generator
   ```

2. **Install dependencies**
   ```bash
   npm run install:all
   ```

3. **Set up environment variables**
   ```bash
   # Backend environment
   cp backend/env.example backend/.env
   ```
   
   Edit `backend/.env`:
   ```env
   MONGODB_URI=mongodb://localhost:27017/website-generator
   PORT=3001
   FRONTEND_URL=http://localhost:3000
   ```

4. **Start MongoDB** (if using local MongoDB)
   ```bash
   # macOS with Homebrew
   brew services start mongodb-community
   
   # Windows
   # Start MongoDB service from Services
   
   # Linux
   sudo systemctl start mongod
   ```

5. **Run the application**
   ```bash
   npm run dev
   ```

6. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001

### Option 2: Docker Setup

1. **Clone and navigate to the project**
   ```bash
   git clone <repository-url>
   cd website-idea-generator
   ```

2. **Start with Docker Compose**
   ```bash
   npm run docker:up
   ```

3. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001
   - MongoDB: localhost:27017

4. **Stop the containers**
   ```bash
   npm run docker:down
   ```

### Option 3: MongoDB Atlas Setup

1. **Create MongoDB Atlas account**
   - Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
   - Create a free account

2. **Create a cluster**
   - Choose "Free" tier
   - Select your preferred region
   - Create cluster

3. **Set up database access**
   - Go to "Database Access"
   - Create a new database user
   - Set username and password

4. **Set up network access**
   - Go to "Network Access"
   - Add your IP address or `0.0.0.0/0` for all IPs

5. **Get connection string**
   - Go to "Clusters" → "Connect"
   - Choose "Connect your application"
   - Copy the connection string

6. **Update environment variables**
   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/website-generator
   ```

## 📖 Usage

### Creating Website Ideas

1. **Navigate to the main page** (http://localhost:3000)
2. **Enter your website idea** in the form
   - Be specific about the type of website
   - Include business type, target audience, or special features
3. **Click "Generate Website Sections"**
4. **View the generated sections** with copy functionality
5. **Use "View Full Details"** to see the complete idea

### Managing Ideas

1. **View all ideas** by clicking "View All Ideas" or navigating to `/ideas`
2. **Search through ideas** using the search bar
3. **Copy sections** individually or all at once
4. **Export ideas** as JSON files from the detail page
5. **Navigate between pages** using the provided links

### API Endpoints

- `POST /api/website/generate-sections` - Generate website sections
- `GET /api/website` - Get all website ideas
- `GET /api/website/:id` - Get specific website idea

## 🔧 Available Scripts

### Root Level Scripts
```bash
npm run dev              # Start both frontend and backend
npm run dev:frontend     # Start only frontend
npm run dev:backend      # Start only backend
npm run install:all      # Install dependencies for all workspaces
npm run build            # Build both frontend and backend
npm run setup            # Initial setup (Unix/Mac)
npm run setup:windows    # Initial setup (Windows)
npm run clean-install    # Clean install (Unix/Mac)
npm run clean-install:windows # Clean install (Windows)
npm run docker:up        # Start with Docker
npm run docker:down      # Stop Docker containers
npm run docker:logs      # View Docker logs
npm run test-mongodb     # Test MongoDB connection
```

### Frontend Scripts
```bash
cd frontend
npm run dev              # Start development server
npm run build            # Build for production
npm run start            # Start production server
npm run lint             # Run ESLint
```

### Backend Scripts
```bash
cd backend
npm run start:dev        # Start development server
npm run build            # Build for production
npm run start            # Start production server
npm run test             # Run tests
```

## 🐛 Troubleshooting

### Common Issues

#### 1. MongoDB Connection Issues
```bash
# Test MongoDB connection
npm run test-mongodb

# Check if MongoDB is running
# macOS
brew services list | grep mongodb

# Windows
# Check Services app for MongoDB

# Linux
sudo systemctl status mongod
```

#### 2. Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Kill process on port 3001
lsof -ti:3001 | xargs kill -9
```

#### 3. Dependency Issues
```bash
# Clean install
npm run clean-install

# Or manually
rm -rf node_modules package-lock.json
rm -rf frontend/node_modules frontend/package-lock.json
rm -rf backend/node_modules backend/package-lock.json
npm install
```

#### 4. Docker Issues
```bash
# Rebuild containers
docker-compose down
docker-compose build --no-cache
docker-compose up -d

# Check container logs
npm run docker:logs
```

### Environment Variables

#### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

#### Backend (.env)
```env
MONGODB_URI=mongodb://localhost:27017/website-generator
PORT=3001
FRONTEND_URL=http://localhost:3000
```

## 🔒 Security Notes

- **Environment Variables**: Never commit `.env` files to version control
- **MongoDB Atlas**: Use strong passwords and restrict network access
- **CORS**: Configured for development; update for production
- **Input Validation**: All inputs are validated on both frontend and backend

## 🚀 Deployment

### Frontend (Vercel)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Backend (Railway/Render)
1. Connect your GitHub repository
2. Set environment variables
3. Deploy automatically

### Database
- Use MongoDB Atlas for production
- Set up proper network access rules
- Use strong authentication

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Next.js** team for the amazing React framework
- **NestJS** team for the progressive Node.js framework
- **Tailwind CSS** for the utility-first CSS framework
- **MongoDB** for the flexible NoSQL database

## 📞 Support

If you encounter any issues or have questions:

1. Check the troubleshooting section above
2. Review the console logs for error messages
3. Ensure all prerequisites are installed
4. Verify environment variables are set correctly

For additional help, please open an issue on the GitHub repository. 