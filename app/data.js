// Okafor Family Budget Data - November 2026

window.BUDGET_DATA = {
  family: {
    name: "Okafor Family Budget",
    tagline: "Household Financial Command Center",
    members: "Amina & Chidi Okafor (Ada, 8 & Obi, 5)",
    month: "November 2026"
  },
  income: {
    total: 5400.00,
    sources: [
      { name: "Amina Salary", amount: 3800.00, date: "2026-11-01" },
      { name: "Chidi Freelance", amount: 1600.00, date: "2026-11-02" }
    ]
  },
  transfers: {
    total: 620.00,
    items: [
      { name: "Emergency Fund", amount: 420.00, date: "2026-11-02" },
      { name: "Holiday Fund", amount: 200.00, date: "2026-11-02" }
    ]
  },
  categories: [
    { id: "housing", name: "Housing", planned: 1650.00, actual: 1650.00, color: "#1b2a4a" },
    { id: "groceries", name: "Groceries", planned: 720.00, actual: 612.40, color: "#0f766e" },
    { id: "transport", name: "Transport", planned: 450.00, actual: 285.00, color: "#3b82f6" },
    { id: "dining", name: "Dining out", planned: 180.00, actual: 198.50, color: "#d97706" },
    { id: "utilities", name: "Utilities", planned: 380.00, actual: 342.75, color: "#8b5cf6" },
    { id: "kids", name: "Kids & school", planned: 520.00, actual: 410.00, color: "#ec4899" },
    { id: "leisure", name: "Fun & leisure", planned: 220.00, actual: 156.95, color: "#14b8a6" },
    { id: "subscriptions", name: "Subscriptions", planned: 95.00, actual: 86.95, color: "#6366f1" },
    { id: "health", name: "Health", planned: 200.00, actual: 142.50, color: "#10b981" },
    { id: "clothing", name: "Clothing", planned: 150.00, actual: 98.30, color: "#f59e0b" },
    { id: "misc", name: "Misc", planned: 250.00, actual: 232.25, color: "#64748b" }
  ],
  transactions: [
    // Income
    { id: "t1", date: "2026-11-01", desc: "Amina Salary Deposit", category: "income", amount: 3800.00, type: "income" },
    { id: "t2", date: "2026-11-02", desc: "Chidi Freelance Design Project", category: "income", amount: 1600.00, type: "income" },
    // Transfers
    { id: "t3", date: "2026-11-02", desc: "Transfer to Emergency Fund", category: "transfer", amount: 420.00, type: "transfer" },
    { id: "t4", date: "2026-11-02", desc: "Transfer to Holiday Savings", category: "transfer", amount: 200.00, type: "transfer" },
    // Housing
    { id: "t5", date: "2026-11-01", desc: "Monthly Home Rent", category: "housing", amount: 1650.00, type: "expense" },
    // Groceries
    { id: "t6", date: "2026-11-02", desc: "FreshMarket Supermarket", category: "groceries", amount: 145.20, type: "expense" },
    { id: "t7", date: "2026-11-05", desc: "Organic Farm Stand", category: "groceries", amount: 68.50, type: "expense" },
    { id: "t8", date: "2026-11-09", desc: "City Supermarket Weekly", category: "groceries", amount: 124.80, type: "expense" },
    { id: "t9", date: "2026-11-14", desc: "Neighborhood Grocer", category: "groceries", amount: 85.30, type: "expense" },
    { id: "t10", date: "2026-11-19", desc: "FreshMarket Supermarket", category: "groceries", amount: 112.10, type: "expense" },
    { id: "t11", date: "2026-11-25", desc: "Corner Bakery & Produce", category: "groceries", amount: 76.50, type: "expense" },
    // Transport
    { id: "t12", date: "2026-11-03", desc: "Metro Transit Monthly Pass", category: "transport", amount: 110.00, type: "expense" },
    { id: "t13", date: "2026-11-06", desc: "Shell Fuel Station", category: "transport", amount: 55.00, type: "expense" },
    { id: "t14", date: "2026-11-15", desc: "Shell Fuel Station", category: "transport", amount: 62.00, type: "expense" },
    { id: "t15", date: "2026-11-22", desc: "City Parking Garage", category: "transport", amount: 58.00, type: "expense" },
    // Dining out
    { id: "t16", date: "2026-11-04", desc: "Bistro Cafe Lunch", category: "dining", amount: 34.50, type: "expense" },
    { id: "t17", date: "2026-11-10", desc: "Golden Dragon Family Diner", category: "dining", amount: 65.80, type: "expense" },
    { id: "t18", date: "2026-11-16", desc: "Espresso & Pastry Bar", category: "dining", amount: 22.20, type: "expense" },
    { id: "t19", date: "2026-11-21", desc: "Mama's Pizzeria Family Night", category: "dining", amount: 45.00, type: "expense" },
    { id: "t20", date: "2026-11-26", desc: "Downtown Taco Truck", category: "dining", amount: 31.00, type: "expense" },
    // Utilities
    { id: "t21", date: "2026-11-03", desc: "City Power & Light", category: "utilities", amount: 96.40, type: "expense" },
    { id: "t22", date: "2026-11-08", desc: "HighSpeed Internet", category: "utilities", amount: 65.00, type: "expense" },
    { id: "t23", date: "2026-11-10", desc: "Metro Mobile Family Plan", category: "utilities", amount: 48.00, type: "expense" },
    { id: "t24", date: "2026-11-12", desc: "Municipal Water Authority", category: "utilities", amount: 42.35, type: "expense" },
    { id: "t25", date: "2026-11-15", desc: "Home Gas Supply", category: "utilities", amount: 91.00, type: "expense" },
    // Kids & school
    { id: "t26", date: "2026-11-03", desc: "Oakridge Elementary Book Fair", category: "kids", amount: 75.00, type: "expense" },
    { id: "t27", date: "2026-11-07", desc: "Little Stars Afterschool Club", category: "kids", amount: 180.00, type: "expense" },
    { id: "t28", date: "2026-11-14", desc: "Kids Art Supplies & Notebooks", category: "kids", amount: 45.00, type: "expense" },
    { id: "t29", date: "2026-11-20", desc: "Children's Orthopedic Shoes", category: "kids", amount: 110.00, type: "expense" },
    // Fun & leisure
    { id: "t30", date: "2026-11-08", desc: "Family Cinema Afternoon", category: "leisure", amount: 48.50, type: "expense" },
    { id: "t31", date: "2026-11-15", desc: "Community Museum Tickets", category: "leisure", amount: 32.00, type: "expense" },
    { id: "t32", date: "2026-11-22", desc: "Toy Store Board Game", category: "leisure", amount: 44.50, type: "expense" },
    { id: "t33", date: "2026-11-25", desc: "Weekend Ice Cream Parlor", category: "leisure", amount: 31.95, type: "expense" },
    // Subscriptions
    { id: "t34", date: "2026-11-15", desc: "GymApp Fitness Membership", category: "subscriptions", amount: 19.99, type: "expense" },
    { id: "t35", date: "2026-11-18", desc: "StreamBox Video Streaming", category: "subscriptions", amount: 15.99, type: "expense" },
    { id: "t36", date: "2026-11-20", desc: "MusicPlus Family Music", category: "subscriptions", amount: 12.99, type: "expense" },
    { id: "t37", date: "2026-11-22", desc: "CloudDrive Storage 2TB", category: "subscriptions", amount: 9.99, type: "expense" },
    { id: "t38", date: "2026-11-24", desc: "NewsDaily Digital Access", category: "subscriptions", amount: 13.04, type: "expense" },
    { id: "t39", date: "2026-11-26", desc: "PhotoCloud Backup", category: "subscriptions", amount: 14.95, type: "expense" },
    // Health
    { id: "t40", date: "2026-11-06", desc: "City Pharmacy Prescriptions", category: "health", amount: 45.00, type: "expense" },
    { id: "t41", date: "2026-11-12", desc: "Pediatric Dental Checkup Ada", category: "health", amount: 62.50, type: "expense" },
    { id: "t42", date: "2026-11-18", desc: "Vitamins & First Aid Supplies", category: "health", amount: 35.00, type: "expense" },
    // Clothing
    { id: "t43", date: "2026-11-11", desc: "Children's Winter Jackets", category: "clothing", amount: 68.30, type: "expense" },
    { id: "t44", date: "2026-11-22", desc: "Socks & Innerwear Basics", category: "clothing", amount: 30.00, type: "expense" },
    // Misc
    { id: "t45", date: "2026-11-05", desc: "Birthday Gift for Neighbor", category: "misc", amount: 45.00, type: "expense" },
    { id: "t46", date: "2026-11-12", desc: "Household Cleaning Supplies", category: "misc", amount: 38.50, type: "expense" },
    { id: "t47", date: "2026-11-18", desc: "Post Office Courier Shipping", category: "misc", amount: 18.75, type: "expense" },
    { id: "t48", date: "2026-11-22", desc: "Hardware Store Minor Repairs", category: "misc", amount: 75.00, type: "expense" },
    { id: "t49", date: "2026-11-26", desc: "Community Food Bank Donation", category: "misc", amount: 55.00, type: "expense" }
  ],
  bills: [
    { id: "b1", name: "Monthly Rent", amount: 1650.00, dueDate: "2026-11-01", status: "paid", category: "housing" },
    { id: "b2", name: "City Power & Light", amount: 96.40, dueDate: "2026-11-03", status: "paid", category: "utilities" },
    { id: "b3", name: "Auto Finance", amount: 310.00, dueDate: "2026-11-05", status: "paid", category: "transport" },
    { id: "b4", name: "HighSpeed Internet", amount: 65.00, dueDate: "2026-11-08", status: "paid", category: "utilities" },
    { id: "b5", name: "Metro Mobile Plan", amount: 48.00, dueDate: "2026-11-10", status: "paid", category: "utilities" },
    { id: "b6", name: "Municipal Water", amount: 42.35, dueDate: "2026-11-12", status: "paid", category: "utilities" },
    { id: "b7", name: "City Gym Membership", amount: 35.00, dueDate: "2026-11-15", status: "paid", category: "subscriptions" },
    { id: "b8", name: "StreamBox Video", amount: 15.99, dueDate: "2026-11-18", status: "paid", category: "subscriptions" },
    { id: "b9", name: "MusicPlus Premium", amount: 12.99, dueDate: "2026-11-20", status: "paid", category: "subscriptions" },
    { id: "b10", name: "CloudDrive Storage", amount: 9.99, dueDate: "2026-11-22", status: "paid", category: "subscriptions" },
    { id: "b11", name: "NewsDaily Digital", amount: 13.04, dueDate: "2026-11-24", status: "paid", category: "subscriptions" },
    { id: "b12", name: "Library Fine", amount: 12.00, dueDate: "2026-11-26", status: "overdue", category: "misc" },
    { id: "b13", name: "Car Insurance", amount: 148.00, dueDate: "2026-11-30", status: "unpaid", category: "transport" },
    { id: "b14", name: "Home Insurance", amount: 96.00, dueDate: "2026-12-03", status: "unpaid", category: "housing" }
  ],
  goals: [
    { id: "g1", name: "Emergency Fund", current: 3240.00, target: 5000.00, color: "#0f766e" },
    { id: "g2", name: "Holiday Fund", current: 890.00, target: 1500.00, color: "#d97706" },
    { id: "g3", name: "New Laptop", current: 350.00, target: 900.00, color: "#3b82f6" }
  ],
  history: [
    { month: "Jun 2026", spent: 4980.00 },
    { month: "Jul 2026", spent: 5120.00 },
    { month: "Aug 2026", spent: 4760.00 },
    { month: "Sep 2026", spent: 5050.00 },
    { month: "Oct 2026", spent: 4890.00 },
    { month: "Nov 2026", spent: 4215.60 }
  ]
};
