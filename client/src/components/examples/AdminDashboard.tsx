import AdminDashboard from '../AdminDashboard';

export default function AdminDashboardExample() {
  const mockUsers = [
    { id: 'U-1', name: 'John Admin', email: 'john@company.com', role: 'Admin' as const },
    { id: 'U-2', name: 'David Miller', email: 'david@company.com', role: 'Manager' as const },
    { id: 'U-3', name: 'Lisa Wang', email: 'lisa@company.com', role: 'Manager' as const },
    { id: 'U-4', name: 'Sarah Johnson', email: 'sarah@company.com', role: 'Employee' as const, manager: 'David Miller' },
    { id: 'U-5', name: 'Michael Chen', email: 'michael@company.com', role: 'Employee' as const, manager: 'David Miller' },
    { id: 'U-6', name: 'Emily Rodriguez', email: 'emily@company.com', role: 'Employee' as const, manager: 'Lisa Wang' },
    { id: 'U-7', name: 'James Wilson', email: 'james@company.com', role: 'Employee' as const, manager: 'Lisa Wang' }
  ];

  const mockRules = [
    { id: 'R-1', type: 'sequential' as const, name: 'Standard Sequential Approval', active: true },
    { id: 'R-2', type: 'percentage' as const, name: 'Team Vote (2 of 3)', active: true },
    { id: 'R-3', type: 'specific' as const, name: 'CFO Approval Required', active: false }
  ];

  return (
    <AdminDashboard 
      companyName="Acme Corporation" 
      users={mockUsers} 
      approvalRules={mockRules} 
    />
  );
}
