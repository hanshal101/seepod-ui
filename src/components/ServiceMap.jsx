import React, { useState, useEffect, useRef } from "react";

const ServiceMap = ({ data, mapType }) => {
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);
  const [draggingNode, setDraggingNode] = useState(null);
  const layoutCalculated = useRef(false);

  useEffect(() => {
    const nodeMap = new Map();
    const edgeMap = new Map();

    data.forEach((item) => {
      let source, dest;

      if (mapType === "ip") {
        // Use IP addresses
        source = item.src_ip;
        dest = item.dst_ip;
      } else {
        // Use pod names when available, fall back to IP if not available
        source = item.src_pod || item.src_ip;
        dest = item.dst_pod || item.dst_ip;
      }

      if (!source || !dest) return;

      if (!nodeMap.has(source)) {
        nodeMap.set(source, { id: source, label: source });
      }
      if (!nodeMap.has(dest)) {
        nodeMap.set(dest, { id: dest, label: dest });
      }

      const edgeKey = `${source}->${dest}`;
      if (edgeMap.has(edgeKey)) {
        edgeMap.get(edgeKey).packets++;
      } else {
        edgeMap.set(edgeKey, { from: source, to: dest, packets: 1 });
      }
    });

    const newNodes = Array.from(nodeMap.values());
    const newEdges = Array.from(edgeMap.values());

    if (!layoutCalculated.current || newNodes.length !== nodes.length) {
      const numNodes = newNodes.length;
      const radius = 300;
      newNodes.forEach((node, i) => {
        const angle = (i / numNodes) * 2 * Math.PI;
        node.x = radius * Math.cos(angle) + 400;
        node.y = radius * Math.sin(angle) + 400;
      });
      setNodes(newNodes);
      layoutCalculated.current = true;
    }

    setEdges(newEdges);
  }, [data, mapType, nodes.length]);

  const handleMouseDown = (e, node) => {
    setDraggingNode({ ...node, x: e.clientX - node.x, y: e.clientY - node.y });
  };

  const handleMouseMove = (e) => {
    if (draggingNode) {
      const newX = e.clientX - draggingNode.x;
      const newY = e.clientY - draggingNode.y;
      setNodes(
        nodes.map((n) =>
          n.id === draggingNode.id ? { ...n, x: newX, y: newY } : n,
        ),
      );
    }
  };

  const handleMouseUp = () => {
    setDraggingNode(null);
  };

  return (
    <div
      className="service-map"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
      <svg width="100%" height="800">
        <defs>
          <marker
            id="arrowhead"
            viewBox="-0 -5 10 10"
            refX="13"
            refY="0"
            orient="auto"
            markerWidth="8"
            markerHeight="8"
          >
            <path d="M0,-5L10,0L0,5" fill="#00ff00"></path>
          </marker>
        </defs>
        {edges.map((edge, i) => {
          const fromNode = nodes.find((n) => n.id === edge.from);
          const toNode = nodes.find((n) => n.id === edge.to);
          if (!fromNode || !toNode) return null;
          return (
            <g key={i}>
              <line
                x1={fromNode.x}
                y1={fromNode.y}
                x2={toNode.x}
                y2={toNode.y}
                stroke="#fff"
                strokeWidth="2"
                markerEnd="url(#arrowhead)"
              />
              <text
                x={(fromNode.x + toNode.x) / 2}
                y={(fromNode.y + toNode.y) / 2}
                fill="#fff"
                fontSize="12"
              >
                {edge.packets}
              </text>
            </g>
          );
        })}
        {nodes.map((node, i) => {
          // Calculate dynamic width based on text length
          const textWidth = Math.max(120, node.label.length * 8); // Approximate 8px per character
          const rectWidth = textWidth + 20; // Add padding
          const rectHeight = 50;
          const halfWidth = rectWidth / 2;
          const halfHeight = rectHeight / 2;

          return (
            <g
              key={i}
              transform={`translate(${node.x},${node.y})`}
              onMouseDown={(e) => handleMouseDown(e, node)}
              style={{ cursor: "move" }}
            >
              <rect
                width={rectWidth}
                height={rectHeight}
                fill="#242424"
                stroke="#fff"
                rx="5"
                x={-halfWidth}
                y={-halfHeight}
              />
              <text
                fill="#fff"
                textAnchor="middle"
                dy=".3em"
                fontSize="14"
                x="0"
                y="5"
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export default ServiceMap;
