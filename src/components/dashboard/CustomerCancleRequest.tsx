"use client";
import { Button } from "@base-ui/react";
import { X } from "lucide-react";
import { useRouter } from "next/navigation";
import type { Booking } from "./CustomerBookings";

const CustomerCancleRequest = ({ booking }: { booking: Booking }) => {
    const router  =  useRouter()
  const handleCancleRequest = async (id: string) => {
    alert(id)
    const API_URL = process.env.NEXT_PUBLIC_API_URL;

    const res = await fetch(`${API_URL}/request/${id}`, {
        method: 'DELETE'
    })

    const result = await res.json()
    if(result.acknowledged) {
        router.refresh()
    }
  };


  const bookingId =
    typeof booking._id === "string" ? booking._id : booking._id.$oid;

  return (
    <div>
      <Button
        onClick={()=>handleCancleRequest(bookingId)}
        className="border curosr-pointer px-2 py-1 rounded-xl border-red-300 bg-red-500/5 text-red-400 hover:bg-red-500/10 hover:text-red-300 flex items-center"
      >
        <X />
        Cancel Booking
      </Button>
    </div>
  );
};

export default CustomerCancleRequest;
