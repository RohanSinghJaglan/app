import { db } from '@/lib/db';
import { v4 as uuidv4 } from 'uuid';

export default function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).end();

    const { name } = req.body;
    const id = uuidv4();

    db.families.push({ id, name, createdBy: 'user-1' }); // Mock user

    res.status(200).json({ id });
}
