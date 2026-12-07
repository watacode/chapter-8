// 管理者_記事の新規作成ページ

"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import type { CategoriesIndexResponse } from "@/app/api/admin/categories/route";

function AdminPostNew() {
  const router = useRouter();

  // 入力値の箱
  const [title, setTitle] = useState<string>("");
  const [content, setContent] = useState<string>("");
  const [thumbnailUrl, setThumbnailUrl] = useState<string>("");
  const [category, setCategory] = useState("");

  // 選択肢にするカテゴリー一覧の箱
  const [categories, setCategories] = useState<
    CategoriesIndexResponse["categories"]
  >([]);

  // エラーメッセージの箱
  const [error, setError] = useState({
    title: "",
    content: "",
    category: "",
    thumbnailUrl: "",
  });

  // カテゴリー一覧を取得する
  useEffect(() => {
    const fetcher = async () => {
      const res = await fetch("/api/admin/categories");
      const { categories } = await res.json();
      setCategories(categories);
    };

    fetcher();
  }, []);

  // 「作成」ボタンを押したときの処理
  const newPost = async () => {
    let hasError = false;
    const newErrors = {
      title: "",
      content: "",
      category: "",
      thumbnailUrl: "",
    };

    if (title === "") {
      hasError = true;
      newErrors.title = "タイトルの入力は必須です";
    } else if (title.length > 50) {
      hasError = true;
      newErrors.title = "50文字以内で入力してください";
    }

    if (content === "") {
      hasError = true;
      newErrors.content = "内容の入力は必須です";
    }

    if (!category) {
      hasError = true;
      newErrors.category = "カテゴリーを選んでください";
    }

    if (!thumbnailUrl.startsWith("/") && !thumbnailUrl.startsWith("http")) {
      hasError = true;
      newErrors.thumbnailUrl = "「/」か「http」で始まるURLを入力してください";
    }

    setError(newErrors);

    if (hasError) return;

    const res = await fetch("/api/admin/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: title,
        content: content,
        categories: [{ id: Number(category) }],
        thumbnailUrl: thumbnailUrl,
      }),
    });

    // 成功したときだけ、一覧へ移動する
    if (res.ok) {
      router.push("/admin/posts");
    }
  };

  return (
    <div className="px-6 py-2">
      <h2 className="text-2xl font-bold my-6">記事作成</h2>

      <div className="mb-4">
        <label htmlFor="title" className="block mb-1">
          タイトル
        </label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border rounded px-3 py-2"
        />
        <p className="text-red-500 text-sm">{error.title}</p>
      </div>

      <div className="mb-4">
        <label htmlFor="content" className="block mb-1">
          内容
        </label>
        <textarea
          id="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={6}
          className="w-full border rounded px-3 py-2"
        />
        <p className="text-red-500 text-sm">{error.content}</p>
      </div>

      <div className="mb-4">
        <label htmlFor="thumbnailUrl" className="block mb-1">
          サムネイルURL
        </label>
        <input
          type="text"
          id="thumbnailUrl"
          value={thumbnailUrl}
          onChange={(e) => setThumbnailUrl(e.target.value)}
          className="w-full border rounded px-3 py-2"
        />
        <p className="text-red-500 text-sm">{error.thumbnailUrl}</p>
      </div>

      <div className="mb-4">
        <label htmlFor="category" className="block mb-1">
          カテゴリー
        </label>

        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border rounded px-3 py-2"
        >
          <option value="">選んでください</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <p className="text-red-500 text-sm">{error.category}</p>
      </div>

      <button
        className="bg-blue-500 text-white px-4 py-2 rounded"
        onClick={newPost}
      >
        作成
      </button>
    </div>
  );
}

export default AdminPostNew;
