import AuthForm from "@/components/forms/AuthForm";

export const metadata = { title: "Sign in — BWS Buy Wholesale" };

export default function LoginPage() {
  return (
    <main className="container page">
      <AuthForm mode="login" />
    </main>
  );
}
