import { describe, expect, it } from 'vitest'
import { builtInSentences } from './sentences'
import { topicName } from './topics'

describe('topics', () => {
  it('maps every sentence topic to a Korean label (no raw topic codes shown)', () => {
    const topics = new Set(builtInSentences.map((sentence) => sentence.topic))
    expect(topics.size).toBeGreaterThan(0)
    const unmapped = [...topics].filter((topic) => topicName(topic) === topic)
    expect(unmapped).toEqual([])
  })
})
