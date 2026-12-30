export interface Release {
  tag: string
  url: string
}

// Latest GitHub release, fetched on the server and cached for an hour (ISR), so visitors never call the GitHub API.
// Returns null when GitHub can't be reached; the status bar then leaves the version out.
export async function getLatestRelease(): Promise<Release | null> {
  try {
    const res = await fetch('https://api.github.com/repos/FranzSinaga/portfolio-v2/releases/latest', {
      headers: { Accept: 'application/vnd.github+json' },
      next: { revalidate: 3600 }
    })
    if (!res.ok) return null
    const data = (await res.json()) as { tag_name: string; html_url: string }
    return { tag: data.tag_name, url: data.html_url }
  } catch {
    return null
  }
}
