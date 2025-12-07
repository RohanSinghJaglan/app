import { db } from '@/lib/db';
import { v4 as uuidv4 } from 'uuid';

export default function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).end();

    const { id } = req.query; // familyId
    const { name, phone } = req.body;
    const userId = uuidv4();

    // Add user
    db.users.push({
        id: userId,
        name,
        phone,
        familyId: id,
        verifiedMobile: true,
        verifiedID: false
    });

    // Add edge (vouch from creator)
    // Assuming creator is 'user-1' for now
    db.edges.push({ from: 'user-1', to: userId, type: 'vouch' });

    res.status(200).json({ id: userId });
}
