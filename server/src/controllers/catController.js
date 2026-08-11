const prisma = require('../config/database');

exports.getCats = async (req, res) => {
  try {
    const cats = await prisma.cat.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(cats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createCat = async (req, res) => {
  try {
    const { userId, imageUrl, latitude, longitude, description } = req.body;
    
    if (!userId || !imageUrl || latitude === undefined || longitude === undefined) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const cat = await prisma.cat.create({
      data: {
        userId,
        imageUrl,
        latitude,
        longitude,
        description: description || null
      }
    });

    res.status(201).json(cat);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getCatById = async (req, res) => {
  try {
    const { id } = req.params;
    const cat = await prisma.cat.findUnique({
      where: { id }
    });

    if (!cat) {
      return res.status(404).json({ error: 'Cat not found' });
    }

    res.json(cat);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getUserCats = async (req, res) => {
  try {
    const { userId } = req.params;
    const cats = await prisma.cat.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' }
    });
    res.json(cats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
