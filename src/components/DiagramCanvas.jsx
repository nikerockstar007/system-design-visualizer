import React, { useMemo } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  MarkerType,
} from "reactflow";
import "reactflow/dist/style.css";

function getNodeStyle(type) {
  const base = {
    color: "#fff",
    borderRadius: "16px",
    padding: "12px 16px",
    textAlign: "center",
    fontWeight: 600,
    border: "1px solid",
  };

  switch (type) {
    case "gateway":
      return {
        ...base,
        background: "#082f49",
        color: "#e0f2fe",
        borderColor: "#0ea5e9",
        width: 180,
      };
    case "service":
      return {
        ...base,
        background: "#172554",
        color: "#dbeafe",
        borderColor: "#3b82f6",
        width: 200,
      };
    case "database":
      return {
        ...base,
        background: "#052e16",
        color: "#dcfce7",
        borderColor: "#22c55e",
        width: 190,
      };
    case "cache":
      return {
        ...base,
        background: "#3f1d1d",
        color: "#fee2e2",
        borderColor: "#ef4444",
        width: 180,
      };
    case "client":
      return {
        ...base,
        background: "#0f172a",
        color: "#fff",
        borderColor: "#334155",
        width: 160,
      };
    default:
      return {
        ...base,
        background: "#1e293b",
        color: "#f8fafc",
        borderColor: "#475569",
        width: 180,
      };
  }
}

export default function DiagramCanvas({ design }) {
  const nodes = useMemo(() => {
    if (!design?.nodes) return [];

    return design.nodes.map((node) => ({
      id: node.id,
      position: node.position,
      data: { label: node.label },
      style: getNodeStyle(node.type),
    }));
  }, [design]);

  const edges = useMemo(() => {
    if (!design?.edges) return [];

    return design.edges.map((edge) => ({
      id: edge.id,
      source: edge.source,
      target: edge.target,
      label: edge.label,
      animated: true,
      markerEnd: { type: MarkerType.ArrowClosed },
      style: { stroke: "#60a5fa" },
      labelStyle: { fill: "#cbd5e1", fontWeight: 500 },
    }));
  }, [design]);

  if (!design) {
    return (
      <div className="flex h-[650px] w-full items-center justify-center rounded-2xl border border-dashed border-slate-700 bg-slate-950">
        <p className="text-slate-500">No design generated yet</p>
      </div>
    );
  }

  return (
    <div className="h-[650px] w-full overflow-hidden rounded-2xl border border-slate-800 bg-slate-950">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        fitView
        proOptions={{ hideAttribution: true }}
      >
        <MiniMap
          pannable
          zoomable
          nodeColor={() => "#334155"}
          maskColor="rgba(15, 23, 42, 0.6)"
        />
        <Controls />
        <Background gap={20} size={1} color="#1e293b" />
      </ReactFlow>
    </div>
  );
}