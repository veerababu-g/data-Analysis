export const HOTEL_DATA = {
  users: [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
  ],
  bookings: [
    { id: 101, user_id: 1, room_id: 501, date: '2021-11-01' },
    { id: 102, user_id: 2, room_id: 502, date: '2021-11-05' },
    { id: 103, user_id: 1, room_id: 501, date: '2021-11-15' },
  ],
  items: [
    { id: 1, name: 'Room Service', rate: 500 },
    { id: 2, name: 'Laundry', rate: 200 },
    { id: 3, name: 'Mini Bar', rate: 300 },
  ],
  booking_commercials: [
    { booking_id: 101, item_id: 1, quantity: 2 },
    { booking_id: 101, item_id: 2, quantity: 1 },
    { booking_id: 102, item_id: 1, quantity: 1 },
    { booking_id: 103, item_id: 3, quantity: 4 },
  ]
};

export const CLINIC_DATA = {
  sales: [
    { id: 1, sales_channel: 'Online', amount: 1200, date: '2023-01-15' },
    { id: 2, sales_channel: 'Walk-in', amount: 800, date: '2023-01-20' },
    { id: 3, sales_channel: 'Online', amount: 1500, date: '2023-02-10' },
  ],
  expenses: [
    { id: 1, category: 'Rent', amount: 2000, date: '2023-01-01' },
    { id: 2, category: 'Salaries', amount: 5000, date: '2023-01-31' },
    { id: 3, category: 'Supplies', amount: 500, date: '2023-02-05' },
  ]
};

export const TICKET_DATA = [
  { cms_id: 'T001', outlet: 'Bangalore', created_at: '2023-10-01 10:30:00', closed_at: '2023-10-01 10:45:00' },
  { cms_id: 'T002', outlet: 'Mumbai', created_at: '2023-10-01 11:20:00', closed_at: '2023-10-01 13:00:00' },
  { cms_id: 'T003', outlet: 'Bangalore', created_at: '2023-10-02 09:00:00', closed_at: '2023-10-02 09:15:00' },
  { cms_id: 'T004', outlet: 'Delhi', created_at: '2023-10-02 14:00:00', closed_at: '2023-10-02 14:30:00' },
];

export const FEEDBACK_DATA = [
  { cms_id: 'T001', rating: 5, comment: 'Great service' },
  { cms_id: 'T002', rating: 4, comment: 'Good' },
  { cms_id: 'T003', rating: 5, comment: 'Excellent' },
];
