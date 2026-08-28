import React from "react"
import { SlideDeck } from "../../components/SlideDeck"
import { VSL_META, VSL_SLIDES } from "../../slides/vsl"

export const Vsl: React.FC = () => <SlideDeck meta={VSL_META} slides={VSL_SLIDES} />
