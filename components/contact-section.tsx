"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { TechAnimationSection } from "./tech-animation-section";
import { useTranslations } from "next-intl";
import { toast } from "sonner"

export function ContactSection() {
  const t = useTranslations();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    const data = new FormData(form);
    const payload = {
      firstName: data.get("firstName")?.toString() ?? "",
      lastName: data.get("lastName")?.toString() ?? "",
      email: data.get("email")?.toString() ?? "",
      company: data.get("company")?.toString() ?? "",
      detail: data.get("detail")?.toString() ?? "",
    };

    form.reset();
    toast.success("Message sent! We'll get back to you soon.", { position: 'bottom-right' });
  };

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            Let's Build Something <span className="text-primary">Amazing</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Ready to start your next project? Get in touch and let's discuss how we can help bring your ideas to life.
          </p>
        </div> */}

        <TechAnimationSection />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="space-y-8">
            <div className="py-6">
              <h3 className="text-lg font-semibold mb-6">
                {t("contact.getInTouch")}
              </h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="min-w-10 min-h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium">{t("contact.email")}</div>
                    <div className="text-muted-foreground">
                      hello@bizzernest.com
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="min-w-10 min-h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium">{t("contact.phone")}</div>
                    <div className="text-muted-foreground">
                      +66 (0) 093-415-9687
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="min-w-10 min-h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium">
                      {t("contact.location.title")}
                    </div>
                    <div className="text-muted-foreground">
                      {t("contact.location.address")}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">{t("why.title")}</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3" />
                  {t("why.reasons.expertTeam")}
                </li>
                <li className="flex items-center">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3" />
                  {t("why.reasons.modernTech")}
                </li>
                <li className="flex items-center">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3" />
                  {t("why.reasons.agile")}
                </li>
                <li className="flex items-center">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3" />
                  {t("why.reasons.support247")}
                </li>
              </ul>
            </div>
          </div>

          <Card className="bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg">
                {t("contact.form.title")}
              </CardTitle>
              <CardDescription>{t("contact.form.subtitle")}</CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    name="firstName"
                    placeholder={t("contact.form.firstname")}
                  />
                  <Input
                    name="lastName"
                    placeholder={t("contact.form.lastname")}
                  />
                </div>
                <Input
                  name="email"
                  placeholder={t("contact.form.email")}
                  type="email"
                />
                <Input name="company" placeholder={t("contact.form.company")} />
                <Textarea
                  name="detail"
                  placeholder={t("contact.form.detailForm")}
                  className="min-h-[120px]"
                />
                <div className="grid grid-cols-2 gap-3">
                  <Button type="submit" className="w-full group">
                    {t("contact.form.send")}
                    <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
