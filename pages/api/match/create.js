import { db } from '@/lib/db';
import { v4 as uuidv4 } from 'uuid';

export default function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).end();

    const { targetName } = req.body;
    const id = uuidv4();

    db.matches.push({
        id,
        targetName,
        status: 'pending',
        responses: []
    });

    res.status(200).json({ id });
}
