/**
 * Setup script to add initial product agenda
 * Run with: node scripts/setup-agenda.js
 */

const axios = require('axios');

const API_BASE = process.env.API_BASE || 'http://localhost:3000/api';

const defaultAgenda = {
  content: `I am applying for a job position. If the lead is interested, share the meeting booking link: https://cal.com/example`,
  metadata: {
    type: 'outreach',
    priority: 'high',
  },
};

async function setupAgenda() {
  try {
    console.log('Adding product agenda...');
    const response = await axios.post(`${API_BASE}/agenda`, defaultAgenda);
    console.log('✅ Product agenda added successfully!');
    console.log('Agenda ID:', response.data.id);
  } catch (error) {
    console.error('❌ Error adding product agenda:', error.response?.data || error.message);
    process.exit(1);
  }
}

setupAgenda();


