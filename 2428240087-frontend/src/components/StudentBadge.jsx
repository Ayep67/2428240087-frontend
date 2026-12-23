const npm = import.meta.env.VITE_STUDENT_NPM || '2428240087';

export default function StudentBadge() {
  return (
    <div className="student-badge" aria-label={`NPM ${npm}`}>
      <span className="student-dot" />
      <span>NPM</span>
      <strong>{npm}</strong>
    </div>
  );
}
