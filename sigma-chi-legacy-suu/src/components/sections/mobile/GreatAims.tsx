import { Card, CardContent } from "@/components/ui/card";

export interface AimItem {
  title: string;
  description: string;
}

interface GreatAimsProps {
  aims: AimItem[];
}

export default function GreatAims({ aims }: GreatAimsProps) {
  return (
    <section className="py-12">
      <img className="w-full h-auto object-cover px-4" alt="Fraternity members at campus activities" src="/assets/IMG_2767.jpg" />
      <div className="px-4 mt-8">
        <h2 className="text-center">
          <img
            src="/assets/THREE_GREAT_AIMS.png"
            alt="The Three Great Aims"
            className="w-full max-w-[450px] h-auto mx-auto"
          />
        </h2>
        <div className="mt-10 space-y-12">
          {aims.map((aim, index) => (
            <Card key={index} className="border-none shadow-none bg-transparent">
              <CardContent className="p-0">
                <h3 className="font-black text-4xl">{aim.title}</h3>
                <p className="font-medium text-base text-right mt-4 leading-relaxed">{aim.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}


