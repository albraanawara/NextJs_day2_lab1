import ErrorComponent from "@/components/ErrorComponent";

export default function Custom404() {
  return (
    <div>
      <ErrorComponent />
    </div>
  );
}

Custom404.getLayout = function (page) {
  return <>{page}</>;
};
