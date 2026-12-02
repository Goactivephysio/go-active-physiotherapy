import { notFound } from "next/navigation";
import { RESOURCES } from "@/components/admin/config";
import { ResourceManager } from "@/components/admin/ResourceManager";

export default async function ResourcePage({ params }: { params: Promise<{ resource: string }> }) {
  const { resource } = await params;
  if (!RESOURCES[resource]) notFound();
  return <ResourceManager resource={resource} />;
}
