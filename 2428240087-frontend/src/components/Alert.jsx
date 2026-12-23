import { AlertCircle, CheckCircle2, Info } from 'lucide-react';

export default function Alert({ type = 'error', children }) {
  if (!children) return null;
  const Icon = type === 'success' ? CheckCircle2 : type === 'info' ? Info : AlertCircle;
  return <div className={`alert alert-${type}`} role="alert"><Icon size={17} /><span>{children}</span></div>;
}
