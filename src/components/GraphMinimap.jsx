import React, { useRef, useEffect } from 'react';
import { nodes } from '../data/intellectualHistory';
import { eraColors } from '../data/intellectualHistory';

const GraphMinimap = ({ graphRef, selectedNodeId, onNodeClick }) => {
  const minimapRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current || !graphRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const minimap = minimapRef.current;
    
    if (!minimap) return;

    const updateMinimap = () => {
      const graph = graphRef.current;
      if (!graph) return;

      const graphData = graph.graphData();
      if (!graphData || !graphData.nodes) return;

      const width = minimap.clientWidth;
      const height = minimap.clientHeight;
      canvas.width = width;
      canvas.height = height;

      // Clear canvas
      ctx.clearRect(0, 0, width, height);

      // Get bounds of all nodes
      let minX = Infinity, maxX = -Infinity;
      let minY = Infinity, maxY = -Infinity;

      graphData.nodes.forEach(node => {
        if (node.x !== undefined && node.y !== undefined) {
          minX = Math.min(minX, node.x);
          maxX = Math.max(maxX, node.x);
          minY = Math.min(minY, node.y);
          maxY = Math.max(maxY, node.y);
        }
      });

      const rangeX = maxX - minX || 1;
      const rangeY = maxY - minY || 1;
      const scaleX = width / rangeX;
      const scaleY = height / rangeY;
      const scale = Math.min(scaleX, scaleY) * 0.9;

      const offsetX = (width - rangeX * scale) / 2;
      const offsetY = (height - rangeY * scale) / 2;

      // Draw nodes
      graphData.nodes.forEach(node => {
        if (node.x === undefined || node.y === undefined) return;

        const x = (node.x - minX) * scale + offsetX;
        const y = (node.y - minY) * scale + offsetY;

        ctx.fillStyle = node.id === selectedNodeId 
          ? '#ef4444' 
          : (node.era && eraColors[node.era] ? eraColors[node.era] : '#6b7280');
        ctx.beginPath();
        ctx.arc(x, y, node.isSchool || node.isMovement ? 3 : 2, 0, 2 * Math.PI);
        ctx.fill();
      });

      // Draw links
      if (graphData.links) {
        ctx.strokeStyle = 'rgba(100, 100, 100, 0.2)';
        ctx.lineWidth = 0.5;
        graphData.links.forEach(link => {
          const source = typeof link.source === 'object' ? link.source : 
            graphData.nodes.find(n => n.id === link.source);
          const target = typeof link.target === 'object' ? link.target : 
            graphData.nodes.find(n => n.id === link.target);
          
          if (!source || !target || source.x === undefined || target.x === undefined) return;

          const x1 = (source.x - minX) * scale + offsetX;
          const y1 = (source.y - minY) * scale + offsetY;
          const x2 = (target.x - minX) * scale + offsetX;
          const y2 = (target.y - minY) * scale + offsetY;

          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        });
      }
    };

    updateMinimap();
    const interval = setInterval(updateMinimap, 1000);

    return () => clearInterval(interval);
  }, [graphRef, selectedNodeId]);

  const handleClick = (e) => {
    if (!canvasRef.current || !graphRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const graph = graphRef.current;
    const graphData = graph.graphData();
    if (!graphData || !graphData.nodes) return;

    // Find closest node
    let minDist = Infinity;
    let closestNode = null;

    // Get bounds
    let minX = Infinity, maxX = -Infinity;
    let minY = Infinity, maxY = -Infinity;
    graphData.nodes.forEach(node => {
      if (node.x !== undefined && node.y !== undefined) {
        minX = Math.min(minX, node.x);
        maxX = Math.max(maxX, node.x);
        minY = Math.min(minY, node.y);
        maxY = Math.max(maxY, node.y);
      }
    });

    const rangeX = maxX - minX || 1;
    const rangeY = maxY - minY || 1;
    const scaleX = rect.width / rangeX;
    const scaleY = rect.height / rangeY;
    const scale = Math.min(scaleX, scaleY) * 0.9;
    const offsetX = (rect.width - rangeX * scale) / 2;
    const offsetY = (rect.height - rangeY * scale) / 2;

    graphData.nodes.forEach(node => {
      if (node.x === undefined || node.y === undefined) return;
      const nodeX = (node.x - minX) * scale + offsetX;
      const nodeY = (node.y - minY) * scale + offsetY;
      const dist = Math.sqrt((x - nodeX) ** 2 + (y - nodeY) ** 2);
      if (dist < minDist && dist < 10) {
        minDist = dist;
        closestNode = node;
      }
    });

    if (closestNode && onNodeClick) {
      onNodeClick(closestNode);
    }
  };

  return (
    <div 
      ref={minimapRef}
      className="fixed bottom-20 right-4 w-48 h-48 bg-white border-2 border-gray-300 rounded-lg shadow-lg z-40 cursor-pointer"
      onClick={handleClick}
    >
      <div className="absolute top-1 left-1 text-xs font-semibold text-gray-600 bg-white px-1 rounded">
        Map
      </div>
      <canvas ref={canvasRef} className="w-full h-full rounded" />
    </div>
  );
};

export default GraphMinimap;

