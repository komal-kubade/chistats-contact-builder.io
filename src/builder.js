import { builder } from '@builder.io/sdk'

const BUILDER_API_KEY = import.meta.env.VITE_BUILDER_PUBLIC_API_KEY

if (BUILDER_API_KEY) {
  builder.init(BUILDER_API_KEY)
}

export const isBuilderConfigured = Boolean(BUILDER_API_KEY)

/**
 * Fetches a single "data model" entry from Builder.io by model name.
 * Returns `null` if Builder isn't configured or nothing is published yet,
 * so callers can safely fall back to hardcoded defaults.
 */
export async function getBuilderContent(modelName) {
  if (!isBuilderConfigured) return null

  try {
    const content = await builder
      .get(modelName, {
        prerender: false,
        cachebust: true,
      })
      .promise()

    return content?.data ?? null
  } catch (err) {
    console.warn(`Builder.io: could not load "${modelName}" content`, err)
    return null
  }
}

export { builder }
