import { getSession, type AdminRole } from "@/lib/auth";

export type Permission =
  | "manage_products"
  | "manage_orders"
  | "manage_pages"
  | "manage_blog"
  | "manage_media"
  | "manage_menus"
  | "manage_homepage"
  | "manage_settings"
  | "manage_users";

const rolePermissions: Record<AdminRole, Permission[]> = {
  SUPER_ADMIN: ["manage_products", "manage_orders", "manage_pages", "manage_blog", "manage_media", "manage_menus", "manage_homepage", "manage_settings", "manage_users"],
  ADMIN: ["manage_products", "manage_orders", "manage_pages", "manage_blog", "manage_media", "manage_menus", "manage_homepage", "manage_settings", "manage_users"],
  CONTENT_MANAGER: ["manage_pages", "manage_blog", "manage_media", "manage_menus", "manage_homepage"],
  PRODUCT_MANAGER: ["manage_products", "manage_media"],
  ORDER_MANAGER: ["manage_orders", "manage_media"],
};

export async function requirePermission(permission: Permission) {
  const session = await getSession();
  if (!session || session.role === "CUSTOMER") return null;
  const role = session.role as AdminRole;
  if (rolePermissions[role]?.includes(permission)) return session;
  return null;
}
