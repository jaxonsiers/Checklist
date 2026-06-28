// POST   /api/item              body: { category_id, text }  -> { id }
// PATCH  /api/item?id=123       body: { done }                -> { ok: true }
// DELETE /api/item?id=123                                     -> { ok: true }
const { getSql } = require('./_db');

module.exports = async (req, res) => {
  try {
    const sql = getSql();
    if (req.method === 'POST') {
      const { category_id, text } = req.body || {};
      if (!category_id || !text || !String(text).trim()) {
        return res.status(400).json({ error: 'category_id and text are required' });
      }
      const rows = await sql`
        INSERT INTO items (category_id, text) VALUES (${category_id}, ${String(text).trim()})
        RETURNING id`;
      return res.status(200).json({ id: rows[0].id });
    }

    if (req.method === 'PATCH') {
      const id = req.query.id;
      const { done } = req.body || {};
      if (!id) return res.status(400).json({ error: 'id is required' });
      await sql`UPDATE items SET done = ${!!done} WHERE id = ${id}`;
      return res.status(200).json({ ok: true });
    }

    if (req.method === 'DELETE') {
      const id = req.query.id;
      if (!id) return res.status(400).json({ error: 'id is required' });
      await sql`DELETE FROM items WHERE id = ${id}`;
      return res.status(200).json({ ok: true });
    }

    res.status(405).json({ error: 'Method not allowed' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
