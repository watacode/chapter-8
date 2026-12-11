// 管理者_記事一覧ページ

"use client";

import Link from "next/link";

import { useState, useEffect } from "react";
import type { ApiPost } from "../../_types/ApiPost";

function AdminPostList() {
  const [posts, setPosts] = useState<ApiPost[]>([]);
  const [loading, setLoading] = useState(true);

  // APIでpostsを取得する処理をuseEffectで実行します。
  useEffect(() => {
    const fetcher = async () => {
      const res = await fetch("/api/admin/posts");
      const { posts } = await res.json();
      setPosts(posts);
      setLoading(false);
    };

    fetcher();
  }, []);

  if (loading) {
    return <p className="py-6 px-4 text-xl">読み込み中</p>;
  }

  if (posts.length === 0) {
    return <p className="py-6 px-4 text-xl">記事が見つかりませんでした</p>;
  }

  return (
    <>
      <div className="px-6 py-2">
        <div className="flex items-center justify-between my-6">
          <h2 className="text-2xl font-bold">記事一覧</h2>
          <Link href={"/admin/posts/new"}>
            <button className="bg-blue-500 text-white px-4 py-2 rounded">
              新規作成
            </button>
          </Link>
        </div>
        {posts.map((post) => (
          <Link key={post.id} href={`/admin/posts/${post.id}`}>
            <div className="flex border-b border-gray-300 pb-6 mb-6">
              <div className="ml-6 flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <p className="text-gray-500 text-xl">
                    {new Date(post.createdAt).toLocaleDateString("ja-JP", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
                <h2 className="text-xl font-bold mb-2">{post.title}</h2>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}

export default AdminPostList;
