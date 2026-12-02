"use client";

import { Eye, EyeOff, Lock } from "lucide-react";
import { useState } from "react";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";

/** Password field with a lock icon and a show/hide toggle. */
export function PasswordInput(
  props: Omit<React.ComponentProps<"input">, "type">,
) {
  const [visible, setVisible] = useState(false);

  return (
    <InputGroup className="h-10 rounded-md">
      <InputGroupAddon>
        <Lock aria-hidden="true" />
      </InputGroupAddon>
      <InputGroupInput type={visible ? "text" : "password"} {...props} />
      <InputGroupAddon align="inline-end">
        <InputGroupButton
          size="icon-xs"
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          onClick={() => setVisible((v) => !v)}
        >
          {visible ? <EyeOff /> : <Eye />}
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}
