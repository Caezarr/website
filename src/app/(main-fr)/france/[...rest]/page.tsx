import { notFound } from "next/navigation";

/** Sends unknown URLs under /france to the 404 page in the right language. */
export default function UnknownPage() {
  notFound();
}
