// GET /api/state  ->  { days: { Monday: [ {id, name, items:[{id,text,done}]} ], ... } }
const { getSql } = require('./_db');

const DAYS = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];

module.exports = async (req, res) => {
  try {
    const sql = getSql();
    const cats = await sql`SELECT id, day, name FROM categories ORDER BY position, id`;
    const items = await sql`SELECT id, category_id, text, done FROM items ORDER BY position, id`;

    const days = {};
    DAYS.forEach(d => (days[d] = []));

    const byId = {};
    for (const c of cats) {
      const obj = { id: c.id, name: c.name, items: [] };
      byId[c.id] = obj;
      if (!days[c.day]) days[c.day] = [];
      days[c.day].push(obj);
    }
    for (const it of items) {
      const c = byId[it.category_id];
      if (c) c.items.push({ id: it.id, text: it.text, done: it.done });
    }

    res.status(200).json({ days });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
