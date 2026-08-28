import React from "react"
import { SlideDeck } from "../../components/SlideDeck"
import { PRECALL_META, PRECALL_SLIDES } from "../../slides/precall"

export const PreCall: React.FC = () => <SlideDeck meta={PRECALL_META} slides={PRECALL_SLIDES} />
