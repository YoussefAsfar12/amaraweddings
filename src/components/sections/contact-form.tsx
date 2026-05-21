"use client";

import { FormEvent, useState } from "react";
import { Send } from "lucide-react";

import { brand, services } from "@/data/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const initialState = {
  name: "",
  email: "",
  phone: "",
  city: "",
  date: "",
  guests: "",
  service: "",
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState(initialState);

  function updateField(field: keyof typeof initialState, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = `Bonjour Maison Amara Weddings,
Je souhaite demander un devis pour mon mariage.

Nom: ${form.name}
Email: ${form.email}
Téléphone: ${form.phone}
Ville: ${form.city}
Date: ${form.date}
Nombre d’invités: ${form.guests}
Service: ${form.service}
Message: ${form.message}`;

    window.open(`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-brown">
          Nom complet
          <Input required value={form.name} onChange={(event) => updateField("name", event.target.value)} />
        </label>
        <label className="grid gap-2 text-sm font-medium text-brown">
          Email
          <Input required type="email" value={form.email} onChange={(event) => updateField("email", event.target.value)} />
        </label>
        <label className="grid gap-2 text-sm font-medium text-brown">
          Téléphone
          <Input required type="tel" value={form.phone} onChange={(event) => updateField("phone", event.target.value)} />
        </label>
        <label className="grid gap-2 text-sm font-medium text-brown">
          Ville du mariage
          <Input value={form.city} placeholder="Marrakech, Casablanca..." onChange={(event) => updateField("city", event.target.value)} />
        </label>
        <label className="grid gap-2 text-sm font-medium text-brown">
          Date prévue
          <Input type="date" value={form.date} onChange={(event) => updateField("date", event.target.value)} />
        </label>
        <label className="grid gap-2 text-sm font-medium text-brown">
          Nombre d’invités
          <Input inputMode="numeric" value={form.guests} placeholder="Ex. 180" onChange={(event) => updateField("guests", event.target.value)} />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-medium text-brown">
        Type de service
        <Select required value={form.service} onChange={(event) => updateField("service", event.target.value)}>
          <option value="">Sélectionner un service</option>
          {services.map((service) => (
            <option key={service.title} value={service.title}>
              {service.title}
            </option>
          ))}
        </Select>
      </label>
      <label className="grid gap-2 text-sm font-medium text-brown">
        Message
        <Textarea
          value={form.message}
          placeholder="Parlez-nous de votre vision, du lieu rêvé, du style et des premières priorités."
          onChange={(event) => updateField("message", event.target.value)}
        />
      </label>
      <Button type="submit" variant="champagne" size="lg" className="w-full sm:w-fit">
        Envoyer sur WhatsApp
        <Send />
      </Button>
    </form>
  );
}
