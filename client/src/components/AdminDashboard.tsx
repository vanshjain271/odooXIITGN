import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Users, Settings, FileText, Plus, Edit, Trash2, GripVertical } from "lucide-react";

interface User {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Manager' | 'Employee';
  manager?: string;
}

interface ApprovalRule {
  id: string;
  type: 'sequential' | 'percentage' | 'specific' | 'hybrid';
  name: string;
  active: boolean;
}

interface AdminDashboardProps {
  companyName: string;
  users: User[];
  approvalRules: ApprovalRule[];
}

export default function AdminDashboard({ companyName, users: initialUsers, approvalRules: initialRules }: AdminDashboardProps) {
  const [users, setUsers] = useState(initialUsers);
  const [rules, setRules] = useState(initialRules);
  const [isUserDialogOpen, setIsUserDialogOpen] = useState(false);
  const [isRuleDialogOpen, setIsRuleDialogOpen] = useState(false);
  
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userRole, setUserRole] = useState<'Admin' | 'Manager' | 'Employee'>('Employee');
  const [userManager, setUserManager] = useState("");

  const [ruleName, setRuleName] = useState("");
  const [ruleType, setRuleType] = useState<'sequential' | 'percentage' | 'specific' | 'hybrid'>('sequential');

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser: User = {
      id: `U-${Date.now()}`,
      name: userName,
      email: userEmail,
      role: userRole,
      manager: userManager || undefined
    };
    setUsers([...users, newUser]);
    setIsUserDialogOpen(false);
    setUserName("");
    setUserEmail("");
    setUserRole('Employee');
    setUserManager("");
    console.log('User added:', newUser);
  };

  const handleAddRule = (e: React.FormEvent) => {
    e.preventDefault();
    const newRule: ApprovalRule = {
      id: `R-${Date.now()}`,
      type: ruleType,
      name: ruleName,
      active: true
    };
    setRules([...rules, newRule]);
    setIsRuleDialogOpen(false);
    setRuleName("");
    setRuleType('sequential');
    console.log('Rule added:', newRule);
  };

  const toggleRuleActive = (ruleId: string) => {
    setRules(rules.map(r => r.id === ruleId ? { ...r, active: !r.active } : r));
  };

  const getRoleBadgeColor = (role: string) => {
    switch(role) {
      case 'Admin': return 'bg-chart-4 text-white';
      case 'Manager': return 'bg-chart-1 text-white';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getRuleTypeLabel = (type: string) => {
    switch(type) {
      case 'sequential': return 'Sequential Approval';
      case 'percentage': return 'Percentage Threshold';
      case 'specific': return 'Specific Approver';
      case 'hybrid': return 'Hybrid Rules';
      default: return type;
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-foreground">Admin Dashboard</h1>
        <p className="text-muted-foreground mt-1">Manage users, approval rules, and company settings</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold" data-testid="text-user-count">{users.length}</div>
            <p className="text-xs text-muted-foreground">Active accounts</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Approval Rules</CardTitle>
            <FileText className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold" data-testid="text-rule-count">
              {rules.filter(r => r.active).length}
            </div>
            <p className="text-xs text-muted-foreground">Active rules</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Company</CardTitle>
            <Settings className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-lg font-semibold truncate" data-testid="text-company-name">{companyName}</div>
            <p className="text-xs text-muted-foreground">USD • United States</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="users" className="space-y-4">
        <TabsList data-testid="tabs-admin">
          <TabsTrigger value="users" data-testid="tab-users">
            <Users className="w-4 h-4 mr-2" />
            Users
          </TabsTrigger>
          <TabsTrigger value="rules" data-testid="tab-rules">
            <FileText className="w-4 h-4 mr-2" />
            Approval Rules
          </TabsTrigger>
          <TabsTrigger value="settings" data-testid="tab-settings">
            <Settings className="w-4 h-4 mr-2" />
            Company Settings
          </TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-foreground">User Management</h2>
            <Dialog open={isUserDialogOpen} onOpenChange={setIsUserDialogOpen}>
              <DialogTrigger asChild>
                <Button data-testid="button-add-user">
                  <Plus className="w-4 h-4 mr-2" />
                  Add User
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New User</DialogTitle>
                  <DialogDescription>Create a new user account for your organization</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleAddUser} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="user-name">Full Name</Label>
                    <Input
                      id="user-name"
                      placeholder="John Doe"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      data-testid="input-user-name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="user-email">Email</Label>
                    <Input
                      id="user-email"
                      type="email"
                      placeholder="john@company.com"
                      value={userEmail}
                      onChange={(e) => setUserEmail(e.target.value)}
                      data-testid="input-user-email"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="user-role">Role</Label>
                    <Select value={userRole} onValueChange={(v) => setUserRole(v as any)}>
                      <SelectTrigger data-testid="select-user-role">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Employee">Employee</SelectItem>
                        <SelectItem value="Manager">Manager</SelectItem>
                        <SelectItem value="Admin">Admin</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  {userRole === 'Employee' && (
                    <div className="space-y-2">
                      <Label htmlFor="user-manager">Manager (Optional)</Label>
                      <Select value={userManager} onValueChange={setUserManager}>
                        <SelectTrigger data-testid="select-user-manager">
                          <SelectValue placeholder="Select manager" />
                        </SelectTrigger>
                        <SelectContent>
                          {users.filter(u => u.role === 'Manager').map(m => (
                            <SelectItem key={m.id} value={m.name}>{m.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                  <div className="flex justify-end gap-2">
                    <Button type="button" variant="outline" onClick={() => setIsUserDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" data-testid="button-submit-user">Add User</Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b border-border bg-muted/50">
                    <tr>
                      <th className="text-left p-4 font-medium text-sm text-muted-foreground">Name</th>
                      <th className="text-left p-4 font-medium text-sm text-muted-foreground">Email</th>
                      <th className="text-left p-4 font-medium text-sm text-muted-foreground">Role</th>
                      <th className="text-left p-4 font-medium text-sm text-muted-foreground">Manager</th>
                      <th className="text-right p-4 font-medium text-sm text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user, idx) => (
                      <tr key={user.id} className={idx % 2 === 0 ? 'bg-background' : 'bg-muted/30'} data-testid={`row-user-${user.id}`}>
                        <td className="p-4 font-medium text-foreground" data-testid={`text-name-${user.id}`}>{user.name}</td>
                        <td className="p-4 text-muted-foreground">{user.email}</td>
                        <td className="p-4">
                          <Badge className={getRoleBadgeColor(user.role)} data-testid={`badge-role-${user.id}`}>
                            {user.role}
                          </Badge>
                        </td>
                        <td className="p-4 text-muted-foreground">{user.manager || '—'}</td>
                        <td className="p-4 text-right">
                          <Button variant="ghost" size="sm" data-testid={`button-edit-${user.id}`}>
                            <Edit className="w-4 h-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rules" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-foreground">Approval Rules</h2>
            <Dialog open={isRuleDialogOpen} onOpenChange={setIsRuleDialogOpen}>
              <DialogTrigger asChild>
                <Button data-testid="button-add-rule">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Rule
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create Approval Rule</DialogTitle>
                  <DialogDescription>Define how expenses are approved in your organization</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleAddRule} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="rule-name">Rule Name</Label>
                    <Input
                      id="rule-name"
                      placeholder="Standard approval flow"
                      value={ruleName}
                      onChange={(e) => setRuleName(e.target.value)}
                      data-testid="input-rule-name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="rule-type">Rule Type</Label>
                    <Select value={ruleType} onValueChange={(v) => setRuleType(v as any)}>
                      <SelectTrigger data-testid="select-rule-type">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sequential">Sequential Approval</SelectItem>
                        <SelectItem value="percentage">Percentage Threshold</SelectItem>
                        <SelectItem value="specific">Specific Approver</SelectItem>
                        <SelectItem value="hybrid">Hybrid Rules</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="bg-muted/50 rounded-md p-4 text-sm text-muted-foreground">
                    <p className="font-medium text-foreground mb-2">About {getRuleTypeLabel(ruleType)}</p>
                    {ruleType === 'sequential' && <p>Approvals must be completed in order, one after another</p>}
                    {ruleType === 'percentage' && <p>Approval succeeds when a threshold of approvers approve</p>}
                    {ruleType === 'specific' && <p>Requires approval from a designated specific approver</p>}
                    {ruleType === 'hybrid' && <p>Combines multiple rule conditions for complex workflows</p>}
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button type="button" variant="outline" onClick={() => setIsRuleDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" data-testid="button-submit-rule">Create Rule</Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          <div className="space-y-4">
            {rules.map((rule) => (
              <Card key={rule.id} className="hover-elevate" data-testid={`card-rule-${rule.id}`}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="cursor-grab hover-elevate p-2 rounded">
                      <GripVertical className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-foreground" data-testid={`text-rule-name-${rule.id}`}>
                          {rule.name}
                        </h3>
                        <Badge variant="outline">{getRuleTypeLabel(rule.type)}</Badge>
                        {rule.active && (
                          <Badge className="bg-chart-2 text-white">Active</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {rule.type === 'sequential' && 'Approvals in sequential order'}
                        {rule.type === 'percentage' && 'Threshold-based approval (e.g., 2 of 3)'}
                        {rule.type === 'specific' && 'Requires specific approver'}
                        {rule.type === 'hybrid' && 'Multiple combined conditions'}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleRuleActive(rule.id)}
                        data-testid={`button-toggle-${rule.id}`}
                      >
                        {rule.active ? 'Deactivate' : 'Activate'}
                      </Button>
                      <Button variant="ghost" size="sm" data-testid={`button-edit-rule-${rule.id}`}>
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground">Company Settings</h2>
          
          <Card>
            <CardHeader>
              <CardTitle>Company Information</CardTitle>
              <CardDescription>Manage your organization's details and preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="company-name-setting">Company Name</Label>
                <Input
                  id="company-name-setting"
                  defaultValue={companyName}
                  data-testid="input-company-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="default-currency">Default Currency</Label>
                <Select defaultValue="USD">
                  <SelectTrigger data-testid="select-currency">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="USD">USD - United States Dollar</SelectItem>
                    <SelectItem value="EUR">EUR - Euro</SelectItem>
                    <SelectItem value="GBP">GBP - British Pound</SelectItem>
                    <SelectItem value="JPY">JPY - Japanese Yen</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="country-setting">Country</Label>
                <Select defaultValue="US">
                  <SelectTrigger data-testid="select-country">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="US">United States</SelectItem>
                    <SelectItem value="UK">United Kingdom</SelectItem>
                    <SelectItem value="CA">Canada</SelectItem>
                    <SelectItem value="AU">Australia</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex justify-end">
                <Button data-testid="button-save-settings">Save Changes</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
