"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Globe,
  Smartphone,
  Database,
  Cloud,
  Palette,
  Shield,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

export function ServicesSection() {
  const t = useTranslations("services");
  const locale = useLocale();

  const services = [
  {
    icon: Globe,
    title: t("webDev.title"),
    description:
      t("webDev.description"),
    features: [
      "React & Next.js",
      "TypeScript",
      "Responsive Design",
      "SEO Optimized",
    ],
  },
  {
    icon: Smartphone,
    title: t("mobileDev.title"),
    description:
      t("mobileDev.description"),
    features: [
      "React Native",
      "Flutter",
      "Native iOS/Android",
      "Cross-platform",
    ],
  },
  {
    icon: Database,
    title: t("backendDev.title"),
    description:
      t("backendDev.description"),
    features: [
      "Node.js & Python",
      "REST & GraphQL APIs",
      "Database Design",
      "Microservices",
    ],
  },
  {
    icon: Cloud,
    title: t("cloudServices.title"),
    description:
      t("cloudServices.description"),
    features: [
      "AWS & Vercel",
      "Docker & Kubernetes",
      "CI/CD Pipelines",
      "Auto-scaling",
    ],
  },
  {
    icon: Palette,
    title: t("uxuiDesign.title"),
    description:
      t("uxuiDesign.description"),
    features: [
      "User Research",
      "Prototyping",
      "Design Systems",
      "Accessibility",
    ],
  },
  {
    icon: Shield,
    title: t("securityAndTesting.title"),
    description:
      t("securityAndTesting.description"),
    features: [
      "Security Audits",
      "Automated Testing",
      "Performance Testing",
      "Code Reviews",
    ],
  },
];

  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            {t.rich("title", {
              highlight: (chunks) => (
                <span className="text-primary">{chunks}</span>
              ),
            })}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            {t("subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card/50 backdrop-blur-sm"
            >
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
                <CardDescription className="text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-center text-sm text-muted-foreground"
                    >
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
