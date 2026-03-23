import { config } from "@/data/config";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

const EducationSection = () => {
  return (
    <SectionWrapper id="education" className="min-h-[90vh] max-w-7xl mx-auto px-4">
      <SectionHeader
        id="education"
        title="Education"
        desc="Academic background and milestones."
      />

      <div className="grid grid-cols-1 gap-4">
        {config.education.map((item) => (
          <Card
            key={`${item.institute}-${item.degree}-${item.period}`}
            className="bg-white/70 dark:bg-black/70 backdrop-blur-sm border-muted"
          >
            <CardHeader className="pb-3">
              <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                <div>
                  <CardTitle className="text-xl">{item.institute}</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">{item.location}</p>
                </div>
                <p className="text-sm font-medium text-muted-foreground">{item.period}</p>
              </div>
            </CardHeader>

            <CardContent>
              <p className="font-medium">{item.degree}</p>
              <ul className="list-disc list-inside mt-2 text-sm text-muted-foreground space-y-1">
                {item.details.map((detail) => (
                  <li key={detail}>
                    {detail.startsWith("CGPA") ? (
                      <span className="inline-flex items-center rounded-md bg-emerald-500/15 px-2 py-0.5 font-semibold text-emerald-600 dark:text-emerald-400">
                        {detail}
                      </span>
                    ) : (
                      detail
                    )}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default EducationSection;