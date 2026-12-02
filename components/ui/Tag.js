export default function Tag({ children }) {
  return (
    <li className="rounded bg-white/5 px-2 py-1 text-xs font-medium text-muted">
      {children}
    </li>
  );
}
