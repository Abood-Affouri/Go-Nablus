type AuthImageProps = {
  imageSrc: string
  altText: string
  title: string
}

function AuthImage({ imageSrc, altText, title }: AuthImageProps) {
  return (
    <div className="relative rounded-2xl min-h-[250px] md:min-h-[450px] flex-1 overflow-hidden">
      <img
        src={imageSrc}
        alt={altText}
        className="w-full h-full object-cover"
      />

      <h2 className="absolute inset-0 w-full h-full object-cover">{title}</h2>
    </div>
  )
}

export default AuthImage
