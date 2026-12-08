import { redirect } from "next/navigation";
import { school } from "@/config/school";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { getStaff } from "@/lib/admin/auth";
import { Crest } from "@/components/ui/Crest";
import { T } from "@/components/ui/Text";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata = { title: "Sign in" };

export default async function Login() {
  const configured = isSupabaseConfigured();
  if (configured && (await getStaff())) redirect("/admin");
  return (
    <div className="grid min-h-screen place-items-center px-5 py-16">
      <div className="w-full max-w-md">
        <div className="mb-8 flex items-center gap-3">
          <Crest className="h-12 w-12" />
          <div>
            <p className="font-display text-xl text-brand-deep"><T>{school.name}</T></p>
            <p className="text-xs uppercase tracking-[0.16em] text-ink-mute">Content management</p>
          </div>
        </div>
        <div className="border border-line bg-white p-8 shadow-soft">
          {configured ? (
            <>
              <h1 className="font-display text-2xl">Staff sign in</h1>
              <p className="mb-6 mt-1 text-sm text-ink-mute">Authorised school staff only.</p>
              <LoginForm />
            </>
          ) : (
            <>
              <h1 className="font-display text-2xl">Admin not yet connected</h1>
              <p className="mt-3 text-sm text-ink-soft">The content management system needs a Supabase project. To enable it:</p>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-ink-soft">
                <li>Create a Supabase project and run <code>supabase/schema.sql</code>.</li>
                <li>Set <code>NEXT_PUBLIC_SUPABASE_URL</code>, <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> and <code>SUPABASE_SERVICE_ROLE_KEY</code>.</li>
                <li>Create the first user in Supabase Auth and promote it to <code>super_admin</code> (see README).</li>
              </ol>
            </>
          )}
        </div>
        <p className="mt-6 text-center text-xs text-ink-mute"><a href="/" className="hover:text-brand">← Back to website</a></p>
      </div>
    </div>
  );
}
