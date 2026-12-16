
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ImagePlus,
  Wrench,
  UserRound,
  MapPin,
  Clock,
  DollarSign,
  CheckCircle2,
  Info,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Image from "next/image";

type ServiceCategory =
  | "Smartphone"
  | "Laptop & PC"
  | "AC"
  | "Refrigerator"
  | "TV"
  | "Washing Machine"
  | "Electrical";

type ServiceMode = "Home Visit" | "Shop Drop-off";

interface ServiceFormData {
  title: string;
  category: ServiceCategory | "";
  description: string;
  image: string;
  basePrice: string;
  estimatedDuration: string;
  serviceMode: ServiceMode | "";
  serviceArea: string;
  technicianName: string;
  technicianEmail: string;
  approvalStatus: "pending";
  isAvailable: boolean;
}

const categories: ServiceCategory[] = [
  "Smartphone",
  "Laptop & PC",
  "AC",
  "Refrigerator",
  "TV",
  "Washing Machine",
  "Electrical",
];

const initialForm: ServiceFormData = {
  title: "",
  category: "",
  description: "",
  image: "",
  basePrice: "",
  estimatedDuration: "",
  serviceMode: "",
  serviceArea: "",
  technicianName: "Technician Name",
  technicianEmail: "technician@example.com",
  approvalStatus: "pending",
  isAvailable: true,
};

export default function AddServicePage() {
  const [formData, setFormData] = useState<ServiceFormData>(initialForm);
  const [imagePreview, setImagePreview] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    field: keyof ServiceFormData,
    value: string | boolean
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleImageChange = (value: string) => {
    handleChange("image", value);

    try {
      const url = new URL(value);
      setImagePreview(
        ["http:", "https:"].includes(url.protocol) ? value : ""
      );
    } catch {
      setImagePreview("");
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !formData.category ||
      !formData.serviceMode ||
      !formData.title.trim() ||
      !formData.description.trim()
    ) {
      return;
    }

    if (
      !Number.isFinite(Number(formData.basePrice)) ||
      Number(formData.basePrice) <= 0
    ) {
      alert("Please enter a valid price greater than zero.");
      return;
    }

    if (!imagePreview) {
      alert("Please enter a valid image URL.");
      return;
    }

    setIsSubmitting(true);

    const servicePayload = {
      ...formData,
      basePrice: Number(formData.basePrice),
      approvalStatus: "pending" as const,
      createdAt: new Date().toISOString(),
    };

    try {
      // Replace with your actual API endpoint.
      console.log("New service:", servicePayload);

      alert("Service information is ready. Connect your API to save it.");

      // Example:
      // const response = await fetch(`${API_URL}/services`, {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify(servicePayload),
      // });
      //
      // if (!response.ok) throw new Error("Failed to create service");

    } catch (error) {
      console.error(error);
      alert("Something went wrong while creating the service.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-7">
      {/* Page heading */}
      <div>
        <Button
          variant="ghost"
          size="sm"
          className="mb-4 -ml-3 text-muted-foreground"
        >
          <Link href="/admin/services">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Services
          </Link>
        </Button>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Add New Service
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Create a repair service and make it available on FixMate.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start rounded-full border border-yellow-500/20 bg-yellow-500/10 px-3 py-1.5">
            <span className="h-2 w-2 rounded-full bg-yellow-500" />
            <span className="text-xs font-semibold text-yellow-600">
              Pending Approval
            </span>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <Card className="border-border shadow-sm">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-orange-500/10 p-2.5 text-orange-500">
                <Wrench size={21} />
              </div>
              <div>
                <CardTitle>Basic Information</CardTitle>
                <CardDescription>
                  Enter the main details of your repair service.
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <Separator />

          <CardContent className="space-y-5 pt-6">
            <div className="space-y-2">
              <Label htmlFor="title">
                Service Title <span className="text-red-500">*</span>
              </Label>
              <Input
                id="title"
                placeholder="e.g. iPhone Screen Replacement"
                value={formData.title}
                onChange={(e) => handleChange("title", e.target.value)}
                required
                maxLength={100}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>
                  Category <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) =>
                    handleChange("category", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select service category" />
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
                <Label htmlFor="duration">
                  Estimated Duration <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="duration"
                  placeholder="e.g. 2-3 hours, 1 day"
                  value={formData.estimatedDuration}
                  onChange={(e) =>
                    handleChange("estimatedDuration", e.target.value)
                  }
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">
                Service Description <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="description"
                placeholder="Describe what this service includes, the repair process, and what customers can expect..."
                className="min-h-36 resize-y"
                value={formData.description}
                onChange={(e) =>
                  handleChange("description", e.target.value)
                }
                required
                minLength={20}
              />
              <p className="text-xs text-muted-foreground">
                Provide at least 20 characters describing your service.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Service Image */}
        <Card className="border-border shadow-sm">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-orange-500/10 p-2.5 text-orange-500">
                <ImagePlus size={21} />
              </div>
              <div>
                <CardTitle>Service Image</CardTitle>
                <CardDescription>
                  Add a banner image to represent your service.
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <Separator />

          <CardContent className="space-y-4 pt-6">
            <div className="space-y-2">
              <Label htmlFor="image">
                Image URL (ImgBB) <span className="text-red-500">*</span>
              </Label>
              <Input
                id="image"
                type="url"
                placeholder="https://i.ibb.co/your-image.jpg"
                value={formData.image}
                onChange={(e) => handleImageChange(e.target.value)}
                required
              />
              <p className="text-xs text-muted-foreground">
                Upload your image to ImgBB and paste the direct image URL here.
              </p>
            </div>

            {imagePreview ? (
              <div className="overflow-hidden rounded-xl border border-border">
                <Image
                  src={imagePreview}
                  width={1080}
                  height={1080}
                  alt="Service preview"
                  className="h-56 w-full object-cover"
                  onError={() => setImagePreview("")}
                />
              </div>
            ) : (
              <div className="flex h-48 flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/30">
                <ImagePlus className="mb-3 h-9 w-9 text-muted-foreground" />
                <p className="text-sm font-medium text-muted-foreground">
                  Image preview will appear here
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Paste an ImgBB image URL above
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Pricing and Service Mode */}
        <Card className="border-border shadow-sm">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-orange-500/10 p-2.5 text-orange-500">
                <DollarSign size={21} />
              </div>
              <div>
                <CardTitle>Pricing & Service Mode</CardTitle>
                <CardDescription>
                  Set the starting price and how customers can receive the service.
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <Separator />

          <CardContent className="grid gap-5 pt-6 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="basePrice">
                Base Price (USD) <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="basePrice"
                  type="number"
                  min="0.01"
                  step="0.01"
                  placeholder="e.g. 25"
                  className="pl-9"
                  value={formData.basePrice}
                  onChange={(e) =>
                    handleChange("basePrice", e.target.value)
                  }
                  required
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Starting price displayed on service cards.
              </p>
            </div>

            <div className="space-y-2">
              <Label>
                Service Mode <span className="text-red-500">*</span>
              </Label>
              <Select
                value={formData.serviceMode}
                onValueChange={(value) =>
                  handleChange("serviceMode", value)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose service mode" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Home Visit">Home Visit</SelectItem>
                  <SelectItem value="Shop Drop-off">Shop Drop-off</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="serviceArea">
                Service Area <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="serviceArea"
                  placeholder="e.g. Dhanmondi, Dhaka"
                  className="pl-9"
                  value={formData.serviceArea}
                  onChange={(e) =>
                    handleChange("serviceArea", e.target.value)
                  }
                  required
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Technician Information */}
        <Card className="border-border shadow-sm">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-orange-500/10 p-2.5 text-orange-500">
                <UserRound size={21} />
              </div>
              <div>
                <CardTitle>Technician Information</CardTitle>
                <CardDescription>
                  Service ownership details from the signed-in technician account.
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <Separator />

          <CardContent className="space-y-5 pt-6">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="technicianName">Technician Name</Label>
                <Input
                  id="technicianName"
                  value={formData.technicianName}
                  readOnly
                  className="bg-muted"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="technicianEmail">Technician Email</Label>
                <Input
                  id="technicianEmail"
                  type="email"
                  value={formData.technicianEmail}
                  readOnly
                  className="bg-muted"
                />
              </div>
            </div>

            <div className="flex gap-3 rounded-xl border border-blue-500/20 bg-blue-500/5 p-4">
              <Info className="h-5 w-5 shrink-0 text-blue-500" />
              <p className="text-xs leading-5 text-muted-foreground">
                Technician details are automatically populated from the
                authenticated account and cannot be edited here.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Availability */}
        <Card className="border-border shadow-sm">
          <CardHeader>
            <CardTitle>Service Availability</CardTitle>
            <CardDescription>
              Control whether customers can currently request this service.
            </CardDescription>
          </CardHeader>

          <Separator />

          <CardContent className="flex items-center justify-between gap-4 pt-6">
            <div>
              <p className="text-sm font-semibold">Make service available</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Customers can see and request this service when enabled.
              </p>
            </div>

            <Switch
              checked={formData.isAvailable}
              onCheckedChange={(checked) =>
                handleChange("isAvailable", checked)
              }
            />
          </CardContent>
        </Card>

        {/* Approval information */}
        <div className="flex gap-3 rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-4">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-yellow-600" />
          <div>
            <p className="text-sm font-semibold">Admin approval required</p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              Newly created services will have pending approval status.
              They should only become publicly bookable after an administrator
              approves them.
            </p>
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex flex-col-reverse justify-end gap-3 border-t border-border pt-6 sm:flex-row">
          <Button
            type="button"
            variant="outline"
            disabled={isSubmitting}
          >
            <Link href="/admin/services">Cancel</Link>
          </Button>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-orange-500 text-white hover:bg-orange-600"
          >
            {isSubmitting ? "Creating Service..." : "Create Service"}
          </Button>
        </div>
      </form>
    </div>
  );
}
