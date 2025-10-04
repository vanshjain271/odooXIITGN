import { useState } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import LoginPage from "@/components/LoginPage";
import AppShell from "@/components/AppShell";
import EmployeeDashboard from "@/components/EmployeeDashboard";
import ManagerDashboard from "@/components/ManagerDashboard";
import AdminDashboard from "@/components/AdminDashboard";

type UserRole = 'Admin' | 'Manager' | 'Employee';

interface User {
  role: UserRole;
  name: string;
  initials: string;
}

function App() {
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (role: UserRole) => {
    const mockUsers = {
      'Admin': { role, name: 'John Admin', initials: 'JA' },
      'Manager': { role, name: 'David Miller', initials: 'DM' },
      'Employee': { role, name: 'Sarah Johnson', initials: 'SJ' }
    };
    setUser(mockUsers[role]);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const mockEmployeeExpenses = [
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

  const mockManagerApprovals = [
    {
      id: 'APP-001',
      expenseId: 'EXP-101',
      employee: { name: 'Sarah Johnson', initials: 'SJ' },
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
      employee: { name: 'Michael Chen', initials: 'MC' },
      description: 'Conference hotel in London',
      category: 'Travel',
      date: '2025-10-02',
      originalAmount: 350.00,
      originalCurrency: 'GBP',
      convertedAmount: 455.00,
      companyCurrency: 'USD',
      paidBy: 'Personal (Reimbursement)'
    }
  ];

  const mockAdminUsers = [
    { id: 'U-1', name: 'John Admin', email: 'john@company.com', role: 'Admin' as const },
    { id: 'U-2', name: 'David Miller', email: 'david@company.com', role: 'Manager' as const },
    { id: 'U-3', name: 'Lisa Wang', email: 'lisa@company.com', role: 'Manager' as const },
    { id: 'U-4', name: 'Sarah Johnson', email: 'sarah@company.com', role: 'Employee' as const, manager: 'David Miller' }
  ];

  const mockApprovalRules = [
    { id: 'R-1', type: 'sequential' as const, name: 'Standard Sequential Approval', active: true },
    { id: 'R-2', type: 'percentage' as const, name: 'Team Vote (2 of 3)', active: true }
  ];

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        {!user ? (
          <LoginPage onLogin={handleLogin} />
        ) : (
          <AppShell
            role={user.role}
            userName={user.name}
            userInitials={user.initials}
            onLogout={handleLogout}
          >
            {user.role === 'Employee' && (
              <EmployeeDashboard userName={user.name} expenses={mockEmployeeExpenses} />
            )}
            {user.role === 'Manager' && (
              <ManagerDashboard managerName={user.name} pendingApprovals={mockManagerApprovals} />
            )}
            {user.role === 'Admin' && (
              <AdminDashboard 
                companyName="Acme Corporation" 
                users={mockAdminUsers} 
                approvalRules={mockApprovalRules} 
              />
            )}
          </AppShell>
        )}
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
