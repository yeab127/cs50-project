import { Router } from 'express';
import prisma from '../lib/prisma';
import { authenticateToken, AuthRequest } from '../middleware/auth';

const router = Router();

// Create review
router.post('/', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const { listingId, rating, comment } = req.body;

    if (!listingId || !rating) {
      return res.status(400).json({ error: 'Listing ID and rating are required' });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }

    // Check if listing exists
    const listing = await prisma.listing.findUnique({
      where: { id: listingId },
    });

    if (!listing) {
      return res.status(404).json({ error: 'Listing not found' });
    }

    // Check if user already reviewed this listing
    const existingReview = await prisma.review.findFirst({
      where: {
        listingId,
        userId: req.userId,
      },
    });

    if (existingReview) {
      return res.status(400).json({ error: 'You have already reviewed this listing' });
    }

    // Create review
    const review = await prisma.review.create({
      data: {
        listingId,
        userId: req.userId!,
        rating: parseInt(rating),
        comment: comment || null,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
          },
        },
        listing: {
          select: {
            id: true,
            title: true,
          },
        },
      },
    });

    res.status(201).json(review);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get reviews by listing
router.get('/', async (req, res) => {
  try {
    const { listingId } = req.query;

    if (!listingId) {
      return res.status(400).json({ error: 'Listing ID is required' });
    }

    const reviews = await prisma.review.findMany({
      where: { listingId: listingId as string },
      include: {
        user: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    res.json(reviews);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
