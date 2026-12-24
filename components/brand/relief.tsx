import Image from 'next/image'

export function Relief() {
  return (
    <Image
      src="/brand/relief.svg"
      alt=""
      width={1640}
      height={800}
      preload
      className="pointer-events-none absolute top-[-2.5rem] left-1/2 -z-1 w-[80rem] max-w-none translate-x-[-71.3%] translate-y-[-8.6%] md:w-[111.5rem] md:mask-[linear-gradient(to_right,transparent_38%,black_65%),linear-gradient(to_bottom,transparent_62%,black_85%)] lg:top-16 lg:left-[calc(100%+3.75rem)] lg:mask-[linear-gradient(to_right,transparent_27%,black_51%),linear-gradient(to_bottom,transparent_62%,black_85%)]"
    />
  )
}
