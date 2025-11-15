/**
 * Verify Supabase connection and provide diagnostics
 * Run: node verify-supabase.js
 */

require('dotenv').config();
const dns = require('dns').promises;

async function checkDNS(hostname) {
  try {
    const addresses = await dns.resolve4(hostname);
    return { success: true, addresses };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

async function main() {
  console.log('🔍 Supabase Connection Diagnostic\n');
  console.log('='.repeat(60));
  
  const dbUrl = process.env.DATABASE_URL;
  
  if (!dbUrl) {
    console.log('❌ DATABASE_URL not found in .env file');
    console.log('\nPlease run: npm run setup-env');
    return;
  }
  
  // Extract hostname from URL
  const urlMatch = dbUrl.match(/@([^:/]+)/);
  const hostname = urlMatch ? urlMatch[1] : null;
  
  console.log('\n📋 Connection String Info:');
  console.log('URL (password hidden):', dbUrl.replace(/:[^:@]+@/, ':****@'));
  if (hostname) {
    console.log('Hostname:', hostname);
  }
  
  console.log('\n🌐 DNS Resolution Test:');
  if (hostname) {
    const dnsResult = await checkDNS(hostname);
    if (dnsResult.success) {
      console.log('✅ DNS resolved successfully!');
      console.log('   IP addresses:', dnsResult.addresses.join(', '));
    } else {
      console.log('❌ DNS resolution failed:', dnsResult.error);
      console.log('\n💡 This usually means:');
      console.log('   1. Supabase project is PAUSED (most common)');
      console.log('   2. Wrong hostname in connection string');
      console.log('   3. Network/DNS issue');
    }
  } else {
    console.log('❌ Could not extract hostname from connection string');
  }
  
  console.log('\n📝 Next Steps:');
  console.log('1. Go to: https://supabase.com/dashboard');
  console.log('2. Find your project: "email-aggregator"');
  console.log('3. Check status:');
  console.log('   - If showing "Paused" → Click "Resume"');
  console.log('   - Wait 1-2 minutes for project to activate');
  console.log('4. Go to: Settings → Database');
  console.log('5. Copy the "URI" connection string');
  console.log('6. Update .env file if different');
  console.log('7. Run: node test-db.js again');
  
  console.log('\n' + '='.repeat(60));
  
  if (hostname) {
    const dnsResult = await checkDNS(hostname);
    if (!dnsResult.success) {
      console.log('\n⚠️  The hostname cannot be resolved.');
      console.log('   Most likely: Your Supabase project is PAUSED.');
      console.log('   Solution: Resume it in the Supabase dashboard.');
    }
  }
}

main().catch(console.error);

