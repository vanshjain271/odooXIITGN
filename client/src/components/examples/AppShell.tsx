import AppShell from '../AppShell';

export default function AppShellExample() {
  return (
    <AppShell 
      role="Employee" 
      userName="Sarah Johnson" 
      userInitials="SJ"
      onLogout={() => console.log('Logout triggered')}
    >
      <div className="p-6">
        <h1 className="text-2xl font-semibold mb-4">Dashboard Content</h1>
        <p className="text-muted-foreground">This is where the dashboard content would appear.</p>
      </div>
    </AppShell>
  );
}
