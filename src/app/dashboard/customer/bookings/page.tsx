import { headers } from "next/headers";
import CustomerBookings, { type Booking } from "@/components/dashboard/CustomerBookings";
import { auth } from "@/lib/auth";

const BookingsPage = async () => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  const session = await auth.api.getSession({
    headers: await headers(), // you need to pass the headers object.
  });

  const user = session?.user;

  const res = await fetch(`${API_URL}/my-bookings/${user?.email}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch bookings");
  }

  const bookings: Booking[] = await res.json();


  return (
    <>
      {bookings.map((booking) => (
        <div className="mb-3" key={booking._id.toString()}>
          <CustomerBookings  booking={booking} />
        </div>
      ))}
    </>
  );
};

export default BookingsPage;
