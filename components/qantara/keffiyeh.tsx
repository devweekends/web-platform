import { useId } from "react"

/**
 * A band of keffiyeh weave: heavy stripes, a row of olive leaves and the
 * fishing net. The real cloth is black and white, and so is Dev Weekends.
 */
export function Keffiyeh({ className = "" }: { className?: string }) {
  const id = useId()
  return (
    <svg className={`block h-[104px] w-full ${className}`} aria-hidden="true">
      <defs>
        <pattern id={id} width="32" height="104" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeLinecap="square">
            <path d="M0 3H32M0 49H32" strokeWidth="5" />
            <path d="M0 10H32M0 42H32" strokeWidth="1.5" />
            <path d="M0 26H32" strokeWidth="1.5" />
            <path d="M0 56 16 80 32 56M0 104 16 80 32 104" strokeWidth="2" />
            <path d="M11.5 73.3 16 80 20.5 73.3M11.5 86.7 16 80 20.5 86.7M-4 50 0 56 4 62M28 62 32 56 36 50M-4 110 0 104 4 98M28 98 32 104 36 110" strokeWidth="5" />
          </g>
          <g fill="currentColor">
            <path d="M2 25Q3 16 14 14Q13 24 2 25ZM18 25Q19 16 30 14Q29 24 18 25ZM2 27Q3 36 14 38Q13 28 2 27ZM18 27Q19 36 30 38Q29 28 18 27Z" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="104" fill={`url(#${id})`} />
    </svg>
  )
}
