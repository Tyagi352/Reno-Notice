import prisma from '../../../lib/prisma';

export default async function handler(req, res) {
  const { id } = req.query;

  if (req.method === 'GET') {
    try {
      const notice = await prisma.notice.findUnique({
        where: { id: String(id) },
      });
      if (!notice) {
        return res.status(404).json({ error: 'Notice not found' });
      }
      return res.status(200).json(notice);
    } catch (error) {
      console.error('Failed to fetch notice:', error);
      return res.status(500).json({ error: 'Failed to fetch notice' });
    }
  } else if (req.method === 'PUT' || req.method === 'PATCH') {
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

      const notice = await prisma.notice.update({
        where: { id: String(id) },
        data: {
          title,
          body,
          category,
          priority: priority || 'normal',
          published: published !== undefined ? published : false,
          image: image || null,
        },
      });
      return res.status(200).json(notice);
    } catch (error) {
      console.error('Failed to update notice:', error);
      if (error.code === 'P2025') {
        return res.status(404).json({ error: 'Notice not found' });
      }
      return res.status(500).json({ error: 'Failed to update notice' });
    }
  } else if (req.method === 'DELETE') {
    try {
      await prisma.notice.delete({
        where: { id: String(id) },
      });
      return res.status(200).json({ message: 'Notice deleted successfully' });
    } catch (error) {
      console.error('Failed to delete notice:', error);
      if (error.code === 'P2025') {
        return res.status(404).json({ error: 'Notice not found' });
      }
      return res.status(500).json({ error: 'Failed to delete notice' });
    }
  } else {
    res.setHeader('Allow', ['GET', 'PUT', 'PATCH', 'DELETE']);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
