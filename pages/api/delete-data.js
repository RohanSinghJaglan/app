import { db, resetDb } from '@/lib/db';

export default function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).end();

    // In a real app, this would delete specific user data
    // For demo/in-memory, we just reset or delete by ID

    const { userId } = req.body;

    if (userId) {
        // Delete user logic
        const index = db.users.findIndex(u => u.id === userId);
        if (index > -1) db.users.splice(index, 1);
    } else {
        // Reset all for demo cleanup
        resetDb();
    }

    res.status(200).json({ success: true });
}
