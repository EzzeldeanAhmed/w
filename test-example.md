# Test Example

## Testing the Website Idea Generator

### 1. Start the Application

```bash
# Option 1: Local development
npm run dev

# Option 2: Docker
docker-compose up -d
```

### 2. Test Cases

#### Test Case 1: Bakery Website
1. Open http://localhost:3000
2. Enter: "Landing page for a bakery"
3. Click "Generate Website Sections"
4. Expected sections:
   - Hero Section (about fresh breads and pastries)
   - About Us (bakery history and ingredients)
   - Contact & Location (address and hours)

#### Test Case 2: Photographer Portfolio
1. Enter: "Portfolio for a photographer"
2. Click "Generate Website Sections"
3. Expected sections:
   - Hero Section (about capturing moments)
   - Portfolio Gallery (work showcase)
   - Services & Booking (pricing and contact)

#### Test Case 3: E-commerce Store
1. Enter: "E-commerce site for handmade jewelry"
2. Click "Generate Website Sections"
3. Expected sections:
   - Hero Section (about unique treasures)
   - Featured Products (jewelry collection)
   - Shopping & Support (payment and shipping)

### 3. API Testing

#### Test the Backend API directly:

```bash
# Generate sections
curl -X POST http://localhost:3001/api/website/generate-sections \
  -H "Content-Type: application/json" \
  -d '{"websiteIdea": "Landing page for a bakery"}'

# Get all website ideas
curl http://localhost:3001/api/website

# Get specific website idea (replace ID)
curl http://localhost:3001/api/website/[ID]
```

### 4. Error Handling Tests

#### Test validation:
```bash
# Too short
curl -X POST http://localhost:3001/api/website/generate-sections \
  -H "Content-Type: application/json" \
  -d '{"websiteIdea": "test"}'

# Empty request
curl -X POST http://localhost:3001/api/website/generate-sections \
  -H "Content-Type: application/json" \
  -d '{}'
```

### 5. Frontend Features to Test

1. **Form Validation**: Try submitting empty form
2. **Loading States**: Watch loading spinner during generation
3. **Copy to Clipboard**: Click copy buttons on sections
4. **Responsive Design**: Test on different screen sizes
5. **Error Messages**: Test with network disconnected

### 6. Database Verification

```bash
# Connect to MongoDB
mongosh mongodb://localhost:27017/website-generator

# View collections
show collections

# View website ideas
db.websiteideas.find().pretty()
```

### Expected Results

- ✅ Form accepts website ideas and generates sections
- ✅ Sections are contextual to the input
- ✅ Data is stored in MongoDB
- ✅ Frontend displays sections with copy functionality
- ✅ Loading states and error handling work
- ✅ API endpoints return correct data
- ✅ CORS is configured for frontend-backend communication 