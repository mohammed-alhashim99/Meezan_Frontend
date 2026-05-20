import { useLocation, useNavigate } from 'react-router-dom';

export default function DashboardPage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state?.transactions) {
    navigate('/');
    return null;
  }

  return (
    <main className="dashboard-page">
      <h1>لوحة التحكم</h1>
      <p>قريباً — اليوم التاسع</p>
    </main>
  );
}
