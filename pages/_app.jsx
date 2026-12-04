import '../styles/globals.css';
import { CashoraProvider, useCashora } from '../hooks/useCashora';
import Toast from '../components/Toast';

function ToastLayer() {
  const { toast } = useCashora();
  if (!toast) return null;
  return <Toast key={toast.id} message={toast.message} type={toast.type} />;
}

export default function App({ Component, pageProps }) {
  return (
    <CashoraProvider>
      <div className="app-shell">
        <Component {...pageProps} />
        <ToastLayer />
      </div>
    </CashoraProvider>
  );
}
