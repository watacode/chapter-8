// 管理者_カテゴリー新規作成

"use client";

import { useState } from "react";

import Link from "next/link";

function CategoriesNew() {
  const [name, setName] = useState<string>("");

  // エラーメッセージの箱
  const [error, setError] = useState({
    name: "",
  });

  const newCategories = async () => {
    let hasError = false;
    const newErrors = {
      name: "",
    };

    if (name === "") {
      hasError = true;
      newErrors.name = "タイトルの入力は必須です";
    } else if (name.length > 50) {
      hasError = true;
      newErrors.name = "50文字以内で入力してください";
    }

    setError(newErrors);

    console.log(newErrors);

    if (hasError) return;

    const res = await fetch("/api/admin/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: name,
      }),
    });

    const data = await res.json();
    console.log(data);

    setName("");
  };

  return (
    <div className="px-6 py-2">
      <h2 className="text-2xl font-bold my-6">カテゴリー作成</h2>

      <div className="mb-4">
        <label htmlFor="name" className="block mb-1">
          カテゴリー名
        </label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border rounded px-3 py-2"
        />
        <p className="text-red-500 text-sm">{error.name}</p>
      </div>

      <div className="flex gap-2">
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded"
          onClick={newCategories}
        >
          作成
        </button>

        <Link href={"/admin/categories"}>
          <button className="bg-blue-500 text-white px-4 py-2 rounded">
            一覧へ戻る
          </button>
        </Link>
      </div>
    </div>
  );
}

export default CategoriesNew;
