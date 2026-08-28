import React from "react"
import { BookA } from "./pages/BookA"
import { BookB } from "./pages/BookB"
import { BookSplit } from "./pages/BookSplit"
import { Go } from "./pages/Go"
import { Home } from "./pages/Home"
import { Legal } from "./pages/Legal"
import { Letter } from "./pages/Letter"
import { NotFound } from "./pages/NotFound"
import { ThankYou } from "./pages/ThankYou"
import { SlidesIndex } from "./pages/slides/Index"
import { PreCall } from "./pages/slides/PreCall"
import { Vsl } from "./pages/slides/Vsl"

const App: React.FC = () => {
  const path = window.location.pathname.replace(/\/+$/, "") || "/"

  let page: React.ReactNode
  switch (path) {
    case "/":
      page = <Home />
      break
    case "/go":
      page = <Go />
      break
    case "/book":
      page = <BookSplit />
      break
    case "/book-a":
      page = <BookA />
      break
    case "/book-b":
      page = <BookB />
      break
    case "/thank-you":
      page = <ThankYou />
      break
    case "/letter":
      page = <Letter />
      break
    case "/privacy":
      page = <Legal kind="privacy" />
      break
    case "/terms":
      page = <Legal kind="terms" />
      break
    case "/slides":
      page = <SlidesIndex />
      break
    case "/slides/vsl":
      page = <Vsl />
      break
    case "/slides/precall":
      page = <PreCall />
      break
    default:
      page = <NotFound />
  }

  return (
    <div className="bg-paper">
      <div className="noise-overlay" aria-hidden />
      {page}
    </div>
  )
}

export default App
