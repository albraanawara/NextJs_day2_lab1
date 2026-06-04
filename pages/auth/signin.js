import { getProviders, signIn } from "next-auth/react";

export default function SignIn({ providers }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
      <h1 className="text-3xl font-bold text-gray-900">Sign In</h1>
      <p className="text-gray-500">Choose a provider to sign in</p>
      <div className="flex flex-col gap-4">
        {providers &&
          Object.values(providers).map((provider) => (
            <button
              key={provider.name}
              onClick={() => signIn(provider.id)}
              className="px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 min-w-[200px]"
            >
              Sign in with {provider.name}
            </button>
          ))}
      </div>
    </div>
  );
}

export async function getServerSideProps() {
  const providers = await getProviders();
  return { props: { providers } };
}
