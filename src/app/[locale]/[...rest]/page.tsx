import { notFound } from "next/navigation";

/** Sends unknown URLs under /fr and /nl to the 404 page in the right language. */
export default function UnknownPage() {
  notFound();
}
