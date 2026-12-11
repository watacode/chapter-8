// 管理者_カテゴリー一覧ページ
"use client";

import Link from "next/link";

import { useState, useEffect } from "react";
import type { CategoriesIndexResponse } from "@/app/api/admin/categories/route";

// カテゴリー一覧ページ
function CategoriesList() {
  const [categories, setCategories] = useState<
    CategoriesIndexResponse["categories"]
  >([]);
  const [loading, setLoading] = useState(true);

  // APIでcategoriesを取得する処理をuseEffectで実行します。
  useEffect(() => {
    const fetcher = async () => {
      const res = await fetch("/api/admin/categories");
      const { categories } = await res.json();
      setCategories(categories);
      setLoading(false);
    };

    fetcher();
  }, []);

  if (loading) {
    return <p className="py-6 px-4 text-xl">読み込み中</p>;
  }

  if (categories.length === 0) {
    return (
      <p className="py-6 px-4 text-xl">カテゴリーが見つかりませんでした</p>
    );
  }

  return (
    <>
      <div className="px-6 py-2">
        <div className="flex items-center justify-between my-6">
          <h2 className="text-2xl font-bold">カテゴリー一覧</h2>
          <Link href={"/admin/categories/new"}>
            <button className="bg-blue-500 text-white px-4 py-2 rounded">
              新規作成
            </button>
          </Link>
        </div>
        {categories.map((category) => (
          <Link key={category.id} href={`/admin/categories/${category.id}`}>
            <div className="border-b border-gray-300 p-4 hover:bg-gray-100 cursor-pointer">
              <div className="text-xl font-bold">{category.name}</div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}

export default CategoriesList;
