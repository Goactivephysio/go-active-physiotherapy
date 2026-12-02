"use client";
export function LogoutButton() {
  return (
    <button className="hover:text-white" onClick={async () => { await fetch("/api/auth/logout", { method: "POST" }); window.location.href = "/admin/login"; }}>
      Sign out
    </button>
  );
}
