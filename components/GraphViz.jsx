import { useEffect, useRef } from 'react';
import { Network } from 'vis-network';

export default function GraphViz({ nodes, edges }) {
    const container = useRef(null);

    useEffect(() => {
        if (!container.current || !nodes || !edges) return;

        const data = { nodes, edges };
        const options = {
            nodes: {
                shape: 'dot',
                size: 16,
                font: { size: 12, color: '#71717a' },
                borderWidth: 2,
                shadow: true,
                color: {
                    background: '#ffffff',
                    border: '#7b5cff',
                    highlight: { background: '#ede9fe', border: '#7b5cff' },
                },
            },
            edges: {
                width: 2,
                shadow: true,
                smooth: true,
                color: { color: '#e4e4e7', highlight: '#7b5cff' },
            },
            physics: {
                stabilization: false,
                barnesHut: {
                    gravitationalConstant: -2000,
                    springConstant: 0.04,
                    springLength: 95,
                },
            },
            interaction: {
                zoomView: false,
                dragView: true,
            }
        };

        const network = new Network(container.current, data, options);

        return () => network.destroy();
    }, [nodes, edges]);

    return <div ref={container} className="w-full h-64 bg-zinc-50 dark:bg-zinc-900/50 rounded-xl border border-zinc-200 dark:border-zinc-800" />;
}
