"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Input, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Calendar } from "./Calendar";
import { TimeSlots } from "./TimeSlots";
import { formatDateFr, cn } from "@/lib/utils";
import type { BookingFormData } from "@/types/booking";

export function BookingForm() {
  const router = useRouter();
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [formData, setFormData] = useState<BookingFormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<BookingFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof BookingFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<BookingFormData> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "Le prénom est requis";
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = "Le nom est requis";
    }
    if (!formData.email.trim()) {
      newErrors.email = "L'email est requis";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Email invalide";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Le téléphone est requis";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedDate || !selectedTime) {
      return;
    }

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Store booking data in sessionStorage for confirmation page
    const bookingData = {
      date: selectedDate.toISOString(),
      time: selectedTime,
      ...formData,
    };
    sessionStorage.setItem("bookingData", JSON.stringify(bookingData));

    // Navigate to confirmation
    router.push("/confirmation");
  };

  const isFormValid = selectedDate && selectedTime && formData.firstName && formData.lastName && formData.email && formData.phone;

  return (
    <form onSubmit={handleSubmit} className="space-y-12">
      {/* Date & Time Selection */}
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Calendar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-xl mb-6">Choisissez une date</h3>
          <Calendar selectedDate={selectedDate} onDateSelect={setSelectedDate} />
        </motion.div>

        {/* Time Slots */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h3 className="text-xl mb-6">Choisissez un horaire</h3>
          {selectedDate ? (
            <>
              <p className="text-sm text-[var(--muted-foreground)] mb-4 font-[family-name:var(--font-inter)]">
                {formatDateFr(selectedDate, "EEEE d MMMM yyyy")}
              </p>
              <TimeSlots
                selectedTime={selectedTime}
                onTimeSelect={setSelectedTime}
              />
            </>
          ) : (
            <p className="text-[var(--muted-foreground)] font-[family-name:var(--font-inter)] font-light">
              Veuillez d&apos;abord sélectionner une date
            </p>
          )}
        </motion.div>
      </div>

      {/* Contact Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className={cn(
          "transition-opacity duration-300",
          !selectedDate || !selectedTime ? "opacity-50 pointer-events-none" : ""
        )}
      >
        <h3 className="text-xl mb-6">Vos coordonnées</h3>

        <div className="grid sm:grid-cols-2 gap-6">
          <Input
            id="firstName"
            name="firstName"
            label="Prénom"
            placeholder="Jean"
            value={formData.firstName}
            onChange={handleInputChange}
            error={errors.firstName}
          />
          <Input
            id="lastName"
            name="lastName"
            label="Nom"
            placeholder="Dupont"
            value={formData.lastName}
            onChange={handleInputChange}
            error={errors.lastName}
          />
          <Input
            id="email"
            name="email"
            type="email"
            label="Email"
            placeholder="jean.dupont@email.com"
            value={formData.email}
            onChange={handleInputChange}
            error={errors.email}
          />
          <Input
            id="phone"
            name="phone"
            type="tel"
            label="Téléphone"
            placeholder="+33 6 12 34 56 78"
            value={formData.phone}
            onChange={handleInputChange}
            error={errors.phone}
          />
        </div>

        <div className="mt-6">
          <Textarea
            id="message"
            name="message"
            label="Message (optionnel)"
            placeholder="Décrivez brièvement ce qui vous amène..."
            rows={4}
            value={formData.message}
            onChange={handleInputChange}
          />
        </div>
      </motion.div>

      {/* Submit Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="pt-4"
      >
        <Button
          type="submit"
          size="lg"
          disabled={!isFormValid || isSubmitting}
          className={cn(
            "w-full sm:w-auto",
            (!isFormValid || isSubmitting) && "opacity-50 cursor-not-allowed"
          )}
        >
          {isSubmitting ? "Confirmation en cours..." : "Confirmer la réservation"}
        </Button>

        <p className="mt-4 text-sm text-[var(--muted-foreground)] font-[family-name:var(--font-inter)]">
          En confirmant, vous acceptez d&apos;être contacté par Lumen concernant votre réservation.
        </p>
      </motion.div>
    </form>
  );
}
