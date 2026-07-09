import { redirect } from "next/navigation"

// Root entry point. Once authentication is wired up, gate this on the
// session (e.g. redirect logged-out users to "/login"). For now a logged-in
// user landing on "/" is sent straight to the storefront.
export default function RootPage() {
  redirect("/shop")
}