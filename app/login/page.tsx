import { authenticated } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Armillary } from "../sky";
import { LoginForm } from "./login-form";
import "./login.css";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  if (await authenticated()) redirect("/");
  return <main className="shell login-shell">
    <p className="brand"><Armillary />Atlas</p>
    <h1>학습 시작하기</h1>
    <p className="muted">개인 계정으로 로그인해 주세요.</p>
    <LoginForm />
  </main>;
}
