import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { CheckCircle, XCircle, Calendar, DollarSign, FileText, ArrowRight, MessageSquare } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

interface PendingApproval {
  id: string;
  expenseId: string;
  employee: {
    name: string;
    initials: string;
  };
  description: string;
  category: string;
  date: string;
  originalAmount: number;
  originalCurrency: string;
  convertedAmount: number;
  companyCurrency: string;
  paidBy: string;
  receiptUrl?: string;
}

interface ManagerDashboardProps {
  managerName: string;
  pendingApprovals: PendingApproval[];
}

export default function ManagerDashboard({ managerName, pendingApprovals: initialApprovals }: ManagerDashboardProps) {
  const [approvals, setApprovals] = useState(initialApprovals);
  const [selectedApproval, setSelectedApproval] = useState<PendingApproval | null>(null);
  const [comment, setComment] = useState("");
  const [actionType, setActionType] = useState<'approve' | 'reject' | null>(null);

  const handleApprove = (approval: PendingApproval) => {
    setSelectedApproval(approval);
    setActionType('approve');
  };

  const handleReject = (approval: PendingApproval) => {
    setSelectedApproval(approval);
    setActionType('reject');
  };

  const confirmAction = () => {
    if (!selectedApproval) return;
    
    console.log(`${actionType} expense:`, {
      approvalId: selectedApproval.id,
      comment
    });
    
    setApprovals(approvals.filter(a => a.id !== selectedApproval.id));
    setSelectedApproval(null);
    setComment("");
    setActionType(null);
  };

  const totalPending = approvals.length;
  const totalAmount = approvals.reduce((sum, a) => sum + a.convertedAmount, 0);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-foreground">Manager Dashboard</h1>
        <p className="text-muted-foreground mt-1">Review and approve expense submissions</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Approvals</CardTitle>
            <FileText className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold" data-testid="text-pending-count">{totalPending}</div>
            <p className="text-xs text-muted-foreground">Requires your review</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Amount</CardTitle>
            <DollarSign className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold font-mono" data-testid="text-total-amount">
              USD {totalAmount.toFixed(2)}
            </div>
            <p className="text-xs text-muted-foreground">Pending approval value</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Month</CardTitle>
            <Calendar className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">24</div>
            <p className="text-xs text-muted-foreground">Expenses processed</p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Pending Approvals</h2>
        
        {approvals.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <CheckCircle className="w-12 h-12 text-chart-2 mb-4" />
              <p className="text-muted-foreground">All caught up! No pending approvals.</p>
            </CardContent>
          </Card>
        ) : (
          approvals.map((approval) => (
            <Card key={approval.id} className="hover-elevate" data-testid={`card-approval-${approval.id}`}>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {approval.employee.initials}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1 space-y-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-foreground" data-testid={`text-employee-${approval.id}`}>
                          {approval.employee.name}
                        </h3>
                        <Badge variant="outline">{approval.category}</Badge>
                      </div>
                      <p className="text-muted-foreground" data-testid={`text-description-${approval.id}`}>
                        {approval.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {approval.date}
                      </span>
                      <span>{approval.paidBy}</span>
                    </div>

                    <div className="bg-muted/50 rounded-md p-3 space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Original Amount:</span>
                        <span className="font-mono font-medium">
                          {approval.originalCurrency} {approval.originalAmount.toFixed(2)}
                        </span>
                      </div>
                      <div className="flex items-center justify-center">
                        <ArrowRight className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-foreground font-medium">Converted Amount:</span>
                        <span className="text-lg font-mono font-semibold text-foreground" data-testid={`text-converted-${approval.id}`}>
                          {approval.companyCurrency} {approval.convertedAmount.toFixed(2)}
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        variant="default"
                        size="sm"
                        onClick={() => handleApprove(approval)}
                        data-testid={`button-approve-${approval.id}`}
                        className="bg-chart-2 hover:bg-chart-2"
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Approve
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleReject(approval)}
                        data-testid={`button-reject-${approval.id}`}
                      >
                        <XCircle className="w-4 h-4 mr-2" />
                        Reject
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      <Dialog open={!!selectedApproval} onOpenChange={() => {
        setSelectedApproval(null);
        setComment("");
        setActionType(null);
      }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {actionType === 'approve' ? 'Approve' : 'Reject'} Expense
            </DialogTitle>
            <DialogDescription>
              {actionType === 'approve' 
                ? 'Add an optional comment to approve this expense.'
                : 'Please provide a reason for rejecting this expense.'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="comment">Comment {actionType === 'reject' && '(Required)'}</Label>
              <Textarea
                id="comment"
                placeholder={actionType === 'approve' 
                  ? 'Optional: Add approval notes...'
                  : 'Required: Explain why this expense is being rejected...'}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                data-testid="input-comment"
                rows={4}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => {
                setSelectedApproval(null);
                setComment("");
                setActionType(null);
              }}>
                Cancel
              </Button>
              <Button
                variant={actionType === 'approve' ? 'default' : 'destructive'}
                onClick={confirmAction}
                disabled={actionType === 'reject' && !comment.trim()}
                data-testid="button-confirm-action"
                className={actionType === 'approve' ? 'bg-chart-2 hover:bg-chart-2' : ''}
              >
                {actionType === 'approve' ? 'Approve' : 'Reject'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
