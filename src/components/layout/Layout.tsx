import Header from "./Header"
import type { ReactNode } from "react"

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="app-layout">
      <Header />
      <main>{children}</main>
    </div>
  )
}
