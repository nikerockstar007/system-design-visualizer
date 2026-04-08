export const mockDesign = {
    title: "Uber Ride Matching System",
    nodes: [
      {
        id: "1",
        label: "Client App",
        type: "client",
        position: { x: 100, y: 100 },
      },
      {
        id: "2",
        label: "API Gateway",
        type: "gateway",
        position: { x: 300, y: 100 },
      },
      {
        id: "3",
        label: "Matching Service",
        type: "service",
        position: { x: 500, y: 100 },
      },
      {
        id: "4",
        label: "Driver Service",
        type: "service",
        position: { x: 700, y: 100 },
      },
      {
        id: "5",
        label: "Database",
        type: "database",
        position: { x: 500, y: 250 },
      },
    ],
    edges: [
      { id: "e1-2", source: "1", target: "2", label: "API Call" },
      { id: "e2-3", source: "2", target: "3", label: "Route Request" },
      { id: "e3-4", source: "3", target: "4", label: "Find Driver" },
      { id: "e3-5", source: "3", target: "5", label: "Store Data" },
    ],
  };