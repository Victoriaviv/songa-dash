"use client"

// Mock authentication utilities
// Replace with Supabase auth when connected

export function isAuthenticated(): boolean {
  if (typeof window === "undefined") return false
  return localStorage.getItem("isAuthenticated") === "true"
}

export function getUserEmail(): string | null {
  if (typeof window === "undefined") return null
  return localStorage.getItem("userEmail")
}

export function logout(): void {
  localStorage.removeItem("isAuthenticated")
  localStorage.removeItem("userEmail")
}

// When Supabase is connected, replace above with:
/*
import { createBrowserClient } from '@supabase/ssr'

const supabase = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export async function isAuthenticated(): Promise<boolean> {
  const { data: { session } } = await supabase.auth.getSession()
  return !!session
}

export async function getUserEmail(): Promise<string | null> {
  const { data: { user } } = await supabase.auth.getUser()
  return user?.email || null
}

export async function logout(): Promise<void> {
  await supabase.auth.signOut()
}
*/
