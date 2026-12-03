import { Button, SelectionFrame } from "@/components/ui/primitives";

export const metadata = { title: "Page not found", description: "This page could not be found on the Echobeam website.", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="relative z-10 flex min-h-[80svh] items-center pt-24">
      <div className="container-x">
        <p className="text-sm text-muted">404</p>
        <SelectionFrame className="mt-6 inline-block px-6 py-5">
          <h1 className="t-display">This page <span className="text-soft">wandered off.</span></h1>
        </SelectionFrame>
        <div className="mt-10">
          <Button href="/">Back to home</Button>
        </div>
      </div>
    </section>
  );
}
