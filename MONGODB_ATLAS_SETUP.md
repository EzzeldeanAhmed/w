# MongoDB Atlas Setup Guide

## 🔧 Setting Up MongoDB Atlas Connection

### Step 1: Create MongoDB Atlas Account

1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Click "Try Free" and create an account
3. Choose "Free" tier (M0)

### Step 2: Create a Cluster

1. Click "Build a Database"
2. Choose "FREE" tier (M0)
3. Select your preferred cloud provider and region
4. Click "Create"

### Step 3: Set Up Database Access

1. In the left sidebar, click "Database Access"
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Create a username and password (save these!)
5. Select "Read and write to any database"
6. Click "Add User"

### Step 4: Set Up Network Access

1. In the left sidebar, click "Network Access"
2. Click "Add IP Address"
3. For development, click "Allow Access from Anywhere" (0.0.0.0/0)
4. Click "Confirm"

### Step 5: Get Your Connection String

1. Click "Connect" on your cluster
2. Choose "Connect your application"
3. Copy the connection string

### Step 6: Update Your Environment File

Edit `backend\.env`:

```env
# Database Configuration
MONGODB_URI=mongodb+srv://your_username:your_password@your_cluster.mongodb.net/website-generator?retryWrites=true&w=majority

# Server Configuration
PORT=3001
FRONTEND_URL=http://localhost:3000

# Environment
NODE_ENV=development
```

**Replace:**
- `your_username` with your Atlas username
- `your_password` with your Atlas password
- `your_cluster.mongodb.net` with your actual cluster URL

## 🔍 Troubleshooting Connection Issues

### Common Error Messages and Solutions:

#### 1. "Authentication failed"
```
Error: Authentication failed
```
**Solution:**
- Check your username and password
- Ensure you're using the correct database user
- Try creating a new database user

#### 2. "Network is unreachable"
```
Error: Network is unreachable
```
**Solution:**
- Check your internet connection
- Verify your IP is whitelisted in Atlas
- Try "Allow Access from Anywhere" temporarily

#### 3. "Server selection timed out"
```
Error: Server selection timed out
```
**Solution:**
- Check if your Atlas cluster is running
- Verify the connection string format
- Try connecting from a different network

#### 4. "Invalid connection string"
```
Error: Invalid connection string
```
**Solution:**
- Check for special characters in password
- URL encode special characters
- Verify the connection string format

### Step-by-Step Debugging:

#### 1. Test Connection String Format
Your connection string should look like:
```
mongodb+srv://username:password@cluster.mongodb.net/database?retryWrites=true&w=majority
```

#### 2. Check Environment File
```powershell
# View your .env file content
Get-Content backend\.env
```

#### 3. Test Connection Manually
```powershell
# Test if the backend can read the environment variable
cd backend
node -e "require('dotenv').config(); console.log('MONGODB_URI:', process.env.MONGODB_URI ? 'Set' : 'Not set')"
```

#### 4. Check Atlas Dashboard
- Go to your Atlas dashboard
- Check if your cluster is "Active"
- Verify your IP is in the whitelist
- Check if your database user exists

### Quick Fixes:

#### Fix 1: URL Encode Password
If your password contains special characters:
```env
# Original
MONGODB_URI=mongodb+srv://user:pass@word@cluster.mongodb.net/db

# URL Encoded
MONGODB_URI=mongodb+srv://user:pass%40word@cluster.mongodb.net/db
```

#### Fix 2: Use Different Database Name
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/test?retryWrites=true&w=majority
```

#### Fix 3: Add Connection Options
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/website-generator?retryWrites=true&w=majority&connectTimeoutMS=30000&socketTimeoutMS=30000
```

## 🧪 Testing Your Connection

### 1. Start the Backend
```powershell
cd backend
npm run start:dev
```

### 2. Check Console Output
Look for these messages:
```
🚀 Application is running on: http://localhost:3001
📊 MongoDB URI: Configured
```

### 3. Test API Endpoint
```powershell
# Test the API
curl -X POST http://localhost:3001/api/website/generate-sections -H "Content-Type: application/json" -d "{\"websiteIdea\": \"test\"}"
```

## 📞 Still Having Issues?

If you're still experiencing connection problems:

1. **Double-check your connection string** - Make sure you copied it exactly from Atlas
2. **Verify your credentials** - Username and password are case-sensitive
3. **Check your network** - Try from a different network or use mobile hotspot
4. **Contact support** - The error messages in the console will help identify the issue

## 🔒 Security Notes

- Never commit your `.env` file to version control
- Use environment variables in production
- Consider using MongoDB Atlas VPC peering for production
- Regularly rotate your database passwords 