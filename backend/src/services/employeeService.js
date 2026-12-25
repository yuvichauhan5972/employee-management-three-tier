const pool = require('../config/db');
async function getAll() {
  const result = await pool.query('SELECT id, name, email, department, created_at FROM employees ORDER BY id DESC');
  return result.rows;
}
async function create(data) {
  const result = await pool.query(
    'INSERT INTO employees(name,email,department) VALUES($1,$2,$3) RETURNING id,name,email,department,created_at',
    [data.name, data.email, data.department]
  );
  return result.rows[0];
}
async function update(id, data) {
  const result = await pool.query(
    'UPDATE employees SET name=$1,email=$2,department=$3 WHERE id=$4 RETURNING id,name,email,department,created_at',
    [data.name, data.email, data.department, id]
  );
  return result.rows[0];
}
async function remove(id) {
  const result = await pool.query('DELETE FROM employees WHERE id=$1 RETURNING id', [id]);
  return result.rowCount > 0;
}
module.exports = { getAll, create, update, remove };
