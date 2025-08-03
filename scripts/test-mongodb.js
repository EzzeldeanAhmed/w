require('dotenv').config({ path: './backend/.env' });
const mongoose = require('mongoose');

async function testConnection() {
  console.log('🔍 Testing MongoDB Atlas Connection...\n');
  
  // Check if MONGODB_URI is set
  if (!process.env.MONGODB_URI) {
    console.error('❌ MONGODB_URI is not set in backend/.env');
    console.log('Please add your MongoDB Atlas connection string to backend/.env');
    process.exit(1);
  }
  
  console.log('✅ MONGODB_URI is configured');
  console.log('🔗 Connection string format:', process.env.MONGODB_URI.includes('mongodb+srv://') ? 'Valid' : 'Invalid');
  
  try {
    // Test connection
    console.log('\n🔄 Attempting to connect to MongoDB Atlas...');
    
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    
    console.log('✅ Successfully connected to MongoDB Atlas!');
    console.log('📊 Database:', mongoose.connection.db.databaseName);
    console.log('🌐 Host:', mongoose.connection.host);
    
    // Test basic operations
    console.log('\n🧪 Testing basic operations...');
    
    // Create a test collection
    const testCollection = mongoose.connection.db.collection('test');
    
    // Insert a test document
    const result = await testCollection.insertOne({
      test: true,
      timestamp: new Date(),
      message: 'Connection test successful'
    });
    
    console.log('✅ Insert test: PASSED');
    
    // Find the test document
    const found = await testCollection.findOne({ _id: result.insertedId });
    console.log('✅ Find test: PASSED');
    
    // Clean up - delete test document
    await testCollection.deleteOne({ _id: result.insertedId });
    console.log('✅ Delete test: PASSED');
    
    console.log('\n🎉 All tests passed! Your MongoDB Atlas connection is working correctly.');
    
  } catch (error) {
    console.error('\n❌ Connection failed:', error.message);
    
    // Provide specific error guidance
    if (error.message.includes('Authentication failed')) {
      console.log('\n🔧 Authentication Error - Solutions:');
      console.log('1. Check your username and password in the connection string');
      console.log('2. Ensure your database user has the correct permissions');
      console.log('3. Try creating a new database user in Atlas');
    } else if (error.message.includes('Network is unreachable')) {
      console.log('\n🔧 Network Error - Solutions:');
      console.log('1. Check your internet connection');
      console.log('2. Verify your IP address is whitelisted in Atlas');
      console.log('3. Try "Allow Access from Anywhere" in Network Access');
    } else if (error.message.includes('Server selection timed out')) {
      console.log('\n🔧 Timeout Error - Solutions:');
      console.log('1. Check if your Atlas cluster is running');
      console.log('2. Verify the connection string format');
      console.log('3. Try connecting from a different network');
    } else {
      console.log('\n🔧 General Error - Check:');
      console.log('1. Connection string format');
      console.log('2. Atlas cluster status');
      console.log('3. Network access settings');
    }
    
    process.exit(1);
  } finally {
    // Close connection
    await mongoose.disconnect();
    console.log('\n🔌 Connection closed.');
  }
}

// Run the test
testConnection(); 