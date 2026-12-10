// 管理者_記事の新規作成ページ

"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import type { CategoriesIndexResponse } from "@/app/api/admin/categories/route";
import PostForm from "../PostForm";

function AdminPostNew() {
  const router = useRouter();

  // 入力値の箱
  const [title, setTitle] = useState<string>("");
  const [content, setContent] = useState<string>("");
  const [thumbnailUrl, setThumbnailUrl] = useState<string>("");
  const [category, setCategory] = useState<string>("");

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
      <PostForm
        // Propsの名前={親が持っている値や関数}
        pageTitle="記事作成"
        title={title}
        setTitle={setTitle}
        content={content}
        setContent={setContent}
        thumbnailUrl={thumbnailUrl}
        setThumbnailUrl={setThumbnailUrl}
        categories={categories}
        category={category}
        setCategory={setCategory}
        error={error}
        onSubmit={newPost}
        buttonText="作成"
      />
    </div>
  );
}

export default AdminPostNew;
