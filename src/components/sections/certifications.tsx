import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { config } from "@/data/config";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";

const CertificationsSection = () => {
  return (
    <SectionWrapper id="certifications" className="min-h-[90vh] max-w-7xl mx-auto px-4">
      <SectionHeader
        id="certifications"
        title="Certifications"
        desc="Verified credentials and learning milestones."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {config.certifications.map((item) => (
          <Card key={item.title} className="bg-white/70 dark:bg-black/70 backdrop-blur-sm border-muted">
            <CardHeader>
              <CardTitle className="text-xl">{item.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <Link href={item.file} target="_blank" rel="noopener">
                <Button variant="outline" className="w-full sm:w-auto">
                  View Certificate
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default CertificationsSection;
