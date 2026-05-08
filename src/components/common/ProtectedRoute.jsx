import { Navigate } from 'react-router-dom';
import { useJobContext } from '../../context/JobContext';

export default function ProtectedRoute({ children }) {
  const { user } = useJobContext();
  if (!user) return <Navigate to="/login" replace />;
  return children;
}
