export const REVENUE_SERIES = {
  "7d": [
    { label: "Mon", revenue: 42500, orders: 6 },
    { label: "Tue", revenue: 58900, orders: 8 },
    { label: "Wed", revenue: 39200, orders: 5 },
    { label: "Thu", revenue: 74100, orders: 11 },
    { label: "Fri", revenue: 91400, orders: 13 },
    { label: "Sat", revenue: 118500, orders: 16 },
    { label: "Sun", revenue: 84200, orders: 12 },
  ],
  "30d": [
    { label: "Wk 1", revenue: 284000, orders: 38 },
    { label: "Wk 2", revenue: 342500, orders: 47 },
    { label: "Wk 3", revenue: 416800, orders: 56 },
    { label: "Wk 4", revenue: 489200, orders: 63 },
  ],
  "12m": [
    { label: "Jan", revenue: 420000, orders: 58 },
    { label: "Feb", revenue: 465000, orders: 64 },
    { label: "Mar", revenue: 512000, orders: 71 },
    { label: "Apr", revenue: 498000, orders: 68 },
    { label: "May", revenue: 580000, orders: 79 },
    { label: "Jun", revenue: 615000, orders: 84 },
    { label: "Jul", revenue: 642000, orders: 89 },
    { label: "Aug", revenue: 710000, orders: 96 },
    { label: "Sep", revenue: 765000, orders: 102 },
    { label: "Oct", revenue: 945000, orders: 134 },
    { label: "Nov", revenue: 1120000, orders: 158 },
    { label: "Dec", revenue: 1280000, orders: 176 },
  ],
};

export const CATEGORY_SALES = [
  { name: "Rugs", value: 28 },
  { name: "Furniture", value: 22 },
  { name: "Lighting", value: 18 },
  { name: "Wall Art", value: 14 },
  { name: "Ceramics", value: 11 },
  { name: "Fragrance", value: 7 },
];

export const INSTAGRAM_GALLERY = [
  {
    id: "ig-1",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80",
    caption: "Morning light over soft neutral textures.",
    handle: "@aureliahome.in",
  },
  {
    id: "ig-2",
    image:
      "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=800&q=80",
    caption: "Hand-thrown stoneware in raw matte glazes.",
    handle: "@aureliahome.in",
  },
  {
    id: "ig-3",
    image:
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80",
    caption: "Evening rituals lit by sandalwood & vetiver.",
    handle: "@aureliahome.in",
  },
  {
    id: "ig-4",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80",
    caption: "Quiet corners crafted for slow Sundays.",
    handle: "@aureliahome.in",
  },
  {
    id: "ig-5",
    image:
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80",
    caption: "Layered linen for restorative rest.",
    handle: "@aureliahome.in",
  },
  {
    id: "ig-6",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80",
    caption: "Warm wood, natural stone & quiet craft.",
    handle: "@aureliahome.in",
  },
];

export const INITIAL_MESSAGES = [
  {
    id: "msg-1",
    name: "Neha Kulkarni",
    email: "neha.k@example.com",
    subject: "Interior styling consultation for 3BHK",
    message: "Would love guidance on pairing rugs and lighting for our warm ivory living room in Pune.",
    date: "2026-12-22",
    status: "open",
  },
  {
    id: "msg-2",
    name: "Arjun Malhotra",
    email: "arjun.m@example.com",
    subject: "Corporate festive gift boxes",
    message: "Looking for 40 customized Housewarming Ritual Gift Boxes with branded sleeves.",
    date: "2026-12-24",
    status: "replied",
  },
];

export const INITIAL_RETURNS = [
  {
    id: "RET-2041",
    orderId: "AH-904128",
    customer: "Ananya Sharma",
    product: "Nori Pleated Ceramic Lamp",
    reason: "Changed color preference to Chalk Ivory",
    status: "Pending Review",
    date: "2026-12-20",
  },
];

export const INITIAL_SUBSCRIBERS = [
  { email: "ananya.sharma@example.com", joinedAt: "2026-08-12", source: "Homepage" },
  { email: "priya.nair@example.com", joinedAt: "2026-09-21", source: "Footer" },
  { email: "meera.kapoor@example.com", joinedAt: "2026-11-03", source: "Homepage" },
  { email: "rohan.mehta@example.com", joinedAt: "2026-12-01", source: "Checkout" },
];
