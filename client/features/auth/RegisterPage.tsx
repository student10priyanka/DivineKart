import Container from "@/components/layout/Container";
import AuthBanner from "./AuthBanner";
import RegisterForm from "./RegisterForm";

export default function RegisterPage() {
  return (
    <section className="pt-24 pb-16">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12">
          <AuthBanner />
          <RegisterForm />
        </div>
      </Container>
    </section>
  );
}