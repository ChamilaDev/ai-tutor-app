import { CAFE, SCENES, TUTOR } from '@/data/demo'
import type { CustomScene } from '@/lib/tutor'
import { useScenes } from '@/store/scenes'

/** Everything the chat shows about the scene being played. */
export interface ChatScene {
  id: string
  /** Title for saved words and the end card */
  title: string
  name: string
  role: string
  initials: string
  tint: string
  /** Short labels for the pills in the header */
  goals: string[]
  caption: string
  summary: string
}

/** The scene asked for in the URL if it can be played, otherwise the current one. */
export function pickScene(wanted: string | null): string {
  const { status, customScenes } = useScenes.getState()
  if (wanted === 'custom' && customScenes.length > 0) return 'custom'
  const open = SCENES.filter((s) => status[s.id] !== 'locked')
  return (open.find((s) => s.id === wanted) ?? open.find((s) => status[s.id] === 'current') ?? SCENES[2]).id
}

export function describeScene(id: string, custom: CustomScene | undefined): ChatScene {
  const index = SCENES.findIndex((s) => s.id === id)
  const scene = SCENES.at(index)
  if (id === 'cafe') {
    return {
      id,
      title: 'At a café',
      name: TUTOR.name,
      role: TUTOR.role,
      initials: TUTOR.initials,
      tint: TUTOR.tint,
      goals: CAFE.objectives,
      caption: `Scene ${index + 1} · Order breakfast, then pay`,
      summary: 'You ordered breakfast and paid, all in Spanish.',
    }
  }
  if (index === -1 || !scene) {
    const { title, who, goals } = custom ?? { title: 'Your scene', who: TUTOR.name, goals: [] }
    return {
      id,
      title,
      name: title,
      role: who,
      initials: TUTOR.initials,
      tint: TUTOR.tint,
      goals,
      caption: 'Your own scene',
      summary: `You finished “${title}”, all in Spanish.`,
    }
  }
  const { title, who, initials, tint, goals } = scene
  return {
    id,
    title,
    name: title,
    role: who,
    initials,
    tint,
    goals,
    caption: `Scene ${index + 1} · ${title}`,
    summary: `You finished “${title}”, all in Spanish.`,
  }
}
