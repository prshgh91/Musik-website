"use server";

import { redirect } from "next/navigation";
import { createServerSupabase } from "@/lib/supabase/server";

function readText(formData: FormData, key: string, maxLength: number): string {
  return String(formData.get(key) ?? "").trim().slice(0, maxLength);
}

function validEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function submitCourseInterest(formData: FormData) {
  const fullName = readText(formData, "full_name", 120);
  const email = readText(formData, "email", 254).toLowerCase();
  const message = readText(formData, "message", 2000);
  if (!fullName || !validEmail(email)) redirect("/courses?form=invalid");

  const supabase = await createServerSupabase();
  if (!supabase) redirect("/courses?form=not-connected");

  const { error } = await (supabase as any).from("course_interest_submissions").insert({
    full_name: fullName,
    email,
    message: message || null,
    course_id: null,
  });
  if (error) redirect("/courses?form=error");
  redirect("/courses?form=success");
}

export async function submitContactMessage(formData: FormData) {
  const fullName = readText(formData, "full_name", 120);
  const email = readText(formData, "email", 254).toLowerCase();
  const subject = readText(formData, "subject", 180);
  const message = readText(formData, "message", 5000);
  if (!fullName || !validEmail(email) || message.length < 5) redirect("/contact?form=invalid");

  const supabase = await createServerSupabase();
  if (!supabase) redirect("/contact?form=not-connected");

  const { error } = await (supabase as any).from("contact_messages").insert({
    full_name: fullName,
    email,
    subject: subject || null,
    message,
  });
  if (error) redirect("/contact?form=error");
  redirect("/contact?form=success");
}
