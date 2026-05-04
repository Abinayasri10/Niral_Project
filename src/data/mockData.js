// ROLES (6 role types)
export const roles = ['DDHS', 'BMO', 'Medical Officer', 'Nurse/Staff', 'VHN/ANM', 'ASHA Worker'];

// USERS (8 mock users, one per role)
export const users = [
  { id: 'U001', name: 'Dr. Ramesh Kumar', role: 'DDHS', district: 'Coimbatore', employeeId: 'DDHS001', password: 'admin123' },
  { id: 'U002', name: 'Dr. Meena Sundaram', role: 'BMO', block: 'Mettupalayam', employeeId: 'BMO001', password: 'bmo123' },
  { id: 'U003', name: 'Dr. Arjun Selvam', role: 'Medical Officer', facilityId: 'F001', employeeId: 'MO001', password: 'mo123' },
  { id: 'U004', name: 'Nurse Kavitha', role: 'Nurse/Staff', facilityId: 'F001', employeeId: 'NS001', password: 'nurse123' },
  { id: 'U005', name: 'VHN Lakshmi', role: 'VHN/ANM', subCentreId: 'SC001', employeeId: 'VHN001', password: 'vhn123' },
  { id: 'U006', name: 'Priya ASHA', role: 'ASHA Worker', village: 'Karamadai', employeeId: 'ASHA001', password: 'asha123', district: 'Coimbatore', block: 'Mettupalayam' },
  { id: 'U007', name: 'Dr. Suresh BMO', role: 'BMO', block: 'Pollachi', employeeId: 'BMO002', password: 'bmo456' },
  { id: 'U008', name: 'Lab Tech Rajan', role: 'Nurse/Staff', facilityId: 'F003', employeeId: 'NS002', password: 'lab123' },
];

// FACILITIES (10 facilities across 3 blocks)
export const facilities = [
  { id: 'F001', name: 'Mettupalayam PHC', type: 'PHC', block: 'Mettupalayam', moId: 'U003', status: 'green' },
  { id: 'F002', name: 'Karamadai UPHC', type: 'Upgraded PHC', block: 'Mettupalayam', status: 'amber' },
  { id: 'F003', name: 'Pollachi PHC', type: 'PHC', block: 'Pollachi', status: 'red' },
  { id: 'F004', name: 'Kinathukadavu PHC', type: 'PHC', block: 'Pollachi', status: 'green' },
  { id: 'F005', name: 'Sulur UPHC', type: 'Upgraded PHC', block: 'Sulur', status: 'green' },
  { id: 'F006', name: 'Anaimalai PHC', type: 'PHC', block: 'Pollachi', status: 'amber' },
  { id: 'F007', name: 'Thondamuthur Sub-Centre', type: 'Sub-Centre', block: 'Sulur', status: 'green' },
  { id: 'F008', name: 'Idigarai Sub-Centre', type: 'Sub-Centre', block: 'Mettupalayam', status: 'red' },
  { id: 'F009', name: 'Coimbatore North PHC', type: 'PHC', block: 'Sulur', status: 'green' },
  { id: 'F010', name: 'Vellalore UPHC', type: 'Upgraded PHC', block: 'Sulur', status: 'amber' },
];

// DOCTORS (15 records)
export const doctors = [
  { id: 'D001', name: 'Dr. Arjun Selvam', facilityId: 'F001', qualification: 'MBBS, MD', role: 'MO' },
  { id: 'D002', name: 'Dr. Vivek', facilityId: 'F002', qualification: 'MBBS', role: 'MO' },
  { id: 'D003', name: 'Dr. Ananya', facilityId: 'F003', qualification: 'MBBS', role: 'MO' },
  { id: 'D004', name: 'Dr. Karthik', facilityId: 'F004', qualification: 'MBBS, DO', role: 'MO' },
  { id: 'D005', name: 'Dr. Sneha', facilityId: 'F005', qualification: 'MBBS', role: 'MO' },
  { id: 'D006', name: 'Dr. Vijay', facilityId: 'F006', qualification: 'MBBS, DCH', role: 'MO' },
  { id: 'D007', name: 'Dr. Priya', facilityId: 'F009', qualification: 'MBBS', role: 'MO' },
  { id: 'D008', name: 'Dr. Ramesh', facilityId: 'F010', qualification: 'MBBS, MS', role: 'MO' },
  { id: 'D009', name: 'Dr. Kamala', facilityId: 'F001', qualification: 'MBBS', role: 'Contract MO' },
  { id: 'D010', name: 'Dr. Santhosh', facilityId: 'F002', qualification: 'BDS', role: 'Dental Surgeon' },
  { id: 'D011', name: 'Dr. Leela', facilityId: 'F003', qualification: 'MBBS', role: 'Contract MO' },
  { id: 'D012', name: 'Dr. Gokul', facilityId: 'F005', qualification: 'AYUSH', role: 'AYUSH MO' },
  { id: 'D013', name: 'Dr. Renu', facilityId: 'F006', qualification: 'MBBS', role: 'Contract MO' },
  { id: 'D014', name: 'Dr. Shankar', facilityId: 'F009', qualification: 'MBBS', role: 'Contract MO' },
  { id: 'D015', name: 'Dr. Bhavani', facilityId: 'F010', qualification: 'MBBS', role: 'Contract MO' },
];

// ATTENDANCE LOGS (20 records with date, checkIn, GPS, status)
export const attendanceLogs = [
  { id: 'A001', userId: 'U003', date: '2026-04-28', checkIn: '08:45 AM', status: 'Present', facilityId: 'F001' },
  { id: 'A002', userId: 'U004', date: '2026-04-28', checkIn: '08:50 AM', status: 'Present', facilityId: 'F001' },
  { id: 'A003', userId: 'U008', date: '2026-04-28', checkIn: null, status: 'Absent', facilityId: 'F003' },
  { id: 'A004', userId: 'D002', date: '2026-04-28', checkIn: '09:10 AM', status: 'Present', facilityId: 'F002' },
  { id: 'A005', userId: 'D003', date: '2026-04-28', checkIn: null, status: 'Absent', facilityId: 'F003' },
  { id: 'A006', userId: 'D004', date: '2026-04-28', checkIn: '08:55 AM', status: 'Present', facilityId: 'F004' },
  { id: 'A007', userId: 'D005', date: '2026-04-28', checkIn: '08:40 AM', status: 'Present', facilityId: 'F005' },
  { id: 'A008', userId: 'D006', date: '2026-04-28', checkIn: '09:20 AM', status: 'Present', facilityId: 'F006' },
  { id: 'A009', userId: 'D007', date: '2026-04-28', checkIn: '08:50 AM', status: 'Present', facilityId: 'F009' },
  { id: 'A010', userId: 'D008', date: '2026-04-28', checkIn: '09:05 AM', status: 'Present', facilityId: 'F010' },
  { id: 'A011', userId: 'D009', date: '2026-04-28', checkIn: '08:45 AM', status: 'Present', facilityId: 'F001' },
  { id: 'A012', userId: 'D010', date: '2026-04-28', checkIn: null, status: 'Absent', facilityId: 'F002' },
  { id: 'A013', userId: 'D011', date: '2026-04-28', checkIn: '08:55 AM', status: 'Present', facilityId: 'F003' },
  { id: 'A014', userId: 'D012', date: '2026-04-28', checkIn: '08:40 AM', status: 'Present', facilityId: 'F005' },
  { id: 'A015', userId: 'D013', date: '2026-04-28', checkIn: '09:20 AM', status: 'Present', facilityId: 'F006' },
  { id: 'A016', userId: 'D014', date: '2026-04-28', checkIn: '08:50 AM', status: 'Present', facilityId: 'F009' },
  { id: 'A017', userId: 'D015', date: '2026-04-28', checkIn: '09:05 AM', status: 'Present', facilityId: 'F010' },
  { id: 'A018', userId: 'U005', date: '2026-04-28', checkIn: '08:30 AM', status: 'Present', subCentreId: 'SC001' },
  { id: 'A019', userId: 'U006', date: '2026-04-28', checkIn: '08:00 AM', status: 'Present', village: 'Karamadai' },
  { id: 'A020', userId: 'STAFF1', date: '2026-04-28', checkIn: null, status: 'Not Marked', facilityId: 'F001' },
];

// SERVICE DELIVERY (10 records: OPD, deliveries, immunisations, medicines)
export const serviceDelivery = [
  { id: 'SD01', facilityId: 'F001', date: '2026-04-28', opd: 120, deliveries: 2, immunisations: 45, medicines: 'Available' },
  { id: 'SD02', facilityId: 'F002', date: '2026-04-28', opd: 85, deliveries: 1, immunisations: 30, medicines: 'Low Stock' },
  { id: 'SD03', facilityId: 'F003', date: '2026-04-28', opd: 150, deliveries: 3, immunisations: 60, medicines: 'Critical' },
  { id: 'SD04', facilityId: 'F004', date: '2026-04-28', opd: 90, deliveries: 0, immunisations: 20, medicines: 'Available' },
  { id: 'SD05', facilityId: 'F005', date: '2026-04-28', opd: 200, deliveries: 4, immunisations: 80, medicines: 'Available' },
  { id: 'SD06', facilityId: 'F006', date: '2026-04-28', opd: 110, deliveries: 1, immunisations: 35, medicines: 'Low Stock' },
  { id: 'SD07', facilityId: 'F009', date: '2026-04-28', opd: 130, deliveries: 2, immunisations: 50, medicines: 'Available' },
  { id: 'SD08', facilityId: 'F010', date: '2026-04-28', opd: 170, deliveries: 3, immunisations: 70, medicines: 'Low Stock' },
  { id: 'SD09', facilityId: 'F001', date: '2026-04-27', opd: 115, deliveries: 1, immunisations: 40, medicines: 'Available' },
  { id: 'SD10', facilityId: 'F003', date: '2026-04-27', opd: 140, deliveries: 2, immunisations: 55, medicines: 'Available' },
];

// ALERTS (8 records: absent, late, non-functional)
export const alerts = [
  { id: 'AL01', type: 'Absenteeism', severity: 'Critical', facilityId: 'F003', message: 'Dr. Ananya (MO) absent without notice.', time: '09:30 AM', status: 'Unresolved' },
  { id: 'AL02', type: 'Stock Out', severity: 'High', facilityId: 'F003', message: 'Paracetamol stock depleted.', time: '10:00 AM', status: 'Unresolved' },
  { id: 'AL03', type: 'Late Check-in', severity: 'Normal', facilityId: 'F006', message: 'Dr. Vijay (MO) checked in at 09:20 AM.', time: '09:20 AM', status: 'Resolved' },
  { id: 'AL04', type: 'Equipment Failure', severity: 'High', facilityId: 'F002', message: 'ILR (Ice Lined Refrigerator) not functional.', time: '08:00 AM', status: 'Unresolved' },
  { id: 'AL05', type: 'Absenteeism', severity: 'High', facilityId: 'F008', message: 'VHN not present at Sub-Centre.', time: '09:45 AM', status: 'Unresolved' },
  { id: 'AL06', type: 'Low Attendance', severity: 'Normal', facilityId: 'F010', message: 'Only 50% staff present today.', time: '10:30 AM', status: 'Resolved' },
  { id: 'AL07', type: 'Absenteeism', severity: 'Critical', facilityId: 'F002', message: 'Dr. Santhosh (Dental Surgeon) absent.', time: '09:15 AM', status: 'Resolved' },
  { id: 'AL08', type: 'Stock Out', severity: 'High', facilityId: 'F006', message: 'Antibiotics stock critically low.', time: '11:00 AM', status: 'Unresolved' },
];

// ASHA REPORTS (5 records: patient referrals, home visits, community data)
export const ashaReports = [
  { id: 'AR01', ashaId: 'U006', date: '2026-04-28', type: 'Patient Referral', details: 'Referred pregnant mother for ANC to Mettupalayam PHC', status: 'Pending' },
  { id: 'AR02', ashaId: 'U006', date: '2026-04-28', type: 'Home Visit', details: 'Completed 5 postnatal home visits in Karamadai', status: 'Submitted' },
  { id: 'AR03', ashaId: 'ASHA02', date: '2026-04-28', type: 'Immunisation Follow-up', details: 'Followed up on 3 missed immunisations', status: 'Submitted' },
  { id: 'AR04', ashaId: 'ASHA03', date: '2026-04-27', type: 'Community Meeting', details: 'Conducted awareness meeting on dengue prevention', status: 'Submitted' },
  { id: 'AR05', ashaId: 'U006', date: '2026-04-27', type: 'Patient Referral', details: 'Referred elder patient with fever to PHC', status: 'Resolved' },
];
