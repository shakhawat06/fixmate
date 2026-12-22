// "use client";

// import { useEffect, useState } from "react";
// import { useParams, useRouter } from "next/navigation";
// import Link from "next/link";
// import { useSession } from "@/lib/auth-client";
// import {
//   ArrowLeft,
//   ImagePlus,
//   Loader2,
//   Save,
// } from "lucide-react";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { Label } from "@/components/ui/label";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import Image from "next/image";

// interface Service {
//   _id: string;
//   title: string;
//   category: string;
//   description: string;
//   image: string;
//   basePrice: number;
//   estimatedDuration: string;
//   serviceMode: string;
//   serviceArea: string;
//   technicianName: string;
//   technicianEmail: string;
//   approvalStatus: "pending" | "approved" | "rejected";
//   isAvailable: boolean;
//   createdAt: string;
// }

// interface FormData {
//   title: string;
//   category: string;
//   description: string;
//   image: string;
//   basePrice: string;
//   estimatedDuration: string;
//   serviceMode: string;
//   serviceArea: string;
// }

// const API_URL = process.env.NEXT_PUBLIC_API_URL;

// const categories = [
//   "Smartphone",
//   "Laptop & PC",
//   "AC",
//   "Refrigerator",
//   "TV",
//   "Washing Machine",
//   "Electrical",
// ];

// export default function EditServicePage() {
//   const { id } = useParams<{ id: string }>();
//   const router = useRouter();
//   const { data: session, isPending } = useSession();

//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState("");
//   const [imageError, setImageError] = useState(false);

//   const [formData, setFormData] = useState<FormData>({
//     title: "",
//     category: "",
//     description: "",
//     image: "",
//     basePrice: "",
//     estimatedDuration: "",
//     serviceMode: "",
//     serviceArea: "",
//   });

//   // Fetch existing service
//   useEffect(() => {
//     if (isPending) return;

//     if (!session?.user?.email) {
//       router.replace("/signin");
//       return;
//     }

//     const fetchService = async () => {
//       try {
//         if (!API_URL) {
//           throw new Error("API URL is not configured.");
//         }

//         const res = await fetch(`${API_URL}/services/${id}`);
//         console.log('edit data', res);
        

//         if (!res.ok) {
//           throw new Error("Failed to fetch service.");
//         }

//         const data = await res.json();
//         const service: Service = data.service ?? data;

//         if (service.technicianEmail !== session.user.email) {
//           throw new Error("You are not authorized to edit this service.");
//         }

//         setFormData({
//           title: service.title ?? "",
//           category: service.category ?? "",
//           description: service.description ?? "",
//           image: service.image ?? "",
//           basePrice: String(service.basePrice ?? ""),
//           estimatedDuration: service.estimatedDuration ?? "",
//           serviceMode: service.serviceMode ?? "",
//           serviceArea: service.serviceArea ?? "",
//         });
//       } catch (err) {
//         setError(
//           err instanceof Error ? err.message : "Something went wrong."
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchService();
//   }, [id, session, isPending, router]);

//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//   ) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     setError("");

//     if (!API_URL) {
//       setError("API URL is not configured.");
//       return;
//     }

//     if (
//       !formData.title.trim() ||
//       !formData.category ||
//       !formData.description.trim() ||
//       !formData.image.trim() ||
//       !formData.basePrice ||
//       !formData.estimatedDuration.trim() ||
//       !formData.serviceMode ||
//       !formData.serviceArea.trim()
//     ) {
//       setError("Please fill in all required fields.");
//       return;
//     }

//     const price = Number(formData.basePrice);

//     if (!Number.isFinite(price) || price <= 0) {
//       setError("Please enter a valid price greater than zero.");
//       return;
//     }

//     try {
//       setSaving(true);

//       const res = await fetch(`${API_URL}/services/${id}`, {
//         method: "PATCH",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           title: formData.title.trim(),
//           category: formData.category,
//           description: formData.description.trim(),
//           image: formData.image.trim(),
//           basePrice: price,
//           estimatedDuration: formData.estimatedDuration.trim(),
//           serviceMode: formData.serviceMode,
//           serviceArea: formData.serviceArea.trim(),
//         }),
//       });

//       if (!res.ok) {
//         const data = await res.json().catch(() => ({}));
//         throw new Error(data.message || "Failed to update service.");
//       }

//       router.push(`/dashboard/technician/services/view/${id}`);
//       router.refresh();
//     } catch (err) {
//       setError(
//         err instanceof Error ? err.message : "Failed to update service."
//       );
//     } finally {
//       setSaving(false);
//     }
//   };

//   if (loading || isPending) {
//     return (
//       <div className="flex min-h-[60vh] items-center justify-center gap-2 text-muted-foreground">
//         <Loader2 className="h-5 w-5 animate-spin" />
//         Loading service...
//       </div>
//     );
//   }

//   if (error && !formData.title) {
//     return (
//       <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
//         <p className="text-sm text-red-400">{error}</p>
//         <Button asChild variant="outline">
//           <Link href="/dashboard/technician/services">
//             <ArrowLeft className="mr-2 h-4 w-4" />
//             Back to Services
//           </Link>
//         </Button>
//       </div>
//     );
//   }

//   return (
//     <div className="mx-auto max-w-4xl space-y-6 p-4 md:p-6">
//       {/* Header */}
//       <div className="flex flex-wrap items-center justify-between gap-4">
//         <div>
//           <h1 className="text-2xl font-bold">Edit Service</h1>
//           <p className="text-sm text-muted-foreground">
//             Update your service information.
//           </p>
//         </div>

//         <Button variant="outline" asChild>
//           <Link href={`/dashboard/technician/services/view/${id}`}>
//             <ArrowLeft className="mr-2 h-4 w-4" />
//             Back to Details
//           </Link>
//         </Button>
//       </div>

//       <Card className="border-border bg-card">
//         <CardHeader>
//           <CardTitle>Service Information</CardTitle>
//           <CardDescription>
//             Update the details customers see when browsing your service.
//           </CardDescription>
//         </CardHeader>

//         <CardContent>
//           <form onSubmit={handleSubmit} className="space-y-6">
//             {/* Title */}
//             <div className="space-y-2">
//               <Label htmlFor="title">Service Title *</Label>
//               <Input
//                 id="title"
//                 name="title"
//                 placeholder="e.g. iPhone Screen Replacement"
//                 value={formData.title}
//                 onChange={handleChange}
//                 required
//               />
//             </div>

//             {/* Category and Price */}
//             <div className="grid gap-5 sm:grid-cols-2">
//               <div className="space-y-2">
//                 <Label>Category *</Label>
//                 <Select
//                   value={formData.category}
//                   onValueChange={(value) =>
//                     setFormData((prev) => ({ ...prev, category: value }))
//                   }
//                 >
//                   <SelectTrigger>
//                     <SelectValue placeholder="Select category" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {categories.map((category) => (
//                       <SelectItem key={category} value={category}>
//                         {category}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="basePrice">Starting Price (USD) *</Label>
//                 <Input
//                   id="basePrice"
//                   name="basePrice"
//                   type="number"
//                   min="0.01"
//                   step="0.01"
//                   placeholder="e.g. 50"
//                   value={formData.basePrice}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>
//             </div>

//             {/* Description */}
//             <div className="space-y-2">
//               <Label htmlFor="description">Description *</Label>
//               <Textarea
//                 id="description"
//                 name="description"
//                 placeholder="Describe what your service includes..."
//                 rows={5}
//                 value={formData.description}
//                 onChange={handleChange}
//                 required
//               />
//             </div>

//             {/* Image */}
//             <div className="space-y-2">
//               <Label htmlFor="image">Service Image URL *</Label>
//               <Input
//                 id="image"
//                 name="image"
//                 type="url"
//                 placeholder="https://i.ibb.co/..."
//                 value={formData.image}
//                 onChange={(e) => {
//                   handleChange(e);
//                   setImageError(false);
//                 }}
//                 required
//               />

//               {formData.image.trim() && (
//                 <div className="mt-3 overflow-hidden rounded-lg border border-border">
//                   {!imageError ? (
//                     <Image
//                       width={1920}
//                       height={1280}
//                       src={formData.image.trim()}
//                       alt="Service preview"
//                       className="h-52 w-full object-cover"
//                       onError={() => setImageError(true)}
//                     />
//                   ) : (
//                     <div className="flex h-40 items-center justify-center gap-2 text-sm text-muted-foreground">
//                       <ImagePlus className="h-5 w-5" />
//                       Unable to load image preview.
//                     </div>
//                   )}
//                 </div>
//               )}
//             </div>

//             {/* Duration and Service Mode */}
//             <div className="grid gap-5 sm:grid-cols-2">
//               <div className="space-y-2">
//                 <Label htmlFor="estimatedDuration">
//                   Estimated Duration *
//                 </Label>
//                 <Input
//                   id="estimatedDuration"
//                   name="estimatedDuration"
//                   placeholder="e.g. 2-3 hours"
//                   value={formData.estimatedDuration}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               <div className="space-y-2">
//                 <Label>Service Mode *</Label>
//                 <Select
//                   value={formData.serviceMode}
//                   onValueChange={(value) =>
//                     setFormData((prev) => ({ ...prev, serviceMode: value }))
//                   }
//                 >
//                   <SelectTrigger>
//                     <SelectValue placeholder="Select service mode" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="Home Visit">Home Visit</SelectItem>
//                     <SelectItem value="Shop Drop-off">Shop Drop-off</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
//             </div>

//             {/* Service Area */}
//             <div className="space-y-2">
//               <Label htmlFor="serviceArea">Service Area *</Label>
//               <Input
//                 id="serviceArea"
//                 name="serviceArea"
//                 placeholder="e.g. Dhanmondi, Dhaka"
//                 value={formData.serviceArea}
//                 onChange={handleChange}
//                 required
//               />
//             </div>

//             {error && (
//               <p className="rounded-md border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
//                 {error}
//               </p>
//             )}

//             {/* Actions */}
//             <div className="flex flex-wrap justify-end gap-3 border-t border-border pt-5">
//               <Button type="button" variant="outline" asChild>
//                 <Link href={`/dashboard/technician/my-services/`}>
//                   Cancel
//                 </Link>
//               </Button>

//               <Button type="submit" disabled={saving}>
//                 {saving ? (
//                   <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                 ) : (
//                   <Save className="mr-2 h-4 w-4" />
//                 )}
//                 {saving ? "Saving Changes..." : "Save Changes"}
//               </Button>
//             </div>
//           </form>
//         </CardContent>
//       </Card>
//     </div>
//   );
// }



"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import {
  ArrowLeft,
  Clock,
  DollarSign,
  ImagePlus,
  Loader2,
  MapPin,
  Save,
  Wrench,
  CheckCircle2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

interface Service {
  _id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  basePrice: number;
  estimatedDuration: string;
  serviceMode: string;
  serviceArea: string;
  technicianName: string;
  technicianEmail: string;
  approvalStatus: "pending" | "approved" | "rejected";
  isAvailable: boolean;
  createdAt: string;
}

interface FormData {
  title: string;
  category: string;
  description: string;
  image: string;
  basePrice: string;
  estimatedDuration: string;
  serviceMode: string;
  serviceArea: string;
  isAvailable: boolean;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const categories = [
  "Smartphone",
  "Laptop & PC",
  "AC",
  "Refrigerator",
  "TV",
  "Washing Machine",
  "Electrical",
];

export default function EditServicePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [imageError, setImageError] = useState(false);

  const [formData, setFormData] = useState<FormData>({
    title: "",
    category: "",
    description: "",
    image: "",
    basePrice: "",
    estimatedDuration: "",
    serviceMode: "",
    serviceArea: "",
    isAvailable: true,
  });

  // Fetch service
  useEffect(() => {
    if (isPending) return;

    if (!session?.user?.email) {
      router.replace("/signin");
      return;
    }

    const fetchService = async () => {
      try {
        if (!API_URL) throw new Error("API URL is not configured.");

        const res = await fetch(`${API_URL}/services/${id}`);

        if (!res.ok) throw new Error("Failed to load service.");

        const data = await res.json();
        const service: Service = data.service ?? data;

        if (service.technicianEmail !== session.user.email) {
          throw new Error("You are not authorized to edit this service.");
        }

        setFormData({
          title: service.title ?? "",
          category: service.category ?? "",
          description: service.description ?? "",
          image: service.image ?? "",
          basePrice: String(service.basePrice ?? ""),
          estimatedDuration: service.estimatedDuration ?? "",
          serviceMode: service.serviceMode ?? "",
          serviceArea: service.serviceArea ?? "",
          isAvailable: service.isAvailable ?? true,
        });
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchService();
  }, [id, session, isPending, router]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!API_URL) {
      setError("API URL is not configured.");
      return;
    }

    if (
      !formData.title.trim() ||
      !formData.category ||
      !formData.description.trim() ||
      !formData.image.trim() ||
      !formData.basePrice ||
      !formData.estimatedDuration.trim() ||
      !formData.serviceMode ||
      !formData.serviceArea.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    const price = Number(formData.basePrice);

    if (!Number.isFinite(price) || price <= 0) {
      setError("Enter a valid price greater than zero.");
      return;
    }

    try {
      setSaving(true);

      const res = await fetch(`${API_URL}/services/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: formData.title.trim(),
          category: formData.category,
          description: formData.description.trim(),
          image: formData.image.trim(),
          basePrice: price,
          estimatedDuration: formData.estimatedDuration.trim(),
          serviceMode: formData.serviceMode,
          serviceArea: formData.serviceArea.trim(),
          isAvailable: formData.isAvailable,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || "Failed to update service.");
      }

      router.push(`/dashboard/technician/my-services/view/${id}`);
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to update service."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading || isPending) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center gap-3 text-muted-foreground">
        <Loader2 className="h-5 w-5 animate-spin" />
        Loading service...
      </div>
    );
  }

  if (error && !formData.title) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <p className="text-sm text-red-400">{error}</p>
        <Button asChild variant="outline">
          <Link href="/dashboard/technician/services">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Services
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button size="icon" variant="outline" asChild>
            <Link href="/dashboard/technician/services">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>

          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Edit Service
            </h1>
            <p className="text-sm text-muted-foreground">
              Manage your service details and availability.
            </p>
          </div>
        </div>

        <Badge
          variant={formData.isAvailable ? "default" : "secondary"}
          className="px-3 py-1"
        >
          {formData.isAvailable ? "Available" : "Unavailable"}
        </Badge>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          {/* Main Form */}
          <div className="space-y-6">
            {/* Basic Information */}
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Wrench className="h-5 w-5 text-blue-500" />
                  Basic Information
                </CardTitle>
                <CardDescription>
                  Update the main details of your repair service.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="title">Service Title *</Label>
                  <Input
                    id="title"
                    name="title"
                    placeholder="e.g. iPhone Screen Replacement"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Category *</Label>
                    <Select
                      value={formData.category}
                      onValueChange={(value) =>
                        setFormData((prev) => ({
                          ...prev,
                          category: value,
                        }))
                      }
                    >
                      <SelectTrigger>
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
                    <Label htmlFor="basePrice">Starting Price (USD) *</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="basePrice"
                        name="basePrice"
                        type="number"
                        min="0.01"
                        step="0.01"
                        className="pl-9"
                        placeholder="50"
                        value={formData.basePrice}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Service Description *</Label>
                  <Textarea
                    id="description"
                    name="description"
                    rows={5}
                    placeholder="Describe what your service includes..."
                    value={formData.description}
                    onChange={handleChange}
                    required
                  />
                </div>
              </CardContent>
            </Card>

            {/* Service Image */}
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <ImagePlus className="h-5 w-5 text-blue-500" />
                  Service Image
                </CardTitle>
                <CardDescription>
                  Add or update your service banner image URL.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="image">Image URL *</Label>
                  <Input
                    id="image"
                    name="image"
                    type="url"
                    placeholder="https://i.ibb.co/..."
                    value={formData.image}
                    onChange={(e) => {
                      handleChange(e);
                      setImageError(false);
                    }}
                    required
                  />
                </div>

                {formData.image.trim() && (
                  <div className="overflow-hidden rounded-xl border border-border bg-muted">
                    {!imageError ? (
                      <img
                        src={formData.image.trim()}
                        alt="Service preview"
                        className="h-56 w-full object-cover"
                        onError={() => setImageError(true)}
                      />
                    ) : (
                      <div className="flex h-56 items-center justify-center text-sm text-muted-foreground">
                        Unable to load image preview.
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Service Details */}
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Clock className="h-5 w-5 text-blue-500" />
                  Service Details
                </CardTitle>
                <CardDescription>
                  Set the service duration, mode, and coverage area.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="estimatedDuration">
                      Estimated Duration *
                    </Label>
                    <Input
                      id="estimatedDuration"
                      name="estimatedDuration"
                      placeholder="e.g. 2-3 hours"
                      value={formData.estimatedDuration}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Service Mode *</Label>
                    <Select
                      value={formData.serviceMode}
                      onValueChange={(value) =>
                        setFormData((prev) => ({
                          ...prev,
                          serviceMode: value,
                        }))
                      }
                    >
                      <SelectTrigger>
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
                </div>

                <div className="space-y-2">
                  <Label htmlFor="serviceArea">Service Area *</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="serviceArea"
                      name="serviceArea"
                      className="pl-9"
                      placeholder="e.g. Dhanmondi, Dhaka"
                      value={formData.serviceArea}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Availability Card */}
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-lg">
                  Service Availability
                </CardTitle>
                <CardDescription>
                  Control whether customers can find and book this service.
                </CardDescription>
              </CardHeader>

              <CardContent>
                <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-muted/30 p-4">
                  <div className="space-y-1">
                    <p className="font-semibold">
                      {formData.isAvailable ? "Available" : "Unavailable"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formData.isAvailable
                        ? "Customers can view this service."
                        : "This service is hidden from customers."}
                    </p>
                  </div>

                  <Switch
                    checked={formData.isAvailable}
                    onCheckedChange={(checked) =>
                      setFormData((prev) => ({
                        ...prev,
                        isAvailable: checked,
                      }))
                    }
                    aria-label="Toggle service availability"
                  />
                </div>

                <div className="mt-4 flex items-center gap-2 text-sm">
                  {formData.isAvailable ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                      <span className="text-green-500">
                        Service is active
                      </span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">
                        Service is inactive
                      </span>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Save Card */}
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-lg">Save Changes</CardTitle>
                <CardDescription>
                  Review your changes before updating the service.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-3">
                {error && (
                  <p className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                    {error}
                  </p>
                )}

                <Button
                  type="submit"
                  className="w-full"
                  disabled={saving}
                >
                  {saving ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Save className="mr-2 h-4 w-4" />
                  )}
                  {saving ? "Saving..." : "Update Service"}
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  className="w-full"
                  asChild
                >
                  <Link href={`/dashboard/technician/services/view/${id}`}>
                    Cancel
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </aside>
        </div>
      </form>
    </div>
  );
}
