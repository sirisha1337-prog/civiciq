export const CATEGORIES = ['Roads', 'Garbage', 'Water', 'Streetlights', 'Drainage', 'Other']
export const WARDS = ['Ward 1', 'Ward 2', 'Ward 3', 'Ward 4', 'Ward 5', 'Ward 6']
export const STATUSES = ['Open', 'Assigned', 'In Progress', 'Resolved']
export const PRIORITIES = ['High', 'Medium', 'Low']
export const TEAMS = ['Roads Team', 'Sanitation Team', 'Water Board', 'Electrical Team']

// Sample data for demonstration only. Replace with your API.
const row = (n, title, category, ward, priority, status, date, resolvedOn = '') => ({
  id: `CIQ-${1000 + n}`, title, category, ward, priority, status, date, resolvedOn,
  description: title,
  assignee: status === 'Open' ? '' : ({ Roads: 'Roads Team', Garbage: 'Sanitation Team', Water: 'Water Board', Streetlights: 'Electrical Team', Drainage: 'Sanitation Team' }[category] ?? 'Roads Team'),
})

export const SEED = [
  row(24, 'Overflowing bin near the bus stand', 'Garbage', 'Ward 3', 'High', 'Open', '2026-12-28'),
  row(23, 'Deep pothole outside the school gate', 'Roads', 'Ward 2', 'High', 'Assigned', '2026-12-26'),
  row(22, 'Streetlight out on Temple Street', 'Streetlights', 'Ward 5', 'Medium', 'In Progress', '2026-12-22'),
  row(21, 'Water pipe leaking at market corner', 'Water', 'Ward 3', 'High', 'In Progress', '2026-12-19'),
  row(20, 'Blocked drain after evening rain', 'Drainage', 'Ward 4', 'Medium', 'Open', '2026-12-15'),
  row(19, 'Garbage dumped on vacant plot', 'Garbage', 'Ward 3', 'Medium', 'Resolved', '2026-12-04', '2026-12-09'),
  row(18, 'Broken road edge near the clinic', 'Roads', 'Ward 1', 'Medium', 'Resolved', '2026-11-27', '2026-12-05'),
  row(17, 'No water supply for two days', 'Water', 'Ward 6', 'High', 'Resolved', '2026-11-21', '2026-11-23'),
  row(16, 'Drain overflowing into the lane', 'Drainage', 'Ward 3', 'High', 'Resolved', '2026-11-14', '2026-11-18'),
  row(15, 'Missed garbage collection', 'Garbage', 'Ward 4', 'Low', 'Resolved', '2026-11-07', '2026-11-09'),
  row(14, 'Flickering lights in the park', 'Streetlights', 'Ward 1', 'Low', 'Resolved', '2026-10-30', '2026-11-08'),
  row(13, 'Potholes along the main road', 'Roads', 'Ward 2', 'High', 'Resolved', '2026-10-22', '2026-11-02'),
  row(12, 'Stagnant water beside the flats', 'Drainage', 'Ward 4', 'Medium', 'Resolved', '2026-10-16', '2026-10-22'),
  row(11, 'Garbage pile at the junction', 'Garbage', 'Ward 3', 'Medium', 'Resolved', '2026-10-09', '2026-10-13'),
  row(10, 'Leaking public tap', 'Water', 'Ward 5', 'Low', 'Resolved', '2026-10-03', '2026-10-06'),
  row(9, 'Road cave-in after pipe work', 'Roads', 'Ward 3', 'High', 'Resolved', '2026-09-24', '2026-10-01'),
  row(8, 'Dark stretch near the bus stop', 'Streetlights', 'Ward 6', 'Medium', 'Resolved', '2026-09-15', '2026-09-21'),
  row(7, 'Clogged storm drain', 'Drainage', 'Ward 3', 'Medium', 'Resolved', '2026-09-06', '2026-09-12'),
  row(6, 'Waste burning behind market', 'Garbage', 'Ward 4', 'High', 'Resolved', '2026-08-25', '2026-08-28'),
  row(5, 'Damaged speed breaker', 'Roads', 'Ward 1', 'Low', 'Resolved', '2026-08-18', '2026-08-30'),
  row(4, 'Muddy tap water', 'Water', 'Ward 2', 'High', 'Resolved', '2026-08-08', '2026-08-11'),
  row(3, 'Uncleared garden waste', 'Garbage', 'Ward 5', 'Low', 'Resolved', '2026-07-26', '2026-07-31'),
  row(2, 'Broken drain cover', 'Drainage', 'Ward 2', 'High', 'Resolved', '2026-07-17', '2026-07-21'),
  row(1, 'Potholes near the temple', 'Roads', 'Ward 3', 'Medium', 'Resolved', '2026-07-05', '2026-07-16'),
]
