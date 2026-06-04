import { useRouter } from "next/router";

export default function ErrorComponent() {
  const router = useRouter();
  const backToHome = () => router.replace("/");

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-lg mb-6">
        <h1 className="text-xl font-semibold">Oops, Something Wrong</h1>
      </div>
      <button
        onClick={backToHome}
        className="w-full max-w-xs bg-gray-900 text-white rounded-lg px-4 py-2 hover:bg-gray-800"
      >
        Back
      </button>
    </div>
  );
}
