import LoginPage from '../LoginPage';

export default function LoginPageExample() {
  return <LoginPage onLogin={(role) => console.log('Logged in as:', role)} />;
}
