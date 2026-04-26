import { Image } from "./Picture.style"

export const Picture = ({ alt, src, difficulty }) => {
  return (
    <Image src={src} alt={alt} hard={difficulty} />
  )
}