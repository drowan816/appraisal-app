import type { Metadata } from "next";
import { OrderForm } from "./order-form";

export const metadata: Metadata = {
  title: "Order an Appraisal | Daniel Rowan",
  description:
    "Request a residential appraisal from Daniel Rowan, Certified Residential Appraiser serving Ellis County and the DFW area.",
};

export default function OrderPage() {
  return <OrderForm />;
}
