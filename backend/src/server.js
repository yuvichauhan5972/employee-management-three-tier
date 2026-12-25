const express = require('express');
const cors = require('cors');
const pool = require('./config/db');
const employeeRoutes = require('./routes/employeeRoutes');
const app = express();
app.use(cors());
app.use(express.json());
app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'employee-api' }));
app.use('/api/employees', employeeRoutes);
app.use((err, _req, res, _next) => { console.error(err); res.status(500).json({ error: 'Internal server error' }); });
const port = Number(process.env.PORT || 3000);
async function start() {
  for (let i = 0; i < 20; i++) {
    try { await pool.query('SELECT 1'); break; }
    catch (e) { if (i === 19) throw e; console.log('Waiting for database...'); await new Promise(r => setTimeout(r, 3000)); }
  }
  app.listen(port, '0.0.0.0', () => console.log(`API listening on ${port}`));
}
start().catch(e => { console.error('Startup failed:', e); process.exit(1); });
