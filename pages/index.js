import { useEffect } from 'react'
import { useRouter } from 'next/router'

export default function Welcome() {
  const router = useRouter()

  useEffect(() => {
    router.replace('/home')
  }, [router])

  return null
}
