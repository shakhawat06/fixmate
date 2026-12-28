"use client";

import { Button } from "@base-ui/react";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import { toast } from "../ui/toast";

type Service = {
  _id: string;
  title: string;
  basePrice: number;
  image: string;
  technicianEmail: string;
};

const RequestThisServiceButton = ({ service }: { service: Service }) => {
  const { data: session } = useSession();
  const user = session?.user;

  const router = useRouter();


  const handleRequest = async () => {
    if (!user) {
      router.push(`/signin?redirectTo=/services/${service._id}`);
      return;
    } else if(user.role == 'customer'){
      const requestData = {
        serviceId: service._id,
        title: service.title,
        price: service.basePrice,
        imgae: service.image,
        userName: user.name,
        userEmail: user.email,
        technicianEmail: service.technicianEmail,
        status: 'pending'
      };

      const API_URL = process.env.NEXT_PUBLIC_API_URL;

      const res = await fetch(`${API_URL}/request`, {
        method: 'POST',
        headers: {'Content-Type' : 'application/json'},
        body: JSON.stringify(requestData)
      });

      const result = await res.json()
      if(result.insertedId) {
        router.push('/services')
        toast.add({
            type: "success",
            description: "Request has been created.",
          })
      }
      // console.log(result);
      
    } else {
      console.log('You are not customer');
    }
  };

  return (
    <div>
      <Button
        onClick={handleRequest}
        className="h-12 w-full bg-blue-600 text-base font-semibold rounded-xl hover:bg-blue-700 flex items-center justify-center cursor-pointer"
      >
        Request This Service
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </div>
  );
};

export default RequestThisServiceButton;
