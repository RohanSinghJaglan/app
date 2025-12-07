import { db } from '@/lib/db';
import { calculateTrustScore } from '@/lib/trustScore';

export default function handler(req, res) {
    const { id } = req.query;
    const match = db.matches.find(m => m.id === id);

    if (!match) return res.status(404).json({ error: 'Match not found' });

    // Mock finding the target user
    const targetUser = {
        id: 'target-1',
        name: match.targetName,
        verifiedMobile: true,
        verifiedID: true, // Mock
    };

    // Calculate score
    // In a real app, we'd filter the graph to show paths to this user
    const score = calculateTrustScore(targetUser, { nodes: db.users, edges: db.edges });

    // Prepare graph data
    const nodes = db.users.map(u => ({ id: u.id, label: u.name }));
    // Add target user to graph if not present
    if (!nodes.find(n => n.id === targetUser.id)) {
        nodes.push({ id: targetUser.id, label: targetUser.name, color: '#7b5cff' });
    }

    const edges = db.edges.map(e => ({ from: e.from, to: e.to }));

    // Mock edge to target for demo visualization
    if (nodes.length > 0) {
        edges.push({ from: nodes[0].id, to: targetUser.id });
    }

    res.status(200).json({
        match,
        targetUser,
        score,
        graph: { nodes, edges }
    });
}
