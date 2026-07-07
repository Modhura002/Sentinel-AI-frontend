import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3-force';
import { motion } from 'framer-motion';

// Types of nodes for visual differentiation
type NodeType = 'customer' | 'device' | 'merchant' | 'ip';

interface Node extends d3.SimulationNodeDatum {
  id: string;
  group: 'normal' | 'fraud';
  type: NodeType;
  radius: number;
}

interface Link extends d3.SimulationLinkDatum<Node> {
  source: string | Node;
  target: string | Node;
  isFraudPath?: boolean;
}

const generateGraphData = () => {
  const nodes: Node[] = [];
  const links: Link[] = [];

  // Generate Fraud Ring (4 nodes)
  const fraudNodes = ['f1', 'f2', 'f3', 'f4'];
  fraudNodes.forEach((id, i) => {
    nodes.push({
      id,
      group: 'fraud',
      type: i === 0 ? 'customer' : i === 1 ? 'device' : 'ip',
      radius: 12,
    });
  });

  // Connect fraud nodes heavily
  links.push({ source: 'f1', target: 'f2', isFraudPath: true });
  links.push({ source: 'f2', target: 'f3', isFraudPath: true });
  links.push({ source: 'f3', target: 'f4', isFraudPath: true });
  links.push({ source: 'f4', target: 'f1', isFraudPath: true });
  links.push({ source: 'f1', target: 'f3', isFraudPath: true });

  // Generate Normal Nodes (14 nodes)
  const types: NodeType[] = ['customer', 'merchant', 'device', 'ip'];
  for (let i = 1; i <= 14; i++) {
    nodes.push({
      id: `n${i}`,
      group: 'normal',
      type: types[i % types.length],
      radius: 6 + Math.random() * 4,
    });
  }

  // Connect normal nodes loosely to each other
  for (let i = 1; i < 14; i++) {
    links.push({ source: `n${i}`, target: `n${i + 1}` });
    if (i % 3 === 0) {
      links.push({ source: `n${i}`, target: `n${Math.max(1, i - 2)}` });
    }
  }

  // Connect a few normal nodes to the fraud ring
  links.push({ source: 'n4', target: 'f2', isFraudPath: true });
  links.push({ source: 'n8', target: 'f4', isFraudPath: true });

  return { nodes, links };
};

export const NetworkGraph: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [graphData, setGraphData] = useState<{ nodes: Node[]; links: Link[] }>({ nodes: [], links: [] });
  const [hoveredNode, setHoveredNode] = useState<Node | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const { nodes, links } = generateGraphData();

    const simulation = d3.forceSimulation<Node>(nodes)
      .force('link', d3.forceLink<Node, Link>(links).id(d => d.id).distance(40))
      .force('charge', d3.forceManyBody().strength(-80))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collide', d3.forceCollide().radius(d => (d as Node).radius + 5).iterations(2));

    simulation.on('tick', () => {
      // Trigger re-render with new positions
      setGraphData({ nodes: [...nodes], links: [...links] });
    });

    return () => {
      simulation.stop();
    };
  }, []);

  const renderNodeShape = (node: Node) => {
    const isFraud = node.group === 'fraud';
    const fill = isFraud ? 'rgba(255, 87, 34, 0.2)' : '#1f2937';
    const stroke = isFraud ? '#ff5722' : 'rgba(255, 255, 255, 0.4)';
    const strokeWidth = isFraud ? 2 : 1.5;

    // Use framer-motion for subtle breathing
    const animateY = [0, -3, 0, 3, 0];
    const transition = { duration: 4 + Math.random() * 2, repeat: Infinity, ease: 'easeInOut' as const };

    switch (node.type) {
      case 'merchant':
        // Triangle
        const h = node.radius * 2;
        return (
          <motion.polygon 
            points={`0,-${node.radius} ${node.radius},${h/2} -${node.radius},${h/2}`}
            fill={fill} stroke={stroke} strokeWidth={strokeWidth}
            animate={{ y: animateY }} transition={transition}
          />
        );
      case 'device':
        // Square
        return (
          <motion.rect 
            x={-node.radius} y={-node.radius} width={node.radius * 2} height={node.radius * 2} rx={2}
            fill={fill} stroke={stroke} strokeWidth={strokeWidth}
            animate={{ y: animateY }} transition={transition}
          />
        );
      case 'ip':
        // Diamond
        return (
          <motion.polygon 
            points={`0,-${node.radius} ${node.radius},0 0,${node.radius} -${node.radius},0`}
            fill={fill} stroke={stroke} strokeWidth={strokeWidth}
            animate={{ y: animateY }} transition={transition}
          />
        );
      case 'customer':
      default:
        // Circle
        return (
          <motion.circle 
            r={node.radius} fill={fill} stroke={stroke} strokeWidth={strokeWidth}
            animate={{ y: animateY }} transition={transition}
          />
        );
    }
  };

  return (
    <div ref={containerRef} className="w-full h-full relative">
      <svg width="100%" height="100%" className="overflow-visible">
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Links */}
        <g strokeOpacity={0.6}>
          {graphData.links.map((link, i) => {
            const source = link.source as Node;
            const target = link.target as Node;
            if (source.x == null || target.x == null) return null;

            return (
              <g key={`link-${i}`}>
                <line
                  x1={source.x} y1={source.y}
                  x2={target.x} y2={target.y}
                  stroke={link.isFraudPath ? '#ff5722' : 'rgba(255, 255, 255, 0.15)'}
                  strokeWidth={link.isFraudPath ? 2 : 1}
                  filter={link.isFraudPath ? 'url(#glow)' : ''}
                />
                {/* Simulated Data Flow Pulse on Fraud Paths */}
                {link.isFraudPath && (
                  <motion.circle
                    r={2}
                    fill="#ffffff"
                    initial={{ cx: source.x, cy: source.y, opacity: 0 }}
                    animate={{ 
                      cx: [source.x || 0, target.x || 0], 
                      cy: [source.y || 0, target.y || 0],
                      opacity: [0, 1, 0]
                    }}
                    transition={{
                      duration: 2 + Math.random(),
                      repeat: Infinity,
                      ease: "linear",
                      delay: Math.random() * 2
                    }}
                  />
                )}
              </g>
            );
          })}
        </g>

        {/* Nodes */}
        <g>
          {graphData.nodes.map((node) => {
            if (node.x == null || node.y == null) return null;
            return (
              <g 
                key={node.id} 
                transform={`translate(${node.x},${node.y})`}
                filter={node.group === 'fraud' ? 'url(#glow)' : ''}
                onMouseEnter={() => setHoveredNode(node)}
                onMouseLeave={() => setHoveredNode(null)}
                className="cursor-pointer"
              >
                {/* Fraud Node Outer Pulse */}
                {node.group === 'fraud' && (
                  <motion.circle 
                    r={node.radius + 6}
                    fill="none"
                    stroke="#ff5722"
                    strokeWidth={1}
                    animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  />
                )}
                {renderNodeShape(node)}
              </g>
            );
          })}
        </g>
      </svg>

      {/* Tooltip Overlay */}
      {hoveredNode && hoveredNode.group === 'fraud' && (
        <div 
          className="absolute z-10 bg-card border border-brand/50 rounded-lg p-3 shadow-glow-subtle pointer-events-none"
          style={{ 
            left: (hoveredNode.x || 0) + 20, 
            top: (hoveredNode.y || 0) - 20 
          }}
        >
          <div className="flex items-center gap-2 mb-1">
             <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
             <span className="text-xs font-bold text-white">Fraud Ring Detected</span>
          </div>
          <p className="text-[10px] text-textSecondary">High-risk entity cluster.</p>
          <p className="text-[10px] text-textSecondary font-mono mt-1">ID: {hoveredNode.id.toUpperCase()}-X9</p>
        </div>
      )}
    </div>
  );
};
