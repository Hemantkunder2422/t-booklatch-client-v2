import { FeatureCode } from "@/features/auth/types";
import {
  Building2,
  Calendar,
  CalendarCheck,
  CreditCard,
  DoorOpen,
  Inbox,
  LayoutDashboard,
  LucideIcon,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  feature: FeatureCode;
};

export const Nav: { label: string; items: NavItem[] }[] = [
  {
    label: "Overview",
    items: [
      {
        href: "/",
        label: "Dashboard",
        icon: LayoutDashboard,
        feature: "DASHBOARD",
      },
      {
        href: "/bookings",
        label: "Bookings",
        icon: CalendarCheck,
        feature: "BOOKINGS",
      },
      {
        href: "/calendar",
        label: "Calendar",
        icon: Calendar,
        feature: "CALENDAR",
      },
      {
        href: "/enquiries",
        label: "Enquiries",
        icon: Inbox,
        feature: "ENQUIRY",
      },
    ],
  },
  {
    label: "Manage",
    items: [
      { href: "/venues", label: "Venues", icon: Building2, feature: "VENUES" },
      { href: "/spaces", label: "Spaces", icon: DoorOpen, feature: "SPACES" },
    ],
  },
  {
    label: "Account",
    items: [
      {
        href: "/subscription",
        label: "Subscription",
        icon: CreditCard,
        feature: "SUBSCRIPTION",
      },
    ],
  },
];
