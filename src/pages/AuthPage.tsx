import { useNavigate } from 'react-router-dom'
import { AuthForm } from '../components/auth/AuthForm'

export function AuthPage() {
  const navigate = useNavigate()
  return <AuthForm onSuccess={() => navigate('/')} />
}
