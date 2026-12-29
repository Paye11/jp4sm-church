import Image from 'next/image'
import type { StaticImageData } from 'next/image'
import { Reveal } from '@/components/reveal'

import event1Image from '../images2/event 1.jpeg'
import grassfieldCrusadeImage from '../images2/GrassfieldCommunity/Grassifield Community Crusade.jpg'
import yekepaCrusadeImage from '../images2/Yekepacrusade/Yekepacrusade.jpg'
import brewervilleCrusadeImage from '../images2/brewervillecrusade/brewervillecrusade.jpg'
import missionToYouthImage from '../images2/MissiontoYouth/MissiontoYouth.jpg'
import churchPlantingImage from '../images2/churchplanting_in_yekepa/Church planting in Yekepa.jpg'
import brewervilleChurchImage from '../images2/brewervillechurch/Brewerville Church.jpg'

type EventCard = {
  title: string
  meta: string
  description: string
  image: StaticImageData
}

type EventGroup = {
  heading: string
  blurb: string
  events: EventCard[]
}

const eventGroups: EventGroup[] = [
  {
    heading: 'Upcoming Events',
    blurb: 'What is next on our calendar.',
    events: [
      {
        title: 'Next Outreach',
        meta: 'Date to be announced',
        description:
          'Our next outreach is being planned. Full details will be posted here soon.',
        image: event1Image,
      },
    ],
  },
  {
    heading: 'Past Events',
    blurb: 'A look back at what God has done.',
    events: [
      {
        title: 'Grassfield Community Crusade',
        meta: 'Past event',
        description:
          'A community crusade reaching families in Grassfield with the Gospel.',
        image: grassfieldCrusadeImage,
      },
      {
        title: 'Yekepa Crusade',
        meta: 'Past event',
        description: 'Gospel outreach in the Yekepa community.',
        image: yekepaCrusadeImage,
      },
      {
        title: 'Brewerville Crusade',
        meta: 'Past event',
        description: 'A crusade gathering the Brewerville community.',
        image: brewervilleCrusadeImage,
      },
      {
        title: 'Mission to Youth',
        meta: 'Past event',
        description: 'Reaching young people with the hope of the Gospel.',
        image: missionToYouthImage,
      },
      {
        title: 'Church Planting in Yekepa',
        meta: 'Past event',
        description: 'Establishing a local church in Yekepa.',
        image: churchPlantingImage,
      },
      {
        title: 'Brewerville Church',
        meta: 'Past event',
        description: 'A congregation established and growing in Brewerville.',
        image: brewervilleChurchImage,
      },
    ],
  },
]

export function EventsSection() {
  return (
    <section className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="font-heading text-sm font-semibold uppercase tracking-wider text-gold">
              Our Events
            </p>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="mt-3 font-heading text-3xl font-bold text-foreground text-balance sm:text-4xl">
              What is happening at JP4SM
            </h2>
          </Reveal>
        </div>

        <div className="mt-16 space-y-16">
          {eventGroups.map((group) => (
            <div key={group.heading}>
              <Reveal>
                <h3 className="font-heading text-2xl font-bold text-foreground">
                  {group.heading}
                </h3>
                <p className="mt-2 text-muted-foreground">{group.blurb}</p>
              </Reveal>

              <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {group.events.map((event, i) => (
                  <Reveal
                    key={event.title}
                    delay={(i % 3) as 0 | 1 | 2}
                    as="article"
                  >
                    <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <Image
                          src={event.image}
                          alt={event.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-6">
                        <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                          {event.meta}
                        </p>
                        <h4 className="mt-2 font-heading text-lg font-bold text-foreground transition-colors group-hover:text-primary">
                          {event.title}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {event.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
