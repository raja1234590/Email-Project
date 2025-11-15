/**
 * Test PostgreSQL connection specifically
 * Run: node test-db.js
 */

require('dotenv').config();
const { Client } = require('pg');

async function testConnection() {
  console.log('Testing PostgreSQL connection...\n');
  
  const dbUrl = process.env.DATABASE_URL || 'postgresql://postgres:Gnana123%23@db.pcanwsapwsfbamingqyk.supabase.co:5432/postgres';
  
  console.log('Connection URL (password hidden):', dbUrl.replace(/:[^:@]+@/, ':****@'));
  console.log('\nAttempting connection...\n');
  
  const client = new Client({
    connectionString: dbUrl,
  });

  try {
    await client.connect();
    console.log('✅ Successfully connected to PostgreSQL!');
    
    // Test query
    const result = await client.query('SELECT version()');
    console.log('✅ Database version:', result.rows[0].version.split(',')[0]);
    
    // Check if pgvector extension exists
    try {
      const extResult = await client.query("SELECT * FROM pg_extension WHERE extname = 'vector'");
      if (extResult.rows.length > 0) {
        console.log('✅ pgvector extension is installed');
      } else {
        console.log('⚠️  pgvector extension not found - will need to install it');
        console.log('   Run in Supabase SQL Editor: CREATE EXTENSION IF NOT EXISTS vector;');
      }
    } catch (extError) {
      console.log('⚠️  Could not check pgvector extension:', extError.message);
    }
    
    await client.end();
    console.log('\n✅ PostgreSQL connection test passed!');
    
  } catch (error) {
    console.log('❌ Connection failed!');
    console.log('\nError details:');
    console.log('Message:', error.message);
    console.log('Code:', error.code);
    
    if (error.code === 'ENOTFOUND') {
      console.log('\n💡 Issue: Could not resolve database host');
      console.log('   Check if the Supabase URL is correct');
    } else if (error.code === 'ECONNREFUSED') {
      console.log('\n💡 Issue: Connection refused');
      console.log('   Check if the database is running');
    } else if (error.message.includes('password')) {
      console.log('\n💡 Issue: Authentication failed');
      console.log('   Check if the password is correct');
      console.log('   Note: Password contains # which should be %23 in URL');
    }
    
    console.log('\nTroubleshooting:');
    console.log('1. Verify Supabase project is active');
    console.log('2. Check connection string in Supabase dashboard');
    console.log('3. Make sure pgvector extension is installed (if needed)');
    
    process.exit(1);
  }
}

testConnection();


