// 管理者_カテゴリー編集ページ

"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import CategoryForm from "../CategoryForm";

function CategoriesEdit() {
  const { id } = useParams();
  const router = useRouter();

  const [name, setName] = useState<string>("");

  // エラーメッセージの箱
  const [error, setError] = useState({
    name: "",
  });

  // APIを取得
  useEffect(() => {
    const fetcher = async () => {
      const res = await fetch(`/api/admin/categories/${id}`);
      const { category } = await res.json();
      setName(category.name);
    };

    fetcher();
  }, [id]);

  //   カテゴリー更新
  const updateCategory = async () => {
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

    await fetch(`/api/admin/categories/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: name,
      }),
    });
    router.push("/admin/categories");
  };

  // カテゴリー削除
  const deleteCategory = async () => {
    await fetch(`/api/admin/categories/${id}`, {
      method: "DELETE",
    });
    router.push("/admin/categories");
  };

  return (
    <div className="px-6 py-2">
      
      <CategoryForm
        title="カテゴリー編集"
        name={name}
        setName={setName}
        error={error}
        onSubmit={updateCategory}
        buttonText="更新"
      />

      <button
        className="bg-red-500 text-white px-4 py-2 rounded ml-2"
        onClick={deleteCategory}
      >
        削除
      </button>
    </div>
  );
}

export default CategoriesEdit;
