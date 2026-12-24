import AuthForm from "@/components/forms/AuthForm";

export const metadata = { title: "Create account — BWS Buy Wholesale" };

export default function SignupPage() {
  return (
    <main className="container page">
      <AuthForm mode="signup" />
    </main>
  );
}
