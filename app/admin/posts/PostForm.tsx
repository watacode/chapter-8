type PostFormProps = {
  pageTitle: string;
  title: string;
  setTitle: (value: string) => void;
  content: string;
  setContent: (value: string) => void;
  thumbnailUrl: string;
  setThumbnailUrl: (value: string) => void;
  categories: {
    id: number;
    name: string;
  }[];
  category:     string;
  setCategory: (value: string) => void;

  error: {
    title: string;
    content: string;
    category: string;
    thumbnailUrl: string;
  };
  onSubmit: () => void;
  buttonText: string;
};

function PostForm({
  pageTitle,
  title,
  setTitle,
  content,
  setContent,
  thumbnailUrl,
  setThumbnailUrl,
  categories,
  category,
  setCategory,
  error,
  onSubmit,
  buttonText,
}: PostFormProps) {
  return (
    <>
      <h2 className="text-2xl font-bold my-6">{pageTitle}</h2>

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
        onClick={onSubmit}
      >
        {buttonText}
      </button>
    </>
  );
}

export default PostForm;
