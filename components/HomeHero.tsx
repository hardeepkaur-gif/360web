import Image from "next/image";

type HomeHeroProps = {
  innerHtml: string;
};

export function HomeHero({ innerHtml }: HomeHeroProps) {
  return (
    <section className="hero hero--editorial" id="home">
      <div className="hero__bg">
        <Image
          src="/assets/images/hero-home-cover.webp"
          alt="360 Web Solutions London digital marketing team collaborating in a modern office"
          fill
          sizes="(min-width:1200px) 1335px, 100vw"
          quality={65}
          className="hero__bg-image"
          style={{ objectFit: "cover" }}
          fetchPriority="high"
          preload
        />
        <div className="hero__bg-overlay" aria-hidden="true" />
        <span className="hero__watermark" aria-hidden="true">
          360
        </span>
      </div>
      <div
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{ __html: innerHtml }}
        suppressHydrationWarning
      />
    </section>
  );
}
