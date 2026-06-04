import ErrorComponent from "@/components/ErrorComponent";

export default function CustomError({ statusCode }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-lg mb-4">
        <h1 className="text-xl font-semibold">
          {statusCode
            ? `An error ${statusCode} occurred on server`
            : "An error occurred on client"}
        </h1>
      </div>
      <ErrorComponent />
    </div>
  );
}

CustomError.getLayout = function (page) {
  return <>{page}</>;
};
