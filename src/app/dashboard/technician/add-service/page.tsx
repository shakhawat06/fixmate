// import type { Metadata } from "next"
// import { headers } from "next/headers"
// import { redirect } from "next/navigation"

// import { auth } from "@/lib/auth"

// import { AddServiceForm } from "./add-service-form"

// export const metadata: Metadata = {
//   title: "Add service",
//   description: "List a new repair service on FixMate.",
// }

// export default async function AddServicePage() {
//   const session = await auth.api.getSession({ headers: await headers() })
//   if (!session) redirect("/signin")

//   if (session.user.role !== "technician") {
//     redirect(
//       session.user.role === "admin" ? "/dashboard/admin" : "/dashboard/customer",
//     )
//   }

//   return (
//     <AddServiceForm
//       technician={{
//         name: session.user.name,
//         email: session.user.email,
//       }}
//     />
//   )
// }



"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ImagePlus,
  Loader2,
  MapPin,
  Wrench,
  Clock,
  DollarSign,
  CheckCircle2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

// Replace with your actual auth client
import { useSession } from "@/lib/auth-client";
import Image from "next/image";

const categories = [
  "Smartphone",
  "Laptop & PC",
  "AC",
  "Refrigerator",
  "TV",
  "Washing Machine",
  "Electrical",
];

export default function AddServicePage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const [loading, setLoading] = useState(false);
  const [isAvailable, setIsAvailable] = useState(true);

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    image: "",
    basePrice: "",
    estimatedDuration: "",
    serviceMode: "",
    serviceArea: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!session?.user) {
      alert("Please sign in first.");
      return;
    }

    setLoading(true);

    const serviceData = {
      ...formData,
      basePrice: Number(formData.basePrice),
      technicianName: session.user.name,
      technicianEmail: session.user.email,
      approvalStatus: "pending",
      isAvailable,
      createdAt: new Date(),
    };

    console.log('service data', serviceData);
    

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/add-service`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(serviceData),
        }
      );

      const result = await response.json();

      // if (!response.ok) {
      //   throw new Error(result.message || "Failed to create service");
      // }

      // alert("Service submitted successfully!");
      // router.push("/dashboard/technician/services");
      // router.refresh();
    } catch (error) {
      console.error("Add service error:", error);
      alert(
        error instanceof Error
          ? error.message
          : "Something went wrong!"
      );
    } finally {
      setLoading(false);
    }
  };

  if (isPending) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="size-8 animate-spin text-blue-500" />
      </div>
    );
  }

  if (!session?.user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-muted-foreground">
          Please sign in to add a service.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            href="/dashboard/technician/services"
            className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-blue-400"
          >
            <ArrowLeft className="size-4" />
            Back to Services
          </Link>

          <h1 className="text-3xl font-bold tracking-tight">
            Add New Service
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Create a repair service and make it available to customers.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-2 text-xs font-medium text-blue-400">
          <Wrench className="size-4" />
          Technician Panel
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Service Information */}
        <Card className="border-border bg-card">
          <CardContent className="space-y-6 p-5 sm:p-7">
            <div className="flex items-center gap-3 border-b border-border pb-5">
              <div className="rounded-lg bg-blue-500/10 p-2.5 text-blue-400">
                <Wrench className="size-5" />
              </div>

              <div>
                <h2 className="font-semibold">Service Information</h2>
                <p className="text-xs text-muted-foreground">
                  Basic information about your repair service.
                </p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="title">Service Title *</Label>
                <Input
                  id="title"
                  name="title"
                  placeholder="e.g. iPhone Screen Replacement"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  className="bg-background"
                />
              </div>

              <div className="space-y-2">
                <Label>Service Category *</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) =>
                    setFormData((prev) => ({
                      ...prev,
                      category: value ?? "",
                    }))
                  }
                >
                  <SelectTrigger className="w-full bg-background">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>

                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="estimatedDuration">
                  Estimated Duration *
                </Label>
                <div className="relative">
                  <Clock className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="estimatedDuration"
                    name="estimatedDuration"
                    placeholder="e.g. 2-3 hours"
                    value={formData.estimatedDuration}
                    onChange={handleChange}
                    required
                    className="bg-background pl-9"
                  />
                </div>
              </div>

              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="description">Service Description *</Label>
                <Textarea
                  id="description"
                  name="description"
                  placeholder="Describe what your repair service includes..."
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="resize-none bg-background"
                />
                <p className="text-right text-xs text-muted-foreground">
                  {formData.description.length} characters
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Image */}
        <Card className="border-border bg-card">
          <CardContent className="space-y-5 p-5 sm:p-7">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-purple-500/10 p-2.5 text-purple-400">
                <ImagePlus className="size-5" />
              </div>
              <div>
                <h2 className="font-semibold">Service Image</h2>
                <p className="text-xs text-muted-foreground">
                  Add an image URL from ImgBB.
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="image">Image URL *</Label>
              <Input
                id="image"
                name="image"
                type="url"
                placeholder="https://i.ibb.co/example/service-image.jpg"
                value={formData.image}
                onChange={handleChange}
                required
                className="bg-background"
              />
            </div>

            {formData.image && (
              <div className="overflow-hidden rounded-xl border border-border">
                <Image
                  src={formData.image}
                  width={1920}
                  height={1280}
                  alt="Service preview"
                  className="h-52 w-full object-cover"
                />
              </div>
            )}
          </CardContent>
        </Card>

        {/* Pricing */}
        <Card className="border-border bg-card">
          <CardContent className="space-y-5 p-5 sm:p-7">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-emerald-500/10 p-2.5 text-emerald-400">
                <DollarSign className="size-5" />
              </div>
              <div>
                <h2 className="font-semibold">Pricing & Service Mode</h2>
                <p className="text-xs text-muted-foreground">
                  Set your starting price and service availability.
                </p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="basePrice">Starting Price (USD) *</Label>
                <div className="relative">
                  <span className="absolute top-1/2 left-3 -translate-y-1/2 text-sm text-muted-foreground">
                    $
                  </span>
                  <Input
                    id="basePrice"
                    name="basePrice"
                    type="number"
                    min="0.01"
                    step="0.01"
                    placeholder="50"
                    value={formData.basePrice}
                    onChange={handleChange}
                    required
                    className="bg-background pl-8"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Service Mode *</Label>
                <Select
                  value={formData.serviceMode}
                  onValueChange={(value) =>
                    setFormData((prev) => ({
                      ...prev,
                      serviceMode: value ?? "",
                    }))
                  }
                >
                  <SelectTrigger className="w-full bg-background">
                    <SelectValue placeholder="Select service mode" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Home Visit">
                      Home Visit
                    </SelectItem>
                    <SelectItem value="Shop Drop-off">
                      Shop Drop-off
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="serviceArea">Service Area *</Label>
                <div className="relative">
                  <MapPin className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="serviceArea"
                    name="serviceArea"
                    placeholder="e.g. Dhanmondi, Dhaka"
                    value={formData.serviceArea}
                    onChange={handleChange}
                    required
                    className="bg-background pl-9"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Technician Details */}
        <Card className="border-border bg-card">
          <CardContent className="space-y-5 p-5 sm:p-7">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-orange-500/10 p-2.5 text-orange-400">
                <CheckCircle2 className="size-5" />
              </div>
              <div>
                <h2 className="font-semibold">Technician Information</h2>
                <p className="text-xs text-muted-foreground">
                  Your account information will be attached automatically.
                </p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Technician Name</Label>
                <Input
                  value={session.user.name || ""}
                  readOnly
                  className="bg-muted/50"
                />
              </div>

              <div className="space-y-2">
                <Label>Technician Email</Label>
                <Input
                  value={session.user.email || ""}
                  readOnly
                  className="bg-muted/50"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Availability */}
        <Card className="border-border bg-card">
          <CardContent className="flex items-center justify-between gap-4 p-5 sm:p-7">
            <div className="space-y-1">
              <Label className="text-base font-semibold">
                Service Availability
              </Label>
              <p className="text-sm text-muted-foreground">
                Allow customers to find and request this service.
              </p>
            </div>

            <Switch
              checked={isAvailable}
              onCheckedChange={setIsAvailable}
            />
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.back()}
            disabled={loading}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white hover:bg-blue-700 sm:min-w-44"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" />
                Submitting...
              </>
            ) : (
              "Submit for Approval"
            )}
          </Button>
        </div>

        <p className="text-center text-xs text-muted-foreground">
          Your service will be submitted for admin approval before becoming
          publicly available.
        </p>
      </form>
    </div>
  );
}
