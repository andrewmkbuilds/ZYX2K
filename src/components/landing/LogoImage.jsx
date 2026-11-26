import { buildTransformUrl, parseWixMediaUrl } from "@/components/ui/image-helpers";

const LOGO =
  "https://media.base44.com/images/public/user_6ae4e8646b1c64cbda14b621/286c7ec2e817e9cdc688ccf36340e1b1_928940122_18217648981362046_1604893509558532251_n.jpg";

// Server-rendered <img> on the platform's image pipeline: AVIF/WebP negotiated
// at request time, resized to the rendered size, no JS measurement needed.
const parsed = parseWixMediaUrl(LOGO);
const sized = (width) =>
  parsed ? buildTransformUrl(parsed, { width, quality: 82, crop: false }) : LOGO;

const SRC = sized(800);
const SRC_SET = parsed ? `${sized(420)} 420w, ${sized(800)} 800w` : undefined;

export default function LogoImage() {
  return (
    <img
      src={SRC}
      srcSet={SRC_SET}
      sizes="(min-width: 640px) 32vw, 76vw"
      alt="ZYX2K"
      width={800}
      height={800}
      loading="eager"
      fetchpriority="high"
      decoding="async"
      className="logo-in block aspect-square w-full object-contain mix-blend-screen"
    />
  );
}