// Reason: Anchor link used to match legacy behavior; button import removed

export interface RushEvent {
  date: string;
  location: string;
  event: string;
}

interface RushScheduleProps {
  events: RushEvent[];
}

export default function RushSchedule({ events }: RushScheduleProps) {
  return (
    <section className="px-4 pt-4 pb-8">
      <div className="space-y-8">
        {events.map((item, index) => (
          <div key={index} className="flex justify-between items-center font-medium text-center text-sm">
            <div className="w-1/4">{item.date}</div>
            <div className="w-1/3">{item.location}</div>
            <div className="w-1/3">{item.event}</div>
          </div>
        ))}
      </div>
      <div className="text-center mt-8">
        <a href="#join-form" className="cta-button w-full inline-flex items-center justify-center h-12 bg-black text-white rounded-full font-bold text-base no-underline hover:bg-gray-800">
          JOIN THE BROTHERHOOD
        </a>
      </div>
    </section>
  );
}


