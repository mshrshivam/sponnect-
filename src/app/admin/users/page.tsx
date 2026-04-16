import { redirect } from "next/navigation";

// Users admin removed - redirect to admin entry which handles password gating.
export default function AdminUsersPage() {
  redirect("/admin");
}


