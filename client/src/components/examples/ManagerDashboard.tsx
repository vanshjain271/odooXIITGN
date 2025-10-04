import ManagerDashboard from '../ManagerDashboard';

export default function ManagerDashboardExample() {
  const mockApprovals = [
    {
      id: 'APP-001',
      expenseId: 'EXP-101',
      employee: {
        name: 'Sarah Johnson',
        initials: 'SJ'
      },
      description: 'Client dinner at The Steakhouse',
      category: 'Meals & Entertainment',
      date: '2025-10-01',
      originalAmount: 245.50,
      originalCurrency: 'USD',
      convertedAmount: 245.50,
      companyCurrency: 'USD',
      paidBy: 'Company Card'
    },
    {
      id: 'APP-002',
      expenseId: 'EXP-102',
      employee: {
        name: 'Michael Chen',
        initials: 'MC'
      },
      description: 'Conference hotel in London',
      category: 'Travel',
      date: '2025-10-02',
      originalAmount: 350.00,
      originalCurrency: 'GBP',
      convertedAmount: 455.00,
      companyCurrency: 'USD',
      paidBy: 'Personal (Reimbursement)'
    },
    {
      id: 'APP-003',
      expenseId: 'EXP-103',
      employee: {
        name: 'Emily Rodriguez',
        initials: 'ER'
      },
      description: 'Software subscription renewal',
      category: 'Software & Tools',
      date: '2025-10-03',
      originalAmount: 199.00,
      originalCurrency: 'USD',
      convertedAmount: 199.00,
      companyCurrency: 'USD',
      paidBy: 'Company Card'
    }
  ];

  return <ManagerDashboard managerName="David Miller" pendingApprovals={mockApprovals} />;
}
