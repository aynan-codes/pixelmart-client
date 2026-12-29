import Link from "next/link";
import Container from "@/components/shared/Container";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <Container className="text-center">
        <h1 className="text-8xl font-extrabold text-primary">404</h1>

        <h2 className="mt-5 text-3xl font-bold">
          Page Not Found
        </h2>

        <p className="mx-auto mt-4 max-w-md text-muted-foreground">
          Sorry! The page you are looking for does not exist or may have been moved.
        </p>

        <Link
          href="/"
          className="mt-8 inline-block rounded-xl bg-primary px-7 py-3 font-semibold text-primary-foreground transition-colors hover:bg-brand-purple/90"
        >
          Back to Home
        </Link>
      </Container>
    </main>
  );
}