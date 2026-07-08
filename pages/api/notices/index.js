import prisma from '../../../lib/prisma';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const limit = parseInt(req.query.limit) || 12;
      const cursor = req.query.cursor;

      const notices = await prisma.notice.findMany({
        take: limit + 1,
        ...(cursor && {
          skip: 1,
          cursor: { id: cursor },
        }),
        orderBy: [
          { priority: 'desc' },
          { createdAt: 'desc' },
          { id: 'desc' },
        ],
      });

      let nextCursor = null;
      if (notices.length > limit) {
        notices.pop(); // Remove the extra item
        nextCursor = notices[notices.length - 1].id;
      }

      return res.status(200).json({ data: notices, nextCursor });
    } catch (error) {
      console.error('Failed to fetch notices:', error);
      return res.status(500).json({ error: 'Failed to fetch notices' });
    }
  } else if (req.method === 'POST') {
    try {
      const { title, body, category, priority, published, image } = req.body;

      // Server-side validation
      if (!title || !title.trim()) {
        return res.status(400).json({ error: 'Title is required' });
      }
      if (!body || !body.trim()) {
        return res.status(400).json({ error: 'Body is required' });
      }
      if (!category) {
        return res.status(400).json({ error: 'Category is required' });
      }

      const notice = await prisma.notice.create({
        data: {
          title,
          body,
          category,
          priority: priority || 'normal',
          published: published !== undefined ? published : false,
          image: image || null,
        },
      });
      return res.status(201).json(notice);
    } catch (error) {
      console.error('Failed to create notice:', error);
      return res.status(500).json({ error: 'Failed to create notice' });
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
