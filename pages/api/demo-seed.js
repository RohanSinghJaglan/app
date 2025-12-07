import { db, resetDb } from '@/lib/db';
import { v4 as uuidv4 } from 'uuid';

export default function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).end();

    resetDb();

    // Seed data
    const familyId = uuidv4();
    const userId = 'user-1'; // Fixed ID for demo
    const relativeId = uuidv4();
    const matchId = uuidv4();
    const targetId = 'target-1';

    // Create Family
    db.families.push({ id: familyId, name: 'The Sharma Family', createdBy: userId });

    // Create Users
    db.users.push({
        id: userId,
        name: 'Rohan (You)',
        familyId,
        verifiedMobile: true,
        verifiedID: true
    });

    db.users.push({
        id: relativeId,
        name: 'Uncle Rajesh',
        familyId,
        verifiedMobile: true,
        verifiedID: true
    });

    db.users.push({
        id: targetId,
        name: 'Ananya Gupta',
        verifiedMobile: true,
        verifiedID: true
    });

    // Create Edges (You <-> Uncle <-> Target)
    db.edges.push({ from: userId, to: relativeId, type: 'vouch' });
    db.edges.push({ from: relativeId, to: userId, type: 'vouch' });

    // The magic link: Uncle knows the target
    db.edges.push({ from: relativeId, to: targetId, type: 'vouch' });

    // Create Match Check
    db.matches.push({
        id: matchId,
        familyId,
        targetName: 'Ananya Gupta',
        status: 'completed',
        responses: [
            {
                userId: relativeId,
                response: 'trust',
                comment: 'Yes, I know her father from the Rotary Club. Good family.',
                voiceNote: true
            }
        ]
    });

    res.status(200).json({ familyId, matchId });
}
