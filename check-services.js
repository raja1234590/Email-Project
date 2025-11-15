/**
 * Check if required services (Elasticsearch and PostgreSQL) are running
 * Run with: node check-services.js
 */

const axios = require('axios');
const { Client } = require('pg');

async function checkElasticsearch() {
  try {
    const esUrl = process.env.ELASTICSEARCH_NODE || 'http://localhost:9200';
    const response = await axios.get(esUrl, { timeout: 5000 });
    console.log('✅ Elasticsearch is accessible (Docker)');
    console.log(`   URL: ${esUrl}`);
    console.log(`   Version: ${response.data.version?.number || 'unknown'}`);
    return true;
  } catch (error) {
    console.log('❌ Elasticsearch is NOT accessible');
    console.log('   Please check:');
    console.log('   - Docker containers are running: docker ps');
    console.log('   - Start services: docker compose up -d');
    console.log('   - Wait 30-60 seconds after starting');
    return false;
  }
}

async function checkPostgreSQL() {
  try {
    const dbUrl = process.env.DATABASE_URL || 'postgresql://emailuser:emailpass@localhost:5432/email_aggregator';
    const client = new Client({
      connectionString: dbUrl,
    });
    await client.connect();
    await client.query('SELECT 1');
    await client.end();
    console.log('✅ PostgreSQL is accessible (Docker)');
    console.log(`   Using: ${dbUrl.replace(/:[^:@]+@/, ':****@')}`); // Hide password
    return true;
  } catch (error) {
    console.log('❌ PostgreSQL is NOT accessible');
    console.log('   Please check:');
    console.log('   - Docker containers are running: docker ps');
    console.log('   - Start services: docker compose up -d');
    console.log('   - Wait 30-60 seconds after starting');
    return false;
  }
}

async function main() {
  console.log('Checking required services...\n');
  
  const esRunning = await checkElasticsearch();
  const pgRunning = await checkPostgreSQL();
  
  console.log('\n' + '='.repeat(50));
  
  if (esRunning) {
    console.log('✅ Required service (Elasticsearch) is running!');
    if (pgRunning) {
      console.log('✅ Optional service (PostgreSQL) is running!');
      console.log('   → AI reply suggestions feature will be available');
    } else {
      console.log('⚠️  PostgreSQL not running (optional)');
      console.log('   → Core features will work fine');
      console.log('   → AI reply suggestions feature will NOT be available');
      console.log('   → To enable: Start PostgreSQL in docker-compose.yml');
    }
    console.log('\n   You can start the application: npm start');
  } else {
    console.log('❌ Required service (Elasticsearch) is not accessible.');
    console.log('\nSolutions:');
    console.log('1. Start Docker services: docker compose up -d');
    console.log('2. Wait 30-60 seconds for services to start');
    console.log('3. Check containers: docker ps');
    console.log('4. View logs: docker compose logs elasticsearch');
  }
  
  console.log('='.repeat(50));
}

main().catch(console.error);

