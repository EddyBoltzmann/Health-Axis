"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Upload } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { api } from "@/lib/api";
import { useAppStore } from "@/store/use-app-store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const profileSchema = z.object({
  displayName: z.string().min(2, "Name is required"),
  phone: z.string().optional(),
  emergencyContact: z.string().optional(),
  insurance: z.string().optional(),
  address: z.string().optional(),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export function ProfileForm() {
  const { user, accessToken } = useAppStore();
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      displayName: "",
      phone: "",
      emergencyContact: "",
      insurance: "",
      address: "",
    },
  });

  useEffect(() => {
    if (!user) {
      form.reset({ displayName: "", phone: "", emergencyContact: "", insurance: "", address: "" });
      return;
    }
    api
      .profile(accessToken)
      .then((profile) => {
        const emergencyContacts = profile.emergencyContacts as { primary?: string } | null | undefined;
        const insuranceInfo = profile.insuranceInfo as { provider?: string } | null | undefined;
        const address = profile.address as { line1?: string } | null | undefined;
        form.reset({
          displayName: profile.displayName ?? "",
          phone: profile.phone ?? "",
          emergencyContact: emergencyContacts?.primary ?? "",
          insurance: insuranceInfo?.provider ?? "",
          address: address?.line1 ?? "",
        });
      })
      .catch(() => toast.error("Could not load profile"));
  }, [accessToken, form, user]);

  async function submit(values: ProfileFormValues) {
    if (!user) {
      toast.error("Login before saving a profile.");
      return;
    }
    await api.updateProfile(
      {
        displayName: values.displayName,
        phone: values.phone,
        emergencyContacts: values.emergencyContact ? { primary: values.emergencyContact } : undefined,
        insuranceInfo: values.insurance ? { provider: values.insurance } : undefined,
        address: values.address ? { line1: values.address } : undefined,
      },
      accessToken,
    );
    toast.success("Profile saved to database");
  }

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <div>
          <CardTitle>Profile workflow</CardTitle>
          <p className="mt-1 text-xs text-zinc-500">Reads and writes the authenticated user profile through Prisma.</p>
        </div>
        <Button variant="secondary" size="sm" disabled={!user}>
          <Upload className="h-4 w-4" />
          Avatar
        </Button>
      </CardHeader>
      <CardContent>
        {!user && <p className="mb-4 text-sm text-zinc-500">Login or register to load profile fields from Supabase.</p>}
        <form className="grid gap-4 sm:grid-cols-2" onSubmit={form.handleSubmit(submit)}>
          {([
            ["displayName", "Display name"],
            ["phone", "Phone"],
            ["emergencyContact", "Emergency contact"],
            ["insurance", "Insurance"],
            ["address", "Address"],
          ] as const).map(([name, label]) => (
            <label key={name} className={name === "address" ? "sm:col-span-2" : ""}>
              <span className="mb-1 block text-xs font-medium text-zinc-500">{label}</span>
              <Input {...form.register(name)} disabled={!user} />
              {form.formState.errors[name] && <span className="mt-1 block text-xs text-rose-600">{form.formState.errors[name]?.message}</span>}
            </label>
          ))}
          <div className="flex gap-2 sm:col-span-2">
            <Button type="submit" variant="primary" disabled={!user}>Save profile</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
