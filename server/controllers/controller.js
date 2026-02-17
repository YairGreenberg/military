// server/src/controllers/complaints.controller.js
import { getDb } from '../db/connect.js';

export const createComplaint = async (req, res) => {
  try {
    const { category, message } = req.body;
    
    // Basic validation
    if (!category || !message) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const db = getDb();
    const newComplaint = {
      category,
      message,
      createdAt: new Date() // Manual timestamp
    };

    const result = await db.collection('complaints').insertOne(newComplaint);
    
    res.status(201).json({ 
      success: true, 
      id: result.insertedId 
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

export const getAllComplaints = async (req, res) => {
  try {
    const db = getDb();
    // Sort by createdAt descending (-1)
    const complaints = await db.collection('complaints')
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    res.json(complaints);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch complaints' });
  }
};