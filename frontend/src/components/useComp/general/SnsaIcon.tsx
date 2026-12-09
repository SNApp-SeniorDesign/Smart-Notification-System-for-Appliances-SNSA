type SnsaIconProps = {
  size?: number
  color?: string
  className?: string
}

export function SnsaIcon({
  size = 64,
  color = "currentColor",
  className,
}: SnsaIconProps) {
  const dimension = className ? undefined : size

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      width={dimension}
      height={dimension}
      className={className}
      aria-label="SNSA logo"
      role="img"
    >
      <g fill="none" stroke={color} strokeLinecap="butt">
        <g strokeWidth="32">
          <path d="M 69.327 226.434 A 189 189 0 0 1 226.434 69.327" />
          <path d="M 285.566 69.327 A 189 189 0 0 1 442.673 226.434" />
          <path d="M 442.673 285.566 A 189 189 0 0 1 285.566 442.673" />
          <path d="M 226.434 442.673 A 189 189 0 0 1 69.327 285.566" />
        </g>

        <g strokeWidth="29">
          <path d="M 132.568 181.835 A 144 144 0 0 1 273.549 113.073" />
          <path d="M 330.165 132.568 A 144 144 0 0 1 398.927 273.549" />
          <path d="M 379.432 330.165 A 144 144 0 0 1 238.451 398.927" />
          <path d="M 181.835 379.432 A 144 144 0 0 1 113.073 238.451" />
        </g>

        <g strokeWidth="25">
          <path d="M 160.015 254.325 A 96 96 0 0 1 200.937 177.361" />
          <path d="M 257.675 160.015 A 96 96 0 0 1 334.639 200.937" />
          <path d="M 351.985 257.675 A 96 96 0 0 1 311.063 334.639" />
          <path d="M 254.325 351.985 A 96 96 0 0 1 177.361 311.063" />
        </g>
      </g>

      <circle cx="256" cy="256" r="49" fill={color} />
    </svg>
  )
}
