import { prisma } from "@/app/_libs/prisma";
import { NextResponse } from "next/server";

//管理者_記事一覧取得API
export type PostIndexResponse = {
  posts: {
    id: number;
    title: string;
    content: string;
    thumbnailUrl: string;
    createdAt: Date;
    updatedAt: Date;
    postCategories: {
      category: {
        id: number;
        name: string;
      };
    }[];
  }[];
};

export const GET = async () => {
  try {
    const posts = await prisma.post.findMany({
      include: {
        postCategories: {
          include: {
            category: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json<PostIndexResponse>({ posts }, { status: 200 });
  } catch (error) {
    if (error instanceof Error) {
      return NextResponse.json({ message: error.message }, { status: 400 });
    }
  }
};


//管理者_記事新規作成API


// 投稿作成時に送られてくるリクエストのbodyの型
export type CreatePostRequestBody = {
  title: string;
  content: string;
  categories:{id:number}[]
  thumbnailUrl:string
};

// 投稿作成APIのレスポンスの型
export type CreatePostResponse = {
  id: number;
};

export const POST = async (request: Request) => {
  try {
    const body: CreatePostRequestBody = await request.json();

    const { title, content, categories, thumbnailUrl } = body;

    const data = await prisma.post.create({
      data: {
        title,
        content,
        thumbnailUrl,
      },
    });

    for (const category of categories) {
      await prisma.postCategory.create({
        data: {
          categoryId: category.id,
          postId: data.id,
        },
      });
    }
    return NextResponse.json<CreatePostResponse>({
      id: data.id,
    });
  } catch (error) {
    if (error instanceof Error)
      return NextResponse.json({ message: error.message }, { status: 400 });
  }
};
