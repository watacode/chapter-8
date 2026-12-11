import Link from "next/link";

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="flex">
      <aside className="w-64 bg-gray-100 min-h-screen p-4">
        <Link href="/admin/posts" className="block p-4 hover:bg-blue-100">
          記事一覧
        </Link>
        <Link href="/admin/categories" className="block p-4 hover:bg-blue-100">
          カテゴリー一覧
        </Link>
      </aside>
      <div className="flex-1">{children}</div>
    </div>
  );
}