// POST   /api/category        body: { day, name }   -> { id }
// DELETE /api/category?id=123                        -> { ok: true }
const { getSql } = require('./_db');

const DAYS = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];

module.exports = async (req, res) => {
  try {
    const sql = getSql();
    if (req.method === 'POST') {
      const { day, name } = req.body || {};
      if (!DAYS.includes(day) || !name || !String(name).trim()) {
        return res.status(400).json({ error: 'Valid day and name are required' });
      }
      const rows = await sql`
        INSERT INTO categories (day, name) VALUES (${day}, ${String(name).trim()})
        RETURNING id`;
      return res.status(200).json({ id: rows[0].id });
    }

    if (req.method === 'DELETE') {
      const id = req.query.id;
      if (!id) return res.status(400).json({ error: 'id is required' });
      await sql`DELETE FROM categories WHERE id = ${id}`;
      return res.status(200).json({ ok: true });
    }

    res.status(405).json({ error: 'Method not allowed' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
