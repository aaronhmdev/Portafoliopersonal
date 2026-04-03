declare module 'react-countup' {
  import React from 'react'
  
  export interface CountUpProps {
    end: number
    start?: number
    duration?: number
    decimals?: number
    decimal?: string
    separator?: string
    prefix?: string
    suffix?: string
    useEasing?: boolean
    easingFn?: (t: number) => number
    formattingFn?: (value: number) => string
    enableScrollSpy?: boolean
    scrollSpyDelay?: number
    scrollSpyOnce?: boolean
    className?: string
    onEnd?: () => void
    onStart?: () => void
    onPauseResume?: () => void
    onReset?: () => void
    onUpdate?: (value: number) => void
    key?: string | number
  }
  
  const CountUp: React.FC<CountUpProps>
  export default CountUp
}

declare module 'react-intersection-observer' {
  export interface IntersectionOptions {
    root?: Element | null
    rootMargin?: string
    threshold?: number | number[]
    triggerOnce?: boolean
    skip?: boolean
    initialInView?: boolean
  }

  export interface InViewHookResponse {
    ref: React.RefObject<HTMLElement>
    inView: boolean
    entry?: IntersectionObserverEntry
  }

  export function useInView(options?: IntersectionOptions): InViewHookResponse
}

declare module 'sonner' {
  export interface ToastOptions {
    id?: string | number
    duration?: number
    position?: 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'
    descriptionClassName?: string
    className?: string
    style?: React.CSSProperties
    unstyled?: boolean
    closeButton?: boolean
    icon?: React.ReactNode
  }

  export interface Toast extends ToastOptions {
    message: React.ReactNode | string
    type?: 'success' | 'error' | 'loading' | 'blank' | 'custom'
    dismissible?: boolean
    actionButtonStyle?: React.CSSProperties
  }

  export const toast: {
    (message: React.ReactNode | string, options?: ToastOptions): string | number
    success: (message: React.ReactNode | string, options?: ToastOptions) => string | number
    error: (message: React.ReactNode | string, options?: ToastOptions) => string | number
    loading: (message: React.ReactNode | string, options?: ToastOptions) => string | number
    custom: (component: React.ReactNode, options?: ToastOptions) => string | number
  }

  export interface ToasterProps {
    position?: 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'
    reverseOrder?: boolean
    gutter?: number
    containerClassName?: string
    containerStyle?: React.CSSProperties
    toastOptions?: ToastOptions
    theme?: 'light' | 'dark' | 'system'
    expand?: boolean
    richColors?: boolean
    closeButton?: boolean
    icons?: Record<string, React.ReactNode>
  }

  export const Toaster: React.FC<ToasterProps>
}

declare module 'swiper/react' {
  import React from 'react'

  export const Swiper: React.FC<any>
  export const SwiperSlide: React.FC<any>
}

declare module 'swiper/modules' {
  export const Navigation: any
  export const Pagination: any
  export const Autoplay: any
  export const EffectCoverflow: any
}
