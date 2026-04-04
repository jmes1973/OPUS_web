import LoginForm from '../../features/auth/login/ui/LoginForm';

const LoginPage = () => {
  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">Iniciar sesión</h1>
      <LoginForm />
    </div>
  );
};
export default LoginPage;