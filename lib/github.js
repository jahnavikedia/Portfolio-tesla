/**
 * GitHub API utilities for fetching contribution data and repository information
 */

const GITHUB_TOKEN = process.env.GITHUB_TOKEN
const GITHUB_USERNAME = process.env.GITHUB_USERNAME

/**
 * Fetch GitHub contribution calendar (heatmap data)
 */
export async function fetchContributionCalendar(username = GITHUB_USERNAME) {
  if (!GITHUB_TOKEN) {
    console.warn('GITHUB_TOKEN not configured')
    return null
  }

  const query = `
    query($username: String!) {
      user(login: $username) {
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                color
              }
            }
          }
        }
      }
    }
  `

  try {
    const response = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GITHUB_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query,
        variables: { username }
      }),
      next: { revalidate: 3600 } // Cache for 1 hour
    })

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`)
    }

    const data = await response.json()

    if (data.errors) {
      console.error('GitHub GraphQL errors:', data.errors)
      return null
    }

    return data.data.user.contributionsCollection.contributionCalendar
  } catch (error) {
    console.error('Error fetching contribution calendar:', error)
    return null
  }
}

/**
 * Fetch pinned repositories
 */
export async function fetchPinnedRepos(username = GITHUB_USERNAME) {
  if (!GITHUB_TOKEN) {
    console.warn('GITHUB_TOKEN not configured')
    return []
  }

  const query = `
    query($username: String!) {
      user(login: $username) {
        pinnedItems(first: 6, types: REPOSITORY) {
          nodes {
            ... on Repository {
              name
              description
              stargazerCount
              forkCount
              primaryLanguage {
                name
                color
              }
              updatedAt
              url
              homepageUrl
              owner {
                login
              }
            }
          }
        }
      }
    }
  `

  try {
    const response = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GITHUB_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query,
        variables: { username }
      }),
      next: { revalidate: 3600 } // Cache for 1 hour
    })

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`)
    }

    const data = await response.json()

    if (data.errors) {
      console.error('GitHub GraphQL errors:', data.errors)
      return []
    }

    return data.data.user.pinnedItems.nodes
  } catch (error) {
    console.error('Error fetching pinned repos:', error)
    return []
  }
}

/**
 * Fetch repository README
 */
export async function fetchRepoReadme(owner, repo) {
  try {
    const response = await fetch(
      `https://raw.githubusercontent.com/${owner}/${repo}/main/README.md`,
      {
        next: { revalidate: 3600 } // Cache for 1 hour
      }
    )

    if (!response.ok) {
      // Try master branch if main doesn't exist
      const masterResponse = await fetch(
        `https://raw.githubusercontent.com/${owner}/${repo}/master/README.md`,
        {
          next: { revalidate: 3600 }
        }
      )

      if (!masterResponse.ok) {
        return null
      }

      return await masterResponse.text()
    }

    return await response.text()
  } catch (error) {
    console.error('Error fetching README:', error)
    return null
  }
}

/**
 * Fetch repository commits (latest 10)
 */
export async function fetchRepoCommits(owner, repo) {
  if (!GITHUB_TOKEN) {
    console.warn('GITHUB_TOKEN not configured')
    return []
  }

  try {
    const response = await fetch(
      `https://api.github.com/repos/${owner}/${repo}/commits?per_page=10`,
      {
        headers: {
          'Authorization': `Bearer ${GITHUB_TOKEN}`,
          'Accept': 'application/vnd.github.v3+json',
        },
        next: { revalidate: 3600 } // Cache for 1 hour
      }
    )

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`)
    }

    const commits = await response.json()

    return commits.map(commit => ({
      sha: commit.sha,
      message: commit.commit.message,
      author: commit.commit.author.name,
      date: commit.commit.author.date,
      url: commit.html_url
    }))
  } catch (error) {
    console.error('Error fetching commits:', error)
    return []
  }
}

/**
 * Calculate time ago from date
 */
export function timeAgo(date) {
  const now = new Date()
  const past = new Date(date)
  const diffInMs = now - past
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24))

  if (diffInDays === 0) return 'today'
  if (diffInDays === 1) return 'yesterday'
  if (diffInDays < 7) return `${diffInDays} days ago`
  if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`
  if (diffInDays < 365) return `${Math.floor(diffInDays / 30)} months ago`
  return `${Math.floor(diffInDays / 365)} years ago`
}
