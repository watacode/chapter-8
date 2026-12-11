// 管理者_記事の編集ページ

"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import type { ApiPost } from "@/app/_types/ApiPost";
import type { CategoriesIndexResponse } from "@/app/api/admin/categories/route";
import PostForm from "../PostForm";

function AdminPostEdit() {
  const { id } = useParams();
  const router = useRouter();

  const [post, setPost] = useState<ApiPost | null>(null);
  const [title, setTitle] = useState<string>("");
  const [content, setContent] = useState<string>("");
  const [thumbnailUrl, setThumbnailUrl] = useState<string>("");
  const [category, setCategory] = useState<string>("");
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

  // 記事を取得
  useEffect(() => {
    const fetcher = async () => {
      const res = await fetch(`/api/posts/${id}`);
      const { post } = await res.json();
      setPost(post);
      setTitle(post.title);
      setContent(post.content);
      setThumbnailUrl(post.thumbnailUrl);
      console.log(post);
      console.log(post.postCategories);
      setCategory(String(post.postCategories[0].categoryId));
      setCategory(post.postCategories[0].categoryId);
    };

    fetcher();
  }, [id]);

  // APIでcategoriesを取得する処理をuseEffectで実行します。
  useEffect(() => {
    const fetcher = async () => {
      const res = await fetch("/api/admin/categories");
      const { categories } = await res.json();
      setCategories(categories);
      console.log(categories);
    };

    fetcher();
  }, []);

  const updatePost = async () => {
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

    console.log(newErrors);

    if (hasError) return;

    const res = await fetch(`/api/admin/posts/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: title,
        content: content,
        thumbnailUrl: thumbnailUrl,
        categories: [{ id: Number(category) }],
      }),
    });

    const data = await res.json();
    console.log(data);

    // 成功したときだけ、一覧へ移動する
    if (res.ok) {
      router.push("/admin/posts");
    }
  };

  const deletePost = async () => {
    await fetch(`/api/admin/posts/${id}`, {
      method: "DELETE",
    });
    router.push("/admin/posts");
  };

  return (
    <div className="px-6 py-2">
      <PostForm
        // Propsの名前={親が持っている値や関数}
        pageTitle="記事編集"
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
        onSubmit={updatePost}
        buttonText="編集"
      />

      <button
        className="bg-red-500 text-white px-4 py-2 rounded ml-2"
        onClick={deletePost}
      >
        削除
      </button>
    </div>
  );
}

export default AdminPostEdit;
