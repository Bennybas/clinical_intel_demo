"use client"

import type React from "react"

import { useState } from "react"
import { TrialContext, trialData } from "./trial-selector"

export function TrialContextProvider({ children }: { children: React.ReactNode }) {
  const [selectedTrial, setSelectedTrial] = useState(trialData[0])

  return <TrialContext.Provider value={{ selectedTrial, setSelectedTrial }}>{children}</TrialContext.Provider>
}
