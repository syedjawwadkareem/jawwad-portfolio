import Image from 'next/image'

export function Cover({index,selected=false}:{index:number,selected?:boolean}) {
  return <span className={selected?'cover selected':'cover'} data-art={index}>
    <Image src="/projects.webp" unoptimized width={1536} height={1024} alt="" loading="lazy" />
  </span>
}
