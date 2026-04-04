import { useState } from 'react';
import { useAuth } from '../model/useAuth';
import Button from '@shared/ui/Button/Button';
import Input from '@shared/ui/Input/Input';

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, loading, error } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      alert('Login exitoso');
      // Aquí puedes redirigir a /courses usando useNavigate
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <div className="text-red-500">{error}</div>}
      
      <Input
        label="Correo electrónico"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="test@example.com"
        required
      />
      
      <Input
        label="Contraseña"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="123456"
        required
      />
      
      <Button label={loading ? 'Cargando...' : 'Ingresar'} type="submit" disabled={loading} />
    </form>
  );
};

export default LoginForm;