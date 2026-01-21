import { Tpreload } from "./preload"

declare global {
    interface window {
        electron: Tpreload
    }
    declare module '*.svg' {
        import { FC, SVGProps } from 'react'
        const content: FC<SVGProps<SVGElement>>
        export default content
      }
      
}