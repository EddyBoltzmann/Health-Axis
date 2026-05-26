"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Upload } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const profileSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Use a valid email"),
  emergencyContact: z.string().min(2, "Emergency contact is required"),
  insurance: z.string().min(2, "Insurance provider is required"),
  address: z.string().min(5, "Address is required"),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export function ProfileForm() {
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: "Maya Chen",
      email: "maya.chen@example.com",
      emergencyContact: "Ari Chen",
      insurance: "Northstar Health",
      address: "240 Market Street, San Francisco",
    },
  });

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <div>
          <CardTitle>Profile workflow</CardTitle>
          <p className="mt-1 text-xs text-zinc-500">Validated form, avatar upload entry point, emergency, insurance, and address fields.</p>
        </div>
        <Button variant="secondary" size="sm">
          <Upload className="h-4 w-4" />
          Avatar
        </Button>
      </CardHeader>
      <CardContent>
        <form
          className="grid gap-4 sm:grid-cols-2"
          onSubmit={form.handleSubmit(() => toast.success("Profile saved"))}
        >
          {([
            ["name", "Full name"],
            ["email", "Email"],
            ["emergencyContact", "Emergency contact"],
            ["insurance", "Insurance"],
            ["address", "Address"],
          ] as const).map(([name, label]) => (
            <label key={name} className={name === "address" ? "sm:col-span-2" : ""}>
              <span className="mb-1 block text-xs font-medium text-zinc-500">{label}</span>
              <Input {...form.register(name)} />
              {form.formState.errors[name] && <span className="mt-1 block text-xs text-rose-600">{form.formState.errors[name]?.message}</span>}
            </label>
          ))}
          <div className="flex gap-2 sm:col-span-2">
            <Button type="submit" variant="primary">Save profile</Button>
            <Button type="button" variant="secondary" onClick={() => toast.info("Autosave enabled")}>Autosave</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
