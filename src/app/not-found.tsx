import type { Metadata } from "next";
import Atmosphere from "@/components/shared/Atmosphere";
import SwashTitle from "@/components/shared/SwashTitle";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: { absolute: "Page not found | IDP AI Creative Studio" },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section data-hud="light" data-hud-theme="light" className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 text-ink">
      <Atmosphere />
      <div className="relative flex flex-col items-center pb-24 text-center">
        <p className="glass hud-mono mb-10 rounded-full px-4 py-2" data-blur>
          Error 404
        </p>
        <SwashTitle as="h1" main="This scene was cut" small="the page you're looking for doesn't exist." />
        <div className="mt-12 flex flex-wrap justify-center gap-3" data-blur>
          <ButtonLink href="/" variant="dark" size="lg">
            Back to home
          </ButtonLink>
          <ButtonLink href="/projects/" variant="ghost-dark" size="lg" icon="none" className="glass !text-ink">
            See projects
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
