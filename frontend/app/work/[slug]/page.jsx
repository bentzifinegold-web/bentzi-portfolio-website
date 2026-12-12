import { notFound } from 'next/navigation'
import HomeView from '../../HomeView'
import { projects } from '../data'

export function generateStaticParams() {
  return projects.map(p => ({ slug: p.slug }))
}

export function generateMetadata({ params }) {
  const project = projects.find(p => p.slug === params.slug)
  if (!project) return {}
  const title = `${project.title} | Bentzi Finegold`
  return {
    title: project.title,
    description: project.tagline,
    openGraph: {
      title,
      description: project.tagline,
      url: `https://www.bentzifinegold.com/work/${project.slug}`,
    },
  }
}

export default function WorkPage({ params }) {
  if (!projects.some(p => p.slug === params.slug)) notFound()
  return <HomeView initialSlug={params.slug} />
}
