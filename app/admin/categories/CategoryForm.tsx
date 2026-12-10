type CategoryFormProps = {
  title: string;
  name: string;
  setName: (value: string) => void;
  error: {
    name: string;
  };
  onSubmit: () => void;
  buttonText: string;
};

function CategoryForm({
  title,
  name,
  setName,
  error,
  onSubmit,
  buttonText,
}: CategoryFormProps) {
  return (
    <>
      <div className="mb-4">
      <h2 className="text-2xl font-bold my-6">{title}</h2>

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
      
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded"
        onClick={onSubmit}
      >
        {buttonText}
      </button>
    </>
  );
}

export default CategoryForm;
