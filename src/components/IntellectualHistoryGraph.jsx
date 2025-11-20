import React, { useRef, useEffect, useState, useCallback } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import { nodes, links, eraColors } from '../data/intellectualHistory';

const IntellectualHistoryGraph = React.forwardRef(({ onNodeClick, selectedNodeId, notes, filters, highlightedPath = [] }, ref) => {
  const graphRef = useRef();
  const [graphData, setGraphData] = useState({ nodes: [], links: [] });
  const [filteredGraphData, setFilteredGraphData] = useState({ nodes: [], links: [] });
  const [isDragging, setIsDragging] = useState(false);
  const draggedNodeRef = useRef(null);
  const [hoverNode, setHoverNode] = useState(null);
  const [hoverLink, setHoverLink] = useState(null);
  const [pulsePhase, setPulsePhase] = useState(0);
  
  // Visual overhaul: Progressive disclosure states
  const [showAllLinks, setShowAllLinks] = useState(false);
  const [showAllLabels, setShowAllLabels] = useState(false);

  // Pulse animation for selected nodes
  useEffect(() => {
    if (selectedNodeId) {
      const interval = setInterval(() => {
        setPulsePhase(prev => (prev + 0.1) % (Math.PI * 2));
      }, 50);
      return () => clearInterval(interval);
    }
  }, [selectedNodeId]);

  useEffect(() => {
    // Timeline structure: vertical timeline with eras as major milestones
    const eraOrder = ['roots', 'classical', 'roman', 'medieval', 'renaissance', 'enlightenment', 'modern', 'contemporary'];
    const timelineX = 0; // Central timeline axis
    const eraSpacing = 1000; // More spacing for clear timeline separation
    const nodeSpacing = 450; // Spacing between groups
    const startY = 400; // Starting Y position
    const timelineWidth = 12000; // Total width for horizontal spread
    
    // Enhanced function to extract year from period string - gets start year for better chronological positioning
    const extractYear = (period) => {
      if (!period) return 0;
      
      // Handle date ranges like "428-348 BCE" or "1564-1616"
      const rangeMatch = period.match(/(\d+)\s*[-–]\s*(\d+)/);
      if (rangeMatch) {
        let year = parseInt(rangeMatch[1]); // Use start year
        if (period.includes('BCE') || period.includes('BC')) {
          year = -year;
        }
        return year;
      }
      
      // Handle single dates like "428 BCE" or "1564"
      const singleMatch = period.match(/(\d+)/);
      if (singleMatch) {
        let year = parseInt(singleMatch[1]);
        if (period.includes('BCE') || period.includes('BC')) {
          year = -year;
        }
        return year;
      }
      
      // Handle century notation like "c. 8th century BCE"
      const centuryMatch = period.match(/(\d+)(?:th|st|nd|rd)\s+century/);
      if (centuryMatch) {
        let century = parseInt(centuryMatch[1]);
        // Approximate: 8th century BCE = around -750
        let year = -(century * 100 - 50);
        if (!period.includes('BCE') && !period.includes('BC')) {
          year = (century - 1) * 100 + 50; // CE centuries
        }
        return year;
      }
      
      return 0;
    };
    
    // Get era time bounds for mapping dates to Y positions
    const eraBounds = {
      'roots': { start: -3000, end: -500 },
      'classical': { start: -800, end: -300 },
      'roman': { start: -300, end: 500 },
      'medieval': { start: 500, end: 1400 },
      'renaissance': { start: 1400, end: 1600 },
      'enlightenment': { start: 1600, end: 1800 },
      'modern': { start: 1800, end: 1950 },
      'contemporary': { start: 1950, end: 2100 }
    };
    
    // Group nodes by era
    const nodesByEra = {};
    eraOrder.forEach(era => {
      nodesByEra[era] = nodes.filter(n => n.era === era);
    });
    
    // Also handle nodes without era
    const nodesWithoutEra = nodes.filter(n => !n.era);
    if (nodesWithoutEra.length > 0) {
      nodesByEra['other'] = nodesWithoutEra;
    }
    
    // Calculate positions in timeline structure
    const graphNodes = [];
    const eraPositions = {}; // Track era positions for timeline markers
    const eraLabels = {
      'roots': 'Roots & Proto-Canons',
      'classical': 'Classical',
      'roman': 'Roman & Late Antiquity',
      'medieval': 'Medieval',
      'renaissance': 'Renaissance',
      'enlightenment': 'Enlightenment',
      'modern': 'Modern',
      'contemporary': 'Contemporary'
    };
    const eraYears = {
      'roots': '3000 BCE - 500 BCE',
      'classical': '800 BCE - 300 BCE',
      'roman': '300 BCE - 500 CE',
      'medieval': '500 CE - 1400 CE',
      'renaissance': '1400 CE - 1600 CE',
      'enlightenment': '1600 CE - 1800 CE',
      'modern': '1800 CE - 1950 CE',
      'contemporary': '1950 CE - Present'
    };
    let currentY = startY;
    
    eraOrder.forEach((era, eraIndex) => {
      const eraY = currentY; // Era marker position on timeline
      
      // Add extra spacing between Modern and Contemporary for better vertical branching
      let spacingForThisEra = eraSpacing;
      if (era === 'modern' && eraIndex < eraOrder.length - 1) {
        spacingForThisEra = 1800; // Much more space for Modern era
      }
      
      const nextEraY = eraIndex < eraOrder.length - 1 
        ? currentY + spacingForThisEra 
        : currentY + eraSpacing;
      const eraHeight = nextEraY - eraY; // Height available for this era
      const bounds = eraBounds[era];
      
      let eraNodes = nodesByEra[era] || [];
      if (eraNodes.length === 0) {
        currentY = nextEraY;
        return;
      }
      
      // Create ERA MARKER NODE - prominent on timeline
      const eraMarkerNode = {
        id: `era_marker_${era}`,
        name: eraLabels[era] || era,
        period: eraYears[era] || '',
        isEraMarker: true,
        era: era,
        x: timelineX,
        y: eraY,
        color: eraColors[era] || '#6b7280',
        size: 50,
        fx: timelineX,
        fy: eraY
      };
      graphNodes.push(eraMarkerNode);
      
      // Track era position
      eraPositions[era] = {
        y: eraY,
        label: eraLabels[era] || era,
        year: eraYears[era] || '',
        color: eraColors[era] || '#6b7280'
      };
      
      // Sort all nodes chronologically
      eraNodes = eraNodes.sort((a, b) => {
        const yearA = extractYear(a.period);
        const yearB = extractYear(b.period);
        return yearA - yearB;
      });
      
      // Separate schools/movements from thinkers
      const schoolMovementNodes = eraNodes.filter(n => n.isSchool || n.isMovement);
      const thinkerNodes = eraNodes.filter(n => !n.isSchool && !n.isMovement);
      
      const groups = new Map();
      const individualNodes = [];

      // Create groups for each school/movement
      schoolMovementNodes.forEach(schoolNode => {
        groups.set(schoolNode.id, {
          schoolNode: schoolNode,
          thinkers: []
        });
      });
      
      // Assign thinkers to their schools/movements
      thinkerNodes.forEach(thinker => {
        let assigned = false;
        
        if (thinker.school) {
          const schoolId = typeof thinker.school === 'string' ? thinker.school : thinker.school.id;
          if (groups.has(schoolId)) {
            groups.get(schoolId).thinkers.push(thinker);
            assigned = true;
          }
        }
        
        if (!assigned && thinker.movement) {
          const movementId = typeof thinker.movement === 'string' ? thinker.movement : thinker.movement.id;
          if (groups.has(movementId)) {
            groups.get(movementId).thinkers.push(thinker);
            assigned = true;
          }
        }
        
        if (!assigned) {
          individualNodes.push(thinker);
        }
      });
      
      // Sort groups chronologically by their school/movement date
      const sortedGroups = Array.from(groups.values()).sort((a, b) => {
        const yearA = extractYear(a.schoolNode.period);
        const yearB = extractYear(b.schoolNode.period);
        return yearA - yearB;
      });
      
      // Sort thinkers within each group chronologically
      sortedGroups.forEach(group => {
        group.thinkers.sort((a, b) => {
          const yearA = extractYear(a.period);
          const yearB = extractYear(b.period);
          return yearA - yearB;
        });
      });
      
      // Function to map a year to Y position within this era - ensures nodes are below era marker
      const mapYearToY = (year) => {
        if (!bounds) return eraY + eraHeight / 2;
        
        // Clamp year to era bounds
        const clampedYear = Math.max(bounds.start, Math.min(bounds.end, year));
        const eraTimeSpan = bounds.end - bounds.start;
        const relativePosition = eraTimeSpan > 0 ? (clampedYear - bounds.start) / eraTimeSpan : 0.5;
        
        // Map to the space BELOW era marker (with padding)
        // For Modern era, use more of the extended vertical space
        const padding = era === 'modern' ? 200 : 150; // More padding to prevent collisions
        const minY = eraY + padding; // Minimum Y (below era marker)
        const maxY = nextEraY - padding; // Maximum Y (before next era)
        return minY + (relativePosition * (maxY - minY));
      };
      
      // Position schools/movements VERTICALLY - minimal horizontal spread
      // Schools branch vertically from era marker, positioned chronologically
      const horizontalOffset = 250; // Small horizontal offset from timeline
      const minVerticalSpacing = 80; // Minimum vertical spacing between schools (larger than thinkers)
      const usedSchoolYPositions = new Set();
      
      let maxY = eraY;
      
      sortedGroups.forEach((group, groupIndex) => {
        const schoolYear = extractYear(group.schoolNode.period);
        // Position school chronologically (vertically)
        let schoolY = mapYearToY(schoolYear);
        
        // Ensure school is never above the era marker
        schoolY = Math.max(eraY + 100, schoolY);
        
        // Ensure minimum spacing from other schools
        let adjustedSchoolY = schoolY;
        let attempts = 0;
        while (usedSchoolYPositions.has(Math.round(adjustedSchoolY / minVerticalSpacing) * minVerticalSpacing) && attempts < 100) {
          adjustedSchoolY += minVerticalSpacing;
          attempts++;
        }
        usedSchoolYPositions.add(Math.round(adjustedSchoolY / minVerticalSpacing) * minVerticalSpacing);
        const finalSchoolY = adjustedSchoolY;
        
        // Alternate schools left and right of timeline for minimal width
        const side = groupIndex % 2 === 0 ? 1 : -1; // Alternate left/right
        const schoolX = timelineX + (side * horizontalOffset);
        
        // SCHOOL/MOVEMENT NODE - branches vertically from era, minimal horizontal spread
        graphNodes.push({
          ...group.schoolNode,
          name: group.schoolNode.name || 'Unknown',
          x: schoolX,
          y: finalSchoolY,
          color: group.schoolNode.era && eraColors[group.schoolNode.era] ? eraColors[group.schoolNode.era] : (group.schoolNode.isSchool ? '#9333ea' : '#dc2626'),
          size: 45,
          fx: schoolX,
          fy: finalSchoolY,
          isHub: true,
          eraMarkerId: eraMarkerNode.id
        });
        
        // Position thinkers VERTICALLY from their school - minimal horizontal spread
        // Track Y positions to ensure minimum spacing
        const usedYPositions = new Set();
        const minThinkerVerticalSpacing = 60; // Minimum vertical spacing between nodes
        
        group.thinkers.forEach((thinker, thinkerIndex) => {
          const thinkerYear = extractYear(thinker.period);
          // Position thinker chronologically (vertically)
          let thinkerY = mapYearToY(thinkerYear);
          
          // Ensure minimum spacing from other nodes
          let adjustedY = thinkerY;
          let attempts = 0;
          while (usedYPositions.has(Math.round(adjustedY / minThinkerVerticalSpacing) * minThinkerVerticalSpacing) && attempts < 100) {
            adjustedY += minThinkerVerticalSpacing;
            attempts++;
          }
          usedYPositions.add(Math.round(adjustedY / minThinkerVerticalSpacing) * minThinkerVerticalSpacing);
          thinkerY = adjustedY;
          
          // Thinkers stay close to their school horizontally, just slight offset
          const thinkerOffset = 180; // Small horizontal offset from school
          const thinkerSide = thinkerIndex % 2 === 0 ? 1 : -1; // Alternate around school
          const thinkerX = schoolX + (thinkerSide * thinkerOffset);
          
          graphNodes.push({
            ...thinker,
            name: thinker.name || 'Unknown',
            x: thinkerX,
            y: thinkerY,
            color: thinker.era && eraColors[thinker.era] ? eraColors[thinker.era] : '#6b7280',
            size: 20,
            fx: thinkerX,
            fy: thinkerY,
            hubId: group.schoolNode.id,
            schoolX: schoolX,
            schoolY: finalSchoolY
          });
          
          maxY = Math.max(maxY, thinkerY);
        });
        
        maxY = Math.max(maxY, finalSchoolY);
      });
      
      // Position individual nodes (not in schools/movements) VERTICALLY - minimal horizontal spread
      if (individualNodes.length > 0) {
        individualNodes.sort((a, b) => {
          const yearA = extractYear(a.period);
          const yearB = extractYear(b.period);
          return yearA - yearB;
        });
        
        const individualOffset = 200; // Small horizontal offset from timeline
        const minIndividualSpacing = 60; // Minimum vertical spacing for individual nodes
        const usedIndividualYPositions = new Set();
        
        individualNodes.forEach((node, nodeIndex) => {
          const nodeYear = extractYear(node.period);
          // Position chronologically (vertically)
          let nodeY = mapYearToY(nodeYear);
          
          // Ensure minimum spacing from other nodes
          let adjustedY = nodeY;
          let attempts = 0;
          while (usedIndividualYPositions.has(Math.round(adjustedY / minIndividualSpacing) * minIndividualSpacing) && attempts < 100) {
            adjustedY += minIndividualSpacing;
            attempts++;
          }
          usedIndividualYPositions.add(Math.round(adjustedY / minIndividualSpacing) * minIndividualSpacing);
          nodeY = adjustedY;
          
          // Alternate left and right of timeline for minimal width
          const side = nodeIndex % 2 === 0 ? 1 : -1;
          const nodeX = timelineX + (side * individualOffset);
          
          graphNodes.push({
            ...node,
            name: node.name || 'Unknown',
            x: nodeX,
            y: nodeY,
            color: node.era && eraColors[node.era] ? eraColors[node.era] : '#6b7280',
            size: 20,
            fx: nodeX,
            fy: nodeY,
            eraMarkerId: eraMarkerNode.id
          });
          
          maxY = Math.max(maxY, nodeY);
        });
      }
      
      // Move to next era
      currentY = nextEraY;
    });
    
    // Handle nodes without era
    if (nodesByEra['other']) {
      nodesByEra['other'].forEach((node, index) => {
        const x = timelineX + (index % 10) * nodeSpacing;
        const y = currentY + Math.floor(index / 10) * nodeSpacing;
        
        graphNodes.push({
          ...node,
          name: node.name || 'Unknown',
          x,
          y,
          color: node.isSchool ? '#9333ea' : node.isMovement ? '#dc2626' : '#6b7280',
          size: 8,
          fx: x,
          fy: y
        });
      });
    }

    // Add century markers along the timeline
    const allEraMarkers = graphNodes.filter(n => n.isEraMarker).sort((a, b) => a.y - b.y);
    const firstEraY = allEraMarkers[0]?.y || startY;
    const lastEraY = allEraMarkers[allEraMarkers.length - 1]?.y || (startY + eraSpacing * 7);
    const totalTimelineHeight = lastEraY - firstEraY;
    
    // Calculate century markers - from earliest to latest
    const earliestYear = -3000; // Roots era start
    const latestYear = 2100; // Contemporary era end
    const centuryMarkers = [];
    
    // Add century markers every 500 years for BCE, every 200 years for CE
    for (let year = -3000; year <= 2100; year += (year < 0 ? 500 : 200)) {
      // Map year to Y position across entire timeline
      const totalTimeSpan = latestYear - earliestYear;
      const relativePosition = (year - earliestYear) / totalTimeSpan;
      const centuryY = firstEraY + (relativePosition * totalTimelineHeight);
      
      // Only add if within visible range
      if (centuryY >= firstEraY - 200 && centuryY <= lastEraY + 200) {
        const centuryLabel = year < 0 ? `${Math.abs(year)} BCE` : `${year} CE`;
        centuryMarkers.push({
          id: `century_${year}`,
          name: centuryLabel,
          isCenturyMarker: true,
          year: year,
          x: timelineX - 180, // Left of timeline axis
          y: centuryY,
          fx: timelineX - 180,
          fy: centuryY,
          color: '#64748b',
          size: 12 // Larger size for better visibility
        });
      }
    }
    
    graphNodes.push(...centuryMarkers);
    
    // Add timeline links between consecutive era markers
    const timelineLinks = [];
    for (let i = 0; i < allEraMarkers.length - 1; i++) {
      timelineLinks.push({
        source: allEraMarkers[i].id,
        target: allEraMarkers[i + 1].id,
        type: 'timeline',
        isTimeline: true
      });
    }
    
    // Add branch links: Era → Schools/Movements
    const branchLinks = [];
    graphNodes.forEach(node => {
      if (node.eraMarkerId) {
        branchLinks.push({
          source: node.eraMarkerId,
          target: node.id,
          type: 'era_branch',
          isEraBranch: true
        });
      }
      
      // Add branch links: School/Movement → Thinkers
      if (node.hubId) {
        branchLinks.push({
          source: node.hubId,
          target: node.id,
          type: 'school_branch',
          isSchoolBranch: true
        });
      }
    });
    
    // Enhance links to emphasize school/movement connections
    const enhancedLinks = [...links, ...timelineLinks, ...branchLinks].map(link => {
      let color = '#cbd5e1';
      let opacity = 0.15;
      let width = 1.0;
      
      // School/movement membership links - reduced prominence
      if (link.type === 'school_member') {
        color = '#a855f7';
        opacity = 0.4;
        width = 2.0;
      } else if (link.type === 'movement_member') {
        color = '#f87171';
        opacity = 0.4;
        width = 2.0;
      } 
      // Direct influence links - visible to show intersectionality
      else if (link.type === 'direct_influence') {
        color = '#64748b';
        opacity = 0.25; // Visible but subtle
        width = 1.2;
      }
      // Links to/from schools/movements - enhanced
      else if (link.type === 'school_influence' || link.type === 'movement_influence') {
        color = '#8b5cf6';
        opacity = 0.4;
        width = 2.0;
      }
      // Timeline links between eras - very prominent
      else if (link.isTimeline || link.type === 'timeline') {
        color = '#6366f1';
        opacity = 0.5;
        width = 10;
      }
      // Branch links from era to schools - visible but not too prominent
      else if (link.isEraBranch || link.type === 'era_branch') {
        color = '#8b5cf6';
        opacity = 0.35;
        width = 2.5;
      }
      // Branch links from schools to thinkers - more subtle
      else if (link.isSchoolBranch || link.type === 'school_branch') {
        color = '#a78bfa';
        opacity = 0.2;
        width = 1.5;
      }
      
      return {
        ...link,
        color,
        opacity,
        width
      };
    });
    
    const fullGraphData = {
      nodes: graphNodes,
      links: enhancedLinks
    };
    
    setGraphData(fullGraphData);
    applyFilters(fullGraphData, filters);
  }, [filters]);

  // Apply filters to graph data
  const applyFilters = useCallback((data, filterSettings) => {
    if (!filterSettings) {
      setFilteredGraphData(data);
      return;
    }

    const { eras = [], showSchools = true, showMovements = true, showThinkers = true } = filterSettings;
    const eraSet = new Set(eras);

    const filteredNodes = data.nodes.filter(node => {
      if (eras.length > 0 && node.era && !eraSet.has(node.era)) {
        return false;
      }
      if (node.isSchool && !showSchools) return false;
      if (node.isMovement && !showMovements) return false;
      if (!node.isSchool && !node.isMovement && !showThinkers) return false;
      return true;
    });

    const filteredNodeIds = new Set(filteredNodes.map(n => n.id));
    const filteredLinks = data.links.filter(link => {
      const sourceId = typeof link.source === 'object' ? link.source.id : link.source;
      const targetId = typeof link.target === 'object' ? link.target.id : link.target;
      return filteredNodeIds.has(sourceId) && filteredNodeIds.has(targetId);
    });

    setFilteredGraphData({
      nodes: filteredNodes,
      links: filteredLinks
    });
  }, []);

  useEffect(() => {
    if (graphData.nodes.length > 0) {
      applyFilters(graphData, filters);
      setTimeout(() => {
        if (graphRef.current) {
          const charge = graphRef.current.d3Force('charge');
          const link = graphRef.current.d3Force('link');
          const collision = graphRef.current.d3Force('collision');
          
          if (charge) charge.strength(-10000); // Even stronger repulsion to prevent collisions
          if (link) link.distance(400); // Reduced link distance
          // Dynamic collision radius based on node sizes - larger for bigger nodes
          if (collision) {
            collision.radius(d => {
              const nodeSize = d.size || 22;
              // Collision radius should be at least node size + padding
              // Use larger multiplier for bigger nodes to ensure proper spacing
              const multiplier = nodeSize > 40 ? 2.2 : nodeSize > 30 ? 2.0 : 1.8;
              return Math.max(nodeSize * multiplier, 60); // At least 60px spacing
            });
            collision.strength(0.8); // Strong collision force
          }
          
          // Auto-zoom to fit all nodes after layout - ensure nodes are visible
          setTimeout(() => {
            if (graphRef.current) {
              // First, ensure we can see the nodes
              const graphData = graphRef.current.graphData();
              if (graphData && graphData.nodes && graphData.nodes.length > 0) {
                // Calculate bounds
                let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
                graphData.nodes.forEach(node => {
                  if (node.x !== undefined && node.x !== null) {
                    minX = Math.min(minX, node.x);
                    maxX = Math.max(maxX, node.x);
                  }
                  if (node.y !== undefined && node.y !== null) {
                    minY = Math.min(minY, node.y);
                    maxY = Math.max(maxY, node.y);
                  }
                });
                
                // Center and zoom to fit
                const centerX = (minX + maxX) / 2;
                const centerY = (minY + maxY) / 2;
                
                graphRef.current.centerAt(centerX, centerY, 0);
                graphRef.current.zoomToFit(1000, 100); // Zoom to fit with 100px padding
              }
            }
          }, 2000); // Wait longer for layout to settle
        }
      }, 200);
    }
  }, [graphData, filters, applyFilters]);

  const handleNodeClick = useCallback((node) => {
    if (node.isEraLabel) return; // Don't trigger clicks on era labels
    onNodeClick(node);
  }, [onNodeClick]);

  const handleNodeHover = useCallback((node, prevNode) => {
    setHoverNode(node || null);
  }, []);

  const handleNodeDrag = useCallback((node) => {
    // Pin the dragged node to its current position to prevent it from being moved by forces
    if (node && node.x !== undefined && node.y !== undefined && !isNaN(node.x) && !isNaN(node.y)) {
      node.fx = node.x;
      node.fy = node.y;
    }
    draggedNodeRef.current = node;
    if (!isDragging) {
      setIsDragging(true);
    }
    // Reduce force strength during drag to prevent other nodes from moving too much
    if (graphRef.current) {
      const charge = graphRef.current.d3Force('charge');
      if (charge) charge.strength(-2000);
      const collision = graphRef.current.d3Force('collision');
      if (collision) {
        collision.radius(d => {
          const nodeSize = d.size || 22;
          return Math.max(nodeSize * 2.0, 60); // Larger radius during drag
        });
      }
    }
  }, [isDragging]);

  const handleNodeDragEnd = useCallback((node) => {
    // Keep the node pinned at its final position briefly
    if (node.x !== undefined && node.y !== undefined) {
      node.fx = node.x;
      node.fy = node.y;
    }
    draggedNodeRef.current = null;
    
    // Gradually release the drag state to allow force simulation to stabilize
    setTimeout(() => {
      setIsDragging(false);
      // Unpin the node after force simulation has stabilized
      setTimeout(() => {
        if (node && draggedNodeRef.current === null && node.fx !== undefined && node.fy !== undefined) {
          // Only unpin if we're not currently dragging
          node.fx = null;
          node.fy = null;
        }
      }, 300);
    }, 200);
  }, []);

  // Check if a node is in the highlighted path
  const isNodeInPath = useCallback((nodeId) => {
    return highlightedPath.length > 0 && highlightedPath.includes(nodeId);
  }, [highlightedPath]);

  // Check if a link is part of the highlighted path
  const isLinkInPath = useCallback((link) => {
    if (highlightedPath.length < 2) return false;
    const sourceId = typeof link.source === 'object' ? link.source.id : link.source;
    const targetId = typeof link.target === 'object' ? link.target.id : link.target;
    
    for (let i = 0; i < highlightedPath.length - 1; i++) {
      const fromId = highlightedPath[i];
      const toId = highlightedPath[i + 1];
      if ((sourceId === fromId && targetId === toId) || (sourceId === toId && targetId === fromId)) {
        return true;
      }
    }
    return false;
  }, [highlightedPath]);

  // Get connected node IDs for hover highlighting
  const getConnectedNodeIds = useCallback((nodeId) => {
    if (!graphData.links) return new Set();
    const connected = new Set([nodeId]);
    graphData.links.forEach(link => {
      const sourceId = typeof link.source === 'object' ? link.source.id : link.source;
      const targetId = typeof link.target === 'object' ? link.target.id : link.target;
      if (sourceId === nodeId) connected.add(targetId);
      if (targetId === nodeId) connected.add(sourceId);
    });
    return connected;
  }, [graphData]);

  // Check if link should be visible (progressive disclosure)
  const isLinkVisible = useCallback((link) => {
    // Always show timeline and branch links (they show the structure)
    if (link.isTimeline || link.type === 'timeline') return true;
    if (link.isEraBranch || link.type === 'era_branch') return true;
    if (link.isSchoolBranch || link.type === 'school_branch') return true;
    
    // Always show all links - keep influence links visible
    if (showAllLinks) return true;
    
    const sourceId = typeof link.source === 'object' ? link.source.id : link.source;
    const targetId = typeof link.target === 'object' ? link.target.id : link.target;
    
    // Always show links connected to selected node
    if (selectedNodeId) {
      const connectedIds = getConnectedNodeIds(selectedNodeId);
      if (connectedIds.has(sourceId) || connectedIds.has(targetId)) {
        return true;
      }
    }
    
    // Show links connected to hovered node
    if (hoverNode) {
      const connectedIds = getConnectedNodeIds(hoverNode.id);
      if (connectedIds.has(sourceId) || connectedIds.has(targetId)) {
        return true;
      }
    }
    
    // Show influence links by default to demonstrate intersectionality
    if (link.type === 'direct_influence' || link.type === 'school_influence' || link.type === 'movement_influence') {
      return true;
    }
    
    // Show membership links
    if (link.type === 'school_member' || link.type === 'movement_member') {
      return true;
    }
    
    return false;
  }, [showAllLinks, selectedNodeId, hoverNode, getConnectedNodeIds]);

  // Expose graph ref to parent
  React.useImperativeHandle(ref, () => ({
    graphData: () => filteredGraphData.nodes.length > 0 ? filteredGraphData : graphData,
    d3Force: (name) => graphRef.current?.d3Force(name),
    zoomToFit: (duration = 1000) => graphRef.current?.zoomToFit(duration),
    centerAt: (x, y, duration = 1000) => graphRef.current?.centerAt(x, y, duration)
  }), [filteredGraphData, graphData]);

  return (
    <div className="w-full h-full border-2 border-gray-200 rounded-xl overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50 relative shadow-inner" style={{
      backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(148, 163, 184, 0.15) 1px, transparent 0)',
      backgroundSize: '40px 40px'
    }}>
      {/* Visual Controls - Enhanced design */}
      <div className="absolute top-4 right-4 z-50 bg-white/98 backdrop-blur-md rounded-xl shadow-xl p-4 border border-gray-200/50">
        <div className="flex flex-col gap-3 text-sm">
          <label className="flex items-center gap-2.5 cursor-pointer text-gray-800 hover:text-gray-900 transition-colors">
            <input
              type="checkbox"
              checked={showAllLinks}
              onChange={(e) => setShowAllLinks(e.target.checked)}
              className="w-4 h-4 accent-indigo-600 rounded cursor-pointer"
            />
            <span className="font-medium">Show All Links</span>
          </label>
          <label className="flex items-center gap-2.5 cursor-pointer text-gray-800 hover:text-gray-900 transition-colors">
            <input
              type="checkbox"
              checked={showAllLabels}
              onChange={(e) => setShowAllLabels(e.target.checked)}
              className="w-4 h-4 accent-indigo-600 rounded cursor-pointer"
            />
            <span className="font-medium">Show All Labels</span>
          </label>
        </div>
      </div>


      <ForceGraph2D
        ref={graphRef}
        graphData={filteredGraphData.nodes.length > 0 ? filteredGraphData : graphData}
        nodeLabel={(node) => {
          // Only return label if node has a name and is not an era marker
          if (!node || !node.name || node.isEraMarker) return null;
          return `${node.name}\n${node.period || ''}`;
        }}
        nodeColor={node => {
          // Highlight nodes in path first (highest priority)
          if (isNodeInPath(node.id)) {
            const pathIndex = highlightedPath.indexOf(node.id);
            if (pathIndex === 0) return '#3b82f6'; // Blue for start
            if (pathIndex === highlightedPath.length - 1) return '#10b981'; // Green for end
            return '#f59e0b'; // Orange for intermediate nodes
          }
          
          if (selectedNodeId === node.id) return '#ef4444';
          if (hoverNode && node.id === hoverNode.id) return node.color;
          
          // Fade non-connected nodes when something is selected/hovered (but not when path is highlighted)
          if ((selectedNodeId || hoverNode) && highlightedPath.length === 0) {
            const activeNodeId = selectedNodeId || hoverNode.id;
            const connectedIds = getConnectedNodeIds(activeNodeId);
            if (!connectedIds.has(node.id) && node.id !== activeNodeId) {
              const hex = node.color.replace('#', '');
              const r = parseInt(hex.substr(0, 2), 16);
              const g = parseInt(hex.substr(2, 2), 16);
              const b = parseInt(hex.substr(4, 2), 16);
              return `rgba(${r}, ${g}, ${b}, 0.15)`;
            }
          }
          
          // Fade nodes not in path when path is highlighted
          if (highlightedPath.length > 0 && !isNodeInPath(node.id)) {
            const hex = node.color.replace('#', '');
            const r = parseInt(hex.substr(0, 2), 16);
            const g = parseInt(hex.substr(2, 2), 16);
            const b = parseInt(hex.substr(4, 2), 16);
            return `rgba(${r}, ${g}, ${b}, 0.25)`;
          }
          
          // Enhanced color with slight gradient effect
          return node.color;
        }}
        nodeVal={(node, globalScale) => {
          // Base sizes that will be scaled by zoom level
          // Higher globalScale (zoomed in) = smaller nodes, lower globalScale (zoomed out) = larger nodes
          const scaleFactor = Math.max(0.3, Math.min(1.5, 1 / globalScale)); // Scale factor based on zoom
          
          let baseSize;
          
          // Era markers are largest
          if (node.isEraMarker) {
            baseSize = 60;
          }
          // Schools/movements (hubs) are very large
          else if (node.isHub || node.isSchool || node.isMovement) {
            if (selectedNodeId === node.id) {
              const pulseSize = Math.sin(pulsePhase) * 6;
              baseSize = 55 + pulseSize;
            } else if (hoverNode && node.id === hoverNode.id) {
              baseSize = 52;
            } else {
              baseSize = 50;
            }
          }
          // Path nodes
          else if (isNodeInPath(node.id)) {
            const pathIndex = highlightedPath.indexOf(node.id);
            baseSize = (pathIndex === 0 || pathIndex === highlightedPath.length - 1) ? 35 : 32;
          }
          // Selected/hovered nodes
          else if (selectedNodeId === node.id) {
            const pulseSize = Math.sin(pulsePhase) * 3;
            baseSize = 28 + pulseSize;
          } else if (hoverNode && node.id === hoverNode.id) {
            baseSize = 26;
          }
          // Nodes with notes
          else if (notes[node.id]) {
            baseSize = 24;
          }
          // Default size for thinkers
          else {
            baseSize = 22;
          }
          
          // Apply zoom-based scaling
          return baseSize * scaleFactor;
        }}
        linkColor={link => {
          if (!isLinkVisible(link)) return 'transparent';
          
          // Highlight links in path first (highest priority)
          if (isLinkInPath(link)) {
            return '#f59e0b'; // Orange for path links
          }
          
          // Highlight links connected to hovered node: red for "influences" (outgoing), blue for "influenced by" (incoming)
          if (hoverNode && highlightedPath.length === 0) {
            const linkSourceId = typeof link.source === 'object' ? link.source.id : link.source;
            const linkTargetId = typeof link.target === 'object' ? link.target.id : link.target;
            const hoverNodeId = hoverNode.id;
            
            // If link is outgoing from hovered node (influences), highlight in red
            if (linkSourceId === hoverNodeId) {
              return '#ef4444'; // Red color for "influences" (outgoing links)
            }
            // If link is incoming to hovered node (influenced by), highlight in blue
            if (linkTargetId === hoverNodeId) {
              return '#3b82f6'; // Blue color for "influenced by" (incoming links)
            }
          }
          
          // Also highlight hovered link
          if (hoverLink) {
            const linkSourceId = typeof link.source === 'object' ? link.source.id : link.source;
            const linkTargetId = typeof link.target === 'object' ? link.target.id : link.target;
            const hoverSourceId = typeof hoverLink.source === 'object' ? hoverLink.source.id : hoverLink.source;
            const hoverTargetId = typeof hoverLink.target === 'object' ? hoverLink.target.id : hoverLink.target;
            if (linkSourceId === hoverSourceId && linkTargetId === hoverTargetId) {
              return '#3b82f6';
            }
          }
          
          // Fade links not in path when path is highlighted
          if (highlightedPath.length > 0) {
            return 'rgba(148, 163, 184, 0.15)';
          }
          
          // Enhanced default link colors with better contrast
          if (link.type === 'school_member') {
            return '#a855f7'; // Brighter purple
          } else if (link.type === 'movement_member') {
            return '#f87171'; // Softer red
          } else if (link.type === 'direct_influence') {
            return '#64748b'; // Better gray
          }
          
          return link.color || '#cbd5e1'; // Lighter, more visible gray
        }}
        linkOpacity={link => {
          if (!isLinkVisible(link)) return 0;
          
          // Make links more opaque when connected to hovered node (red highlight)
          if (hoverNode) {
            const linkSourceId = typeof link.source === 'object' ? link.source.id : link.source;
            const linkTargetId = typeof link.target === 'object' ? link.target.id : link.target;
            const hoverNodeId = hoverNode.id;
            
            if (linkSourceId === hoverNodeId || linkTargetId === hoverNodeId) {
              return 0.95; // High opacity for highlighted links
            }
          }
          
          // Highlight links connected to selected node
          const activeNodeId = selectedNodeId || (hoverNode ? hoverNode.id : null);
          if (activeNodeId && !hoverNode) {
            const sourceId = typeof link.source === 'object' ? link.source.id : link.source;
            const targetId = typeof link.target === 'object' ? link.target.id : link.target;
            const connectedIds = getConnectedNodeIds(activeNodeId);
            if (connectedIds.has(sourceId) || connectedIds.has(targetId)) {
              return 0.7;
            }
          }
          
          // Enhanced default opacity for better visibility
          if (link.type === 'school_member' || link.type === 'movement_member') {
            return 0.35;
          } else if (link.type === 'direct_influence') {
            return 0.25;
          }
          
          return link.opacity || 0.2; // Increased from 0.1 for better visibility
        }}
        linkWidth={link => {
          if (!isLinkVisible(link)) return 0;
          
          // Make path links thicker
          if (isLinkInPath(link)) {
            return 4; // Thick for path links
          }
          
          // Make links thicker when connected to hovered node (red highlight)
          if (hoverNode && highlightedPath.length === 0) {
            const linkSourceId = typeof link.source === 'object' ? link.source.id : link.source;
            const linkTargetId = typeof link.target === 'object' ? link.target.id : link.target;
            const hoverNodeId = hoverNode.id;
            
            if (linkSourceId === hoverNodeId || linkTargetId === hoverNodeId) {
              return 3; // Thicker red links
            }
          }
          
          const activeNodeId = selectedNodeId || (hoverNode ? hoverNode.id : null);
          if (activeNodeId && !hoverNode && highlightedPath.length === 0) {
            const sourceId = typeof link.source === 'object' ? link.source.id : link.source;
            const targetId = typeof link.target === 'object' ? link.target.id : link.target;
            const connectedIds = getConnectedNodeIds(activeNodeId);
            if (connectedIds.has(sourceId) || connectedIds.has(targetId)) {
              return (link.width || 0.5) * 2;
            }
          }
          
          // Use strength for link width (1-5 scale, map to 1-4 pixels)
          if (link.strength) {
            return Math.max(1, link.strength * 0.8); // 1-5 strength maps to ~0.8-4px
          }
          
          // Default link width - make them thicker
          return (link.width || 1.5);
        }}
        linkCurvature={0.15}
        linkDirectionalArrowLength={link => (link.isTimeline || link.isEraBranch || link.isSchoolBranch) ? 0 : 10}
        linkDirectionalArrowRelPos={1}
        linkDirectionalArrowWidth={4}
        linkDirectionalArrowColor={link => {
          // No arrows for timeline and branch links (they're structural)
          if (link.isTimeline || link.isEraBranch || link.isSchoolBranch) return 'transparent';
          // Make arrows red for "influences" (outgoing), blue for "influenced by" (incoming)
          if (hoverNode && highlightedPath.length === 0) {
            const linkSourceId = typeof link.source === 'object' ? link.source.id : link.source;
            const linkTargetId = typeof link.target === 'object' ? link.target.id : link.target;
            const hoverNodeId = hoverNode.id;
            
            // Outgoing link (influences) - red arrow
            if (linkSourceId === hoverNodeId) {
              return '#ef4444'; // Red for "influences"
            }
            // Incoming link (influenced by) - blue arrow
            if (linkTargetId === hoverNodeId) {
              return '#3b82f6'; // Blue for "influenced by"
            }
          }
          
          // Default arrow colors based on link type when not hovering
          if (link.type) {
            if (link.type === 'school_member' || link.type === 'movement_member') {
              return '#9333ea'; // Purple for membership
            }
            if (link.type.includes('influence')) {
              return '#3b82f6'; // Blue for influence
            }
          }
          return '#9ca3af';
        }}
        linkLabel={link => {
          // Show relationship type labels
          if (link.type) {
            const typeLabels = {
              'direct_influence': '→ Influences',
              'influence_to_school': '→ Influences School',
              'influence_to_movement': '→ Influences Movement',
              'school_influence': 'School → Influences',
              'movement_influence': 'Movement → Influences',
              'school_member': 'Member of',
              'movement_member': 'Member of'
            };
            return typeLabels[link.type] || link.type;
          }
          
          // Show direction labels when hovering over a node
          if (hoverNode) {
            const linkSourceId = typeof link.source === 'object' ? link.source.id : link.source;
            const linkTargetId = typeof link.target === 'object' ? link.target.id : link.target;
            const hoverNodeId = hoverNode.id;
            
            if (linkSourceId === hoverNodeId) {
              return '→ Influences';
            } else if (linkTargetId === hoverNodeId) {
              return '← Influenced By';
            }
          }
          return null;
        }}
        onNodeClick={(node) => {
          // Don't allow clicking on era markers or century markers (they're just visual markers)
          if (node.isEraMarker || node.isCenturyMarker) return;
          handleNodeClick(node);
        }}
        onNodeHover={handleNodeHover}
        onNodeDrag={handleNodeDrag}
        onNodeDragEnd={handleNodeDragEnd}
        onLinkHover={setHoverLink}
        linkCanvasObjectMode={() => 'before'}
        linkCanvasObject={(link, ctx, globalScale) => {
          const source = typeof link.source === 'object' ? link.source : (graphData.nodes.find(n => n.id === link.source) || filteredGraphData.nodes.find(n => n.id === link.source));
          const target = typeof link.target === 'object' ? link.target : (graphData.nodes.find(n => n.id === link.target) || filteredGraphData.nodes.find(n => n.id === link.target));
          
          if (!source || !target) return;
          
          // Draw timeline connections between era markers
          if (link.isTimeline && source.isEraMarker && target.isEraMarker) {
            ctx.save();
            const gradient = ctx.createLinearGradient(source.x, source.y, target.x, target.y);
            gradient.addColorStop(0, source.color + '80');
            gradient.addColorStop(0.5, '#6366f1' + '90');
            gradient.addColorStop(1, target.color + '80');
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 12;
            ctx.shadowBlur = 25;
            ctx.shadowColor = 'rgba(99, 102, 241, 0.5)';
            ctx.setLineDash([50, 25]);
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(source.x, source.y);
            ctx.lineTo(target.x, target.y);
            ctx.stroke();
            ctx.restore();
          }
          
          // Draw branch connections: Era → School/Movement
          if (source.isEraMarker && (target.isHub || target.isSchool || target.isMovement)) {
            ctx.save();
            const gradient = ctx.createLinearGradient(source.x, source.y, target.x, target.y);
            gradient.addColorStop(0, source.color + '60');
            gradient.addColorStop(1, target.color + '80');
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 4;
            ctx.shadowBlur = 10;
            ctx.shadowColor = target.color + '40';
            ctx.setLineDash([15, 8]);
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(source.x, source.y);
            ctx.lineTo(target.x, target.y);
            ctx.stroke();
            ctx.restore();
          }
          
          // Draw branch connections: School/Movement → Thinker
          if ((source.isHub || source.isSchool || source.isMovement) && 
              !target.isEraMarker && !target.isHub && !target.isSchool && !target.isMovement) {
            ctx.save();
            const gradient = ctx.createLinearGradient(source.x, source.y, target.x, target.y);
            gradient.addColorStop(0, source.color + '70');
            gradient.addColorStop(1, target.color + '60');
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 2.5;
            ctx.shadowBlur = 6;
            ctx.shadowColor = source.color + '30';
            ctx.setLineDash([10, 5]);
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(source.x, source.y);
            ctx.lineTo(target.x, target.y);
            ctx.stroke();
            ctx.restore();
          }
        }}
        nodeCanvasObjectMode={() => 'after'}
        nodeCanvasObject={(node, ctx, globalScale) => {
          // Use the actual rendered size from nodeVal (which already accounts for zoom)
          const nodeSize = node.__size || 22;
          // Additional scaling for better visibility when zoomed in
          const zoomScale = Math.max(0.4, Math.min(1.2, 1 / globalScale));
          const effectiveNodeSize = nodeSize * zoomScale;
          
          const isHovered = hoverNode && node.id === hoverNode.id;
          const isSelected = selectedNodeId === node.id;
          const isInPath = isNodeInPath(node.id);
          const isEraMarker = node.isEraMarker;
          const isCenturyMarker = node.isCenturyMarker;
          const isHub = node.isHub || node.isSchool || node.isMovement;
          
          // Render century markers - larger and more visible
          if (isCenturyMarker) {
            ctx.save();
            
            // Draw longer tick mark on timeline
            ctx.strokeStyle = '#64748b';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(node.x + 30, node.y);
            ctx.lineTo(node.x + 50, node.y);
            ctx.stroke();
            
            // Draw century label with better styling
            const fontSize = 14;
            ctx.font = `600 ${fontSize}px -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif`;
            
            // Add subtle background for better readability
            const textMetrics = ctx.measureText(node.name);
            const textWidth = textMetrics.width;
            const textHeight = fontSize;
            const padding = 6;
            
            ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
            ctx.strokeStyle = 'rgba(100, 116, 139, 0.3)';
            ctx.lineWidth = 1;
            const bgX = node.x - textWidth - padding - 10;
            const bgY = node.y - textHeight / 2 - padding;
            const bgWidth = textWidth + padding * 2;
            const bgHeight = textHeight + padding * 2;
            
            ctx.fillRect(bgX, bgY, bgWidth, bgHeight);
            ctx.strokeRect(bgX, bgY, bgWidth, bgHeight);
            
            // Draw text
            ctx.fillStyle = '#475569';
            ctx.textAlign = 'right';
            ctx.textBaseline = 'middle';
            ctx.fillText(node.name, node.x - 10, node.y);
            
            ctx.restore();
            return; // Don't render as regular node
          }
          
          // Enhanced glow/shadow effects - especially for era markers and hubs
          ctx.save();
          if (isEraMarker) {
            // Era markers get the biggest glow
            const glowSize = 25 * zoomScale;
            const glowOpacity = 0.7;
            const gradient = ctx.createRadialGradient(
              node.x, node.y, effectiveNodeSize * 0.3,
              node.x, node.y, effectiveNodeSize + glowSize
            );
            gradient.addColorStop(0, node.color + Math.floor(glowOpacity * 255).toString(16).padStart(2, '0'));
            gradient.addColorStop(0.5, node.color + Math.floor(glowOpacity * 0.5 * 255).toString(16).padStart(2, '0'));
            gradient.addColorStop(1, node.color + '00');
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(node.x, node.y, effectiveNodeSize + glowSize, 0, 2 * Math.PI);
            ctx.fill();
          } else if (isHub) {
            // Hubs (schools/movements) get strong glow
            const glowSize = 18 * zoomScale;
            const glowOpacity = 0.6;
            const gradient = ctx.createRadialGradient(
              node.x, node.y, effectiveNodeSize * 0.4,
              node.x, node.y, effectiveNodeSize + glowSize
            );
            gradient.addColorStop(0, node.color + Math.floor(glowOpacity * 255).toString(16).padStart(2, '0'));
            gradient.addColorStop(0.5, node.color + Math.floor(glowOpacity * 0.5 * 255).toString(16).padStart(2, '0'));
            gradient.addColorStop(1, node.color + '00');
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(node.x, node.y, effectiveNodeSize + glowSize, 0, 2 * Math.PI);
            ctx.fill();
          } else if (isHovered || isSelected || isInPath) {
            const glowSize = (isSelected ? 12 : isInPath ? 10 : 6) * zoomScale;
            const glowOpacity = isSelected ? 0.5 : isInPath ? 0.4 : 0.3;
            
            // Create multi-stop gradient for smoother glow
            const gradient = ctx.createRadialGradient(
              node.x, node.y, effectiveNodeSize * 0.5,
              node.x, node.y, effectiveNodeSize + glowSize
            );
            gradient.addColorStop(0, node.color + Math.floor(glowOpacity * 255).toString(16).padStart(2, '0'));
            gradient.addColorStop(0.5, node.color + Math.floor(glowOpacity * 0.5 * 255).toString(16).padStart(2, '0'));
            gradient.addColorStop(1, node.color + '00');
            
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(node.x, node.y, effectiveNodeSize + glowSize, 0, 2 * Math.PI);
            ctx.fill();
          }
          ctx.restore();
          
          // Draw node with gradient fill for depth
          ctx.save();
          const nodeGradient = ctx.createRadialGradient(
            node.x - effectiveNodeSize * 0.3, node.y - effectiveNodeSize * 0.3, 0,
            node.x, node.y, effectiveNodeSize
          );
          
          // Parse color and create lighter/darker variants
          const hex = node.color.replace('#', '');
          const r = parseInt(hex.substr(0, 2), 16);
          const g = parseInt(hex.substr(2, 2), 16);
          const b = parseInt(hex.substr(4, 2), 16);
          
          // Lighter center, darker edges
          const lightR = Math.min(255, r + 40);
          const lightG = Math.min(255, g + 40);
          const lightB = Math.min(255, b + 40);
          const darkR = Math.max(0, r - 30);
          const darkG = Math.max(0, g - 30);
          const darkB = Math.max(0, b - 30);
          
          nodeGradient.addColorStop(0, `rgb(${lightR}, ${lightG}, ${lightB})`);
          nodeGradient.addColorStop(1, `rgb(${darkR}, ${darkG}, ${darkB})`);
          
          ctx.fillStyle = nodeGradient;
          ctx.beginPath();
          ctx.arc(node.x, node.y, effectiveNodeSize, 0, 2 * Math.PI);
          ctx.fill();
          ctx.restore();
          
          // Special rendering for era markers
          if (isEraMarker) {
            ctx.save();
            // Draw timeline line connection
            ctx.strokeStyle = node.color;
            ctx.lineWidth = 8 * zoomScale;
            ctx.shadowBlur = 10 * zoomScale;
            ctx.shadowColor = node.color + '80';
            ctx.beginPath();
            ctx.moveTo(node.x, node.y - effectiveNodeSize - 20 * zoomScale);
            ctx.lineTo(node.x, node.y + effectiveNodeSize + 20 * zoomScale);
            ctx.stroke();
            ctx.restore();
            
            // Draw era marker as a special shape (hexagon or star)
            ctx.save();
            const eraGradient = ctx.createRadialGradient(
              node.x, node.y, 0,
              node.x, node.y, effectiveNodeSize
            );
            eraGradient.addColorStop(0, node.color);
            eraGradient.addColorStop(1, node.color + 'CC');
            ctx.fillStyle = eraGradient;
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 5 * zoomScale;
            ctx.shadowBlur = 15 * zoomScale;
            ctx.shadowColor = node.color + 'AA';
            
            // Draw as hexagon for distinctiveness
            ctx.beginPath();
            for (let i = 0; i < 6; i++) {
              const angle = (Math.PI / 3) * i;
              const x = node.x + effectiveNodeSize * Math.cos(angle);
              const y = node.y + effectiveNodeSize * Math.sin(angle);
              if (i === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          } else {
            // Draw node border with enhanced styling for regular nodes
            ctx.save();
            ctx.strokeStyle = isHovered || isSelected ? '#ffffff' : isInPath ? '#ffffff' : isHub ? '#ffffff' : 'rgba(255, 255, 255, 0.8)';
            ctx.lineWidth = (isHub ? 5 : isSelected ? 4 : isHovered || isInPath ? 3 : 2.5) * zoomScale;
            ctx.shadowBlur = (isHub ? 15 : isSelected ? 12 : isHovered || isInPath ? 8 : 4) * zoomScale;
            ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
            ctx.beginPath();
            ctx.arc(node.x, node.y, effectiveNodeSize, 0, 2 * Math.PI);
            ctx.stroke();
            ctx.restore();
          }
          
          // Draw school/movement shape overlays with enhanced styling
          if (node.isSchool) {
            const size = effectiveNodeSize + 5 * zoomScale;
            ctx.save();
            
            // Enhanced glow for school nodes
            const schoolGlow = ctx.createRadialGradient(node.x, node.y, size, node.x, node.y, size + 8 * zoomScale);
            schoolGlow.addColorStop(0, 'rgba(147, 51, 234, 0.4)');
            schoolGlow.addColorStop(1, 'rgba(147, 51, 234, 0)');
            ctx.fillStyle = schoolGlow;
            ctx.beginPath();
            ctx.arc(node.x, node.y, size + 8 * zoomScale, 0, 2 * Math.PI);
            ctx.fill();
            
            // Diamond shape with gradient
            const schoolGradient = ctx.createLinearGradient(
              node.x, node.y - size,
              node.x, node.y + size
            );
            schoolGradient.addColorStop(0, 'rgba(168, 85, 247, 0.4)');
            schoolGradient.addColorStop(1, 'rgba(147, 51, 234, 0.5)');
            
            ctx.fillStyle = schoolGradient;
            ctx.strokeStyle = '#a855f7';
            ctx.lineWidth = 3.5 * zoomScale;
            ctx.shadowBlur = 8 * zoomScale;
            ctx.shadowColor = 'rgba(147, 51, 234, 0.6)';
            ctx.beginPath();
            ctx.moveTo(node.x, node.y - size);
            ctx.lineTo(node.x + size, node.y);
            ctx.lineTo(node.x, node.y + size);
            ctx.lineTo(node.x - size, node.y);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          }
          
          if (node.isMovement) {
            const size = effectiveNodeSize + 5 * zoomScale;
            ctx.save();
            
            // Enhanced glow for movement nodes
            const movementGlow = ctx.createRadialGradient(node.x, node.y, size, node.x, node.y, size + 8 * zoomScale);
            movementGlow.addColorStop(0, 'rgba(220, 38, 38, 0.4)');
            movementGlow.addColorStop(1, 'rgba(220, 38, 38, 0)');
            ctx.fillStyle = movementGlow;
            ctx.beginPath();
            ctx.arc(node.x, node.y, size + 8 * zoomScale, 0, 2 * Math.PI);
            ctx.fill();
            
            // Hexagon shape with gradient
            const movementGradient = ctx.createLinearGradient(
              node.x, node.y - size,
              node.x, node.y + size
            );
            movementGradient.addColorStop(0, 'rgba(248, 113, 113, 0.4)');
            movementGradient.addColorStop(1, 'rgba(220, 38, 38, 0.5)');
            
            ctx.fillStyle = movementGradient;
            ctx.strokeStyle = '#f87171';
            ctx.lineWidth = 3.5 * zoomScale;
            ctx.shadowBlur = 8 * zoomScale;
            ctx.shadowColor = 'rgba(220, 38, 38, 0.6)';
            ctx.beginPath();
            for (let i = 0; i < 6; i++) {
              const angle = (Math.PI / 3) * i;
              const x = node.x + size * Math.cos(angle);
              const y = node.y + size * Math.sin(angle);
              if (i === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          }
          
          // Always show labels for era markers and hubs
          // Skip century markers (already rendered)
          if (isCenturyMarker) return;
          
          const shouldShowLabel = isEraMarker || isHub || showAllLabels || 
                                  selectedNodeId === node.id || 
                                  (hoverNode && node.id === hoverNode.id) ||
                                  globalScale > 0.6;
          
          if (!shouldShowLabel) return;
          
          // Skip rendering if node doesn't have a name
          if (!node.name) return;
          
          const label = node.name || 'Unknown';
          const periodLabel = node.period || '';
          
          // Calculate font size - scale with zoom but keep readable
          // When zoomed in (high globalScale), use smaller font
          // When zoomed out (low globalScale), use larger font
          let baseFontSize = isEraMarker ? 20 : isHub ? 18 : 16;
          // Scale font size inversely with zoom - smaller when zoomed in
          const fontSize = Math.max(10, Math.min(24, baseFontSize / Math.max(globalScale, 0.5)));
          
          // Measure text width for background
          ctx.save();
          ctx.font = `600 ${fontSize}px -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif`;
          const textMetrics = ctx.measureText(label);
          const textWidth = textMetrics.width;
          const textHeight = fontSize;
          
          // Calculate label position - special positioning for era markers
          const labelY = isEraMarker ? node.y + effectiveNodeSize + 35 * zoomScale : node.y + effectiveNodeSize + 20 * zoomScale;
          const labelX = node.x;
          
          // Measure period text if it exists
          let periodTextWidth = 0;
          if (periodLabel && isEraMarker) {
            ctx.save();
            ctx.font = `500 ${fontSize * 0.7}px -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif`;
            periodTextWidth = ctx.measureText(periodLabel).width;
            ctx.restore();
          }
          
          // Draw label background for readability with enhanced styling
          const padding = isEraMarker ? 14 : isHub ? 12 : 10;
          const bgWidth = Math.max(textWidth, periodTextWidth) + padding * 2;
          const bgHeight = (periodLabel && isEraMarker ? textHeight * 1.8 : textHeight) + padding * 2;
          const bgX = labelX - bgWidth / 2;
          const bgY = labelY - textHeight / 2 - padding;
          
          // Enhanced background with gradient and shadow
          ctx.save();
          ctx.shadowBlur = isEraMarker ? 12 : isHub ? 10 : 8;
          ctx.shadowColor = isEraMarker ? node.color + '40' : 'rgba(0, 0, 0, 0.15)';
          ctx.shadowOffsetX = 0;
          ctx.shadowOffsetY = 2;
          
          // Create gradient background - special for era markers
          const bgGradient = ctx.createLinearGradient(bgX, bgY, bgX, bgY + bgHeight);
          if (isEraMarker) {
            bgGradient.addColorStop(0, node.color + 'F0');
            bgGradient.addColorStop(1, node.color + 'E0');
          } else if (isHub) {
            bgGradient.addColorStop(0, 'rgba(255, 255, 255, 0.98)');
            bgGradient.addColorStop(1, 'rgba(248, 250, 252, 0.98)');
          } else if (isSelected || isHovered) {
            bgGradient.addColorStop(0, 'rgba(255, 255, 255, 0.98)');
            bgGradient.addColorStop(1, 'rgba(248, 250, 252, 0.98)');
          } else {
            bgGradient.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
            bgGradient.addColorStop(1, 'rgba(248, 250, 252, 0.92)');
          }
          
          ctx.fillStyle = bgGradient;
          ctx.strokeStyle = isEraMarker 
            ? '#ffffff'
            : isSelected || isHovered || isHub
            ? 'rgba(99, 102, 241, 0.4)'
            : 'rgba(0, 0, 0, 0.12)';
          ctx.lineWidth = isEraMarker ? 3 : isHub ? 2 : isSelected || isHovered ? 1.5 : 1;
          
          // Rounded rectangle background with larger radius
          const cornerRadius = isEraMarker ? 10 : isHub ? 8 : 6;
          ctx.beginPath();
          ctx.moveTo(bgX + cornerRadius, bgY);
          ctx.lineTo(bgX + bgWidth - cornerRadius, bgY);
          ctx.quadraticCurveTo(bgX + bgWidth, bgY, bgX + bgWidth, bgY + cornerRadius);
          ctx.lineTo(bgX + bgWidth, bgY + bgHeight - cornerRadius);
          ctx.quadraticCurveTo(bgX + bgWidth, bgY + bgHeight, bgX + bgWidth - cornerRadius, bgY + bgHeight);
          ctx.lineTo(bgX + cornerRadius, bgY + bgHeight);
          ctx.quadraticCurveTo(bgX, bgY + bgHeight, bgX, bgY + bgHeight - cornerRadius);
          ctx.lineTo(bgX, bgY + cornerRadius);
          ctx.quadraticCurveTo(bgX, bgY, bgX + cornerRadius, bgY);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();
          
          // Draw text with enhanced styling
          ctx.save();
          ctx.fillStyle = isEraMarker ? '#ffffff' : isSelected || isHovered ? '#1e293b' : '#334155';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.shadowBlur = isEraMarker ? 2 : 0;
          ctx.shadowColor = isEraMarker ? 'rgba(0, 0, 0, 0.3)' : 'transparent';
          ctx.fillText(label, labelX, labelY - (periodLabel && isEraMarker ? fontSize * 0.3 : 0));
          
          // Draw period label for era markers
          if (periodLabel && isEraMarker) {
            ctx.font = `500 ${fontSize * 0.7}px -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif`;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
            ctx.fillText(periodLabel, labelX, labelY + fontSize * 0.5);
          }
          ctx.restore();
          
          ctx.restore();
          
          // Draw note indicator if node has notes with enhanced styling
          if (notes[node.id]) {
            ctx.save();
            const noteX = node.x + effectiveNodeSize * 0.7;
            const noteY = node.y - effectiveNodeSize * 0.7;
            const noteRadius = 8 * zoomScale;
            
            // Enhanced glow effect
            const noteGradient = ctx.createRadialGradient(noteX, noteY, 0, noteX, noteY, noteRadius + 4);
            noteGradient.addColorStop(0, 'rgba(251, 191, 36, 0.7)');
            noteGradient.addColorStop(0.5, 'rgba(251, 191, 36, 0.3)');
            noteGradient.addColorStop(1, 'rgba(251, 191, 36, 0)');
            ctx.fillStyle = noteGradient;
            ctx.beginPath();
            ctx.arc(noteX, noteY, noteRadius + 4, 0, 2 * Math.PI);
            ctx.fill();
            
            // Note circle with gradient
            const noteCircleGradient = ctx.createRadialGradient(
              noteX - noteRadius * 0.3, noteY - noteRadius * 0.3, 0,
              noteX, noteY, noteRadius
            );
            noteCircleGradient.addColorStop(0, '#fcd34d');
            noteCircleGradient.addColorStop(1, '#f59e0b');
            ctx.fillStyle = noteCircleGradient;
            ctx.beginPath();
            ctx.arc(noteX, noteY, noteRadius, 0, 2 * Math.PI);
            ctx.fill();
            
            // Enhanced border
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2.5;
            ctx.shadowBlur = 4;
            ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
            ctx.stroke();
            
            // Note icon (simple "N") with better styling
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 10px -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.shadowBlur = 0;
            ctx.fillText('N', noteX, noteY);
            ctx.restore();
          }
        }}
        enableZoomInteraction={true}
        enablePanInteraction={true}
        d3Force="charge"
        d3ForceStrength={isDragging ? -3000 : -10000} // Stronger repulsion to prevent collisions
        d3ForceLinkDistance={isDragging ? 400 : 500}
        d3ForceLinkStrength={isDragging ? 0.1 : 0.15} // Weaker link strength to allow more spacing
        d3ForceCollide={d => {
          // Dynamic collision radius based on node size
          const nodeSize = d.size || 22;
          // Use larger multiplier for bigger nodes to ensure proper spacing
          const multiplier = nodeSize > 40 ? 2.2 : nodeSize > 30 ? 2.0 : 1.8;
          // Ensure minimum spacing - at least 60px or multiplier * node size
          return Math.max(nodeSize * multiplier, 60);
        }}
        d3ForceCollideStrength={0.8}
        warmupTicks={isDragging ? 0 : 1500}
        cooldownTicks={isDragging ? 0 : 1000}
        onEngineStop={() => {
          // During drag, keep forces stable to prevent nodes from disappearing
          if (isDragging && graphRef.current) {
            const charge = graphRef.current.d3Force('charge');
            if (charge) charge.strength(-2000);
            const collision = graphRef.current.d3Force('collision');
            if (collision) {
              collision.radius(d => {
                const nodeSize = d.size || 22;
                return Math.max(nodeSize * 2.0, 60); // Larger radius during drag
              });
            }
            return;
          }
          if (graphRef.current && !isDragging) {
            graphRef.current.d3Force('charge').strength(-5500);
            // Ensure collision radius is maintained - CRITICAL for preventing overlap
            const collision = graphRef.current.d3Force('collision');
            if (collision) {
              // Dynamic collision radius based on node sizes
              collision.radius(d => {
                const nodeSize = d.size || 22;
                return Math.max(nodeSize * 1.8, 50);
              });
            }
            
            // Keep nodes pinned longer to prevent collisions
            // Don't unpin nodes - keep them fixed at their chronological positions
            // This prevents the force simulation from moving them into collisions
            // Nodes are already positioned correctly chronologically, so no need to unpin
          }
        }}
      />
    </div>
  );
});

IntellectualHistoryGraph.displayName = 'IntellectualHistoryGraph';

export default IntellectualHistoryGraph;

