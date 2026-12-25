const service = require('../services/employeeService');
const valid = (body) => body && ['name','email','department'].every(k => typeof body[k] === 'string' && body[k].trim());
exports.list = async (_req, res, next) => { try { res.json(await service.getAll()); } catch (e) { next(e); } };
exports.create = async (req, res, next) => {
  try { if (!valid(req.body)) return res.status(400).json({ error: 'name, email and department are required' });
    res.status(201).json(await service.create(Object.fromEntries(Object.entries(req.body).map(([k,v]) => [k,v.trim()]))));
  } catch (e) { if (e.code === '23505') return res.status(409).json({ error: 'Email already exists' }); next(e); }
};
exports.update = async (req, res, next) => {
  try { if (!valid(req.body)) return res.status(400).json({ error: 'name, email and department are required' });
    const row = await service.update(Number(req.params.id), req.body); if (!row) return res.status(404).json({ error: 'Employee not found' }); res.json(row);
  } catch (e) { if (e.code === '23505') return res.status(409).json({ error: 'Email already exists' }); next(e); }
};
exports.remove = async (req, res, next) => { try { const ok = await service.remove(Number(req.params.id)); if (!ok) return res.status(404).json({ error: 'Employee not found' }); res.json({ message: 'Employee deleted' }); } catch (e) { next(e); } };
