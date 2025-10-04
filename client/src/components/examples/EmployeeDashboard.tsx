import EmployeeDashboard from '../EmployeeDashboard';

export default function EmployeeDashboardExample() {
  const mockExpenses = [
    {
      id: 'EXP-001',
      date: '2025-10-01',
      description: 'Client dinner at The Steakhouse',
      category: 'Meals & Entertainment',
      amount: 245.50,
      currency: 'USD',
      status: 'Approved' as const,
      paidBy: 'Company Card'
    },
    {
      id: 'EXP-002',
      date: '2025-10-03',
      description: 'Flight to New York',
      category: 'Travel',
      amount: 450.00,
      currency: 'USD',
      status: 'WaitingApproval' as const,
      paidBy: 'Personal (Reimbursement)'
    },
    {
      id: 'EXP-003',
      date: '2025-09-28',
      description: 'Office supplies',
      category: 'Office Supplies',
      amount: 89.99,
      currency: 'USD',
      status: 'Rejected' as const,
      paidBy: 'Company Card'
    }
  ];

  return <EmployeeDashboard userName="Sarah Johnson" expenses={mockExpenses} />;
}
