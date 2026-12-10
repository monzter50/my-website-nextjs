"use client";
import React, { createContext, ReactNode, useState, Dispatch, SetStateAction } from "react";

export interface Dictionary {
  introduction?: {
    title?: string
    subtitle?: string
    followme?: string
    eyebrow?: string
    cta?: string
    cv?: string
  }
  nav?: {
    home?: string
    aboutme?: string
    skills?: string
    experiences?: string
    blog?: string
    project?: string
    menu?: string
    close?: string
    primary?: string
  }
  aboutme?: {
    title?: string
    description?: string
    more?: string
  }
  experiences?: {
    title?: string
  }
  about?: {
    title?: string
    description?: string
    contact?: string
    downloadCv?: string
    summary?: string
    summaryText?: string
    location?: string
    languages?: string
    languagesText?: string
    education?: string
    certifications?: string
    experience?: string
    skills?: string
    groups?: Record<string, string>
    projects?: string
    allProjects?: string
    writing?: string
    writingDescription?: string
    allPosts?: string
  }
  posts?: {
    title?: string
    more?: string
    empty?: string
    minRead?: string
    copy?: string
    copied?: string
    diagram?: string
    diagramError?: string
    diagramViewer?: {
      open?: string
      close?: string
      zoomIn?: string
      zoomOut?: string
      reset?: string
    }
    callout?: {
      info?: string
      tip?: string
      warning?: string
      danger?: string
    }
  }
  notes?: {
    title?: string
    description?: string
    empty?: string
    back?: string
    topic?: string
    tags?: string
    draft?: string
  }
  projects?: {
    title?: string
    more?: string
    card?: Record<string, string>
  }
  skills?: {
    title?: string
  }
  theme?: {
    label?: string
    light?: string
    dark?: string
    system?: string
  }
  notFound?: {
    title?: string
    description?: string
    back?: string
  }
  footer?: {
    rights?: string
  }
  [key: string]: unknown
}

interface IContext {
  state: Dictionary
  setState: Dispatch<SetStateAction<Dictionary>>
  lng: "es-MX" | "en-US"
}

export const LocaleContext = createContext<IContext | null>(null);

export function LocaleProvider({ children, dictionary = {}, lng = "es-MX" }: {
  children: ReactNode
  dictionary: Dictionary
  lng: "es-MX" | "en-US"
}) {
  const [ state, setState ] = useState<Dictionary>(dictionary);

  return (
    <LocaleContext.Provider
      value={{
        state,
        setState,
        lng
      }}>
      {children}
    </LocaleContext.Provider>
  );
}
