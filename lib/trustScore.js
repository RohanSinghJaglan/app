/**
 * Calculate Trust Score based on profile data and network graph.
 * Range: 0-100
 */
export function calculateTrustScore(profile, network) {
    let score = 0;

    // 1. Verification Level (Max 40)
    if (profile.verifiedMobile) score += 20;
    if (profile.verifiedID) score += 20;

    // 2. Vouch Count (Max 30)
    // Assume network.edges contains { from, to, type: 'vouch' }
    const vouches = network.edges.filter(e => e.to === profile.id && e.type === 'vouch').length;
    score += Math.min(vouches * 10, 30);

    // 3. Graph Distance / Network Density (Max 30)
    // Simple heuristic: if connected to > 2 verified users
    const verifiedConnections = network.edges.filter(e => {
        const neighborId = e.from === profile.id ? e.to : e.from;
        const neighbor = network.nodes.find(n => n.id === neighborId);
        return neighbor && neighbor.verifiedMobile;
    }).length;

    score += Math.min(verifiedConnections * 10, 30);

    return Math.min(score, 100);
}

export function getTrustLabel(score) {
    if (score >= 80) return { label: 'High Trust', color: 'text-green-600' };
    if (score >= 50) return { label: 'Medium Trust', color: 'text-yellow-600' };
    return { label: 'Low Trust', color: 'text-red-600' };
}
