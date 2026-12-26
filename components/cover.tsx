import Image from 'next/image'

const artwork: Record<string, number> = {
  'mia-tradie': 0,
  flyingkiwi: 1,
  'collector-car-depot': 2,
  'urdu-language-services': 3,
}

export function Cover({slug}:{slug:string}) {
  const quadrant = artwork[slug]
  return <span className="cover" data-art={quadrant ?? slug} aria-hidden>
    {quadrant !== undefined
      ? <Image src="/projects.webp" unoptimized width={1536} height={1024} alt="" loading="lazy" />
      : <span className="cover-interface"><i /><i /><i /><i /></span>}
  </span>
}
