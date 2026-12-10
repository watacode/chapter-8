// 管理者_カテゴリー新規作成

"use client";

import { useState } from "react";

import Link from "next/link";

import CategoryForm from "../CategoryForm";
import { title } from "process";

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
      <CategoryForm
        title="カテゴリー作成"
        name={name}
        setName={setName}
        error={error}
        onSubmit={newCategories}
        buttonText="作成"
      />

      <Link href={"/admin/categories"}>
        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          一覧へ戻る
        </button>
      </Link>
    </div>
  );
}

export default CategoriesNew;
