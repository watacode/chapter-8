import { prisma } from "@/app/_libs/prisma";

import { NextResponse } from "next/server";

export type CategoriesIndexResponse = {
  categories: {
    id: number;
    name: string;
    createdAt: Date;
    updatedAt: Date;
  }[];
};

// 管理者_カテゴリー一覧取得API
export const GET = async () => {
  try {
    // DBからカテゴリーを取得する
    const categories = await prisma.category.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });
    // 取得したデータを管理画面に返す
    return NextResponse.json<CategoriesIndexResponse>(
      { categories },
      { status: 200 },
    );
  } catch (error) {
    if (error instanceof Error) {
      return NextResponse.json({ message: error.message }, { status: 400 });
    }
  }
};

// 管理者_カテゴリー新規作成API

export type CreateCategoryRequestBody = {
  name: string;
};

export type CreateCategoryResponse = {
  id: number;
};

export const POST = async (request: Request) => {
  try {
    const body = await request.json();

    const { name }: CreateCategoryRequestBody = body;

    const data = await prisma.category.create({
      data: {
        name,
      },
    });

    return NextResponse.json<CreateCategoryResponse>({
      id: data.id,
    });
  } catch (error) {
    if (error instanceof Error) {
      return NextResponse.json({ message: error.message }, { status: 400 });
    }
  }
};
