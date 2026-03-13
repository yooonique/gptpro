import Link from 'next/link';

const links = [
  ['Menu', '/menu'],
  ['Cart', '/cart'],
  ['Orders', '/orders'],
  ['Admin', '/admin/orders'],
] as const;

export function AppNav() {
  return (
    <nav className="flex flex-wrap gap-3 border-b py-4">
      {links.map(([label, href]) => (
        <Link key={href} href={href} className="rounded border px-3 py-1 text-sm hover:bg-slate-100">
          {label}
        </Link>
      ))}
    </nav>
  );
}
