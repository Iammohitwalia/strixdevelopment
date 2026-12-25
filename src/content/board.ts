export const boardTabs = [
  {
    name: "Overview", icon: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z", title: "Online store redesign",
    cards: [["hb-home", "Homepage", "Approved"], ["hb-product", "Product page", "In build"], ["hb-checkout", "Checkout", "Next"]],
    note: "New design ready for your review", action: "Review",
  },
  {
    name: "Design", icon: "M12 19l7-7 3 3-7 7zM18 13l-2-9L2 2l4 14 9 2zM2 2l8 8M9 11a2 2 0 1 0 4 0a2 2 0 1 0-4 0", title: "Wireframes to final screens",
    cards: [["design-canvas", "UI screens", "In review"], ["design-devices", "Mobile layouts", "In progress"], ["brand", "Brand details", "Approved"]],
    note: "3 screens are waiting for your feedback", action: "Open designs",
  },
  {
    name: "Development", icon: "M16 18l6-6-6-6M8 6l-6 6 6 6", title: "Building the store",
    cards: [["t-code", "Front end", "In build"], ["t-api", "Payments and APIs", "In build"], ["t-db", "Database", "Done"]],
    note: "This sprint ends with a preview link", action: "View preview",
  },
  {
    name: "Testing", icon: "M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11", title: "Checks before launch",
    cards: [["t-check", "Checklist", "Running"], ["t-devices", "Phones and browsers", "Running"], ["t-speed", "Speed", "Tuning"]],
    note: "Test notes are ready to read", action: "See notes",
  },
  {
    name: "Launch", icon: "M12 2v13M7 7l5-5 5 5M5 15v5h14v-5", title: "Go live and support",
    cards: [["t-rocket", "Deployment", "Scheduled"], ["t-shield", "Backups and security", "Ready"], ["t-growth", "Tracking", "Ready"]],
    note: "Your store is ready to go live", action: "Approve launch",
  },
];
