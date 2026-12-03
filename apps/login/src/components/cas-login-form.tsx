"use client";

import { sendPassword } from "@/lib/actions/password";
import { handleServerActionResponse } from "@/lib/client-utils";
import { create } from "@zitadel/client";
import { ChecksSchema } from "@zitadel/proto/zitadel/session/v2/session_service_pb";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Alert } from "./alert";
import { AutoSubmitForm } from "./auto-submit-form";
import { Button, ButtonVariants } from "./button";
import { EmailIcon, PasswordIcon } from "./cas-icons";
import { TextInput } from "./input";

type Props = {
  loginName?: string;
  requestId?: string;
  organization?: string;
  defaultOrganization?: string;
};

/**
 * Come and Stay's sign-in form (cas-fe src/pages/Auth): email and password in
 * one step, instead of upstream's login name page followed by a password page.
 *
 * sendPassword finds the user by the email (or any login name), checks the
 * password and creates the session, then continues the flow like the password
 * page does: second factor, verification, or back to the app.
 */
export function CasLoginForm({ loginName, requestId, organization, defaultOrganization }: Props) {
  const t = useTranslations("loginname");
  const router = useRouter();

  const [email, setEmail] = useState(loginName ?? "");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [samlData, setSamlData] = useState<{ url: string; fields: Record<string, string> } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await sendPassword({
        loginName: email.trim(),
        organization,
        defaultOrganization,
        checks: create(ChecksSchema, { password: { password } }),
        requestId,
      });

      handleServerActionResponse(response, router, setSamlData, setError);
      // On success the page navigates away: keep the button disabled until then.
      if (response && !("error" in response)) {
        return;
      }
    } catch {
      setError(t("cas.errors.signInFailed"));
    }

    setLoading(false);
  }

  return (
    <div className="cas-form">
      {samlData && <AutoSubmitForm url={samlData.url} fields={samlData.fields} />}
      {error && (
        <div data-testid="error">
          <Alert>{error}</Alert>
        </div>
      )}

      <form className="cas-form" onSubmit={handleSubmit}>
        <div className="cas-inputs">
          <TextInput
            icon={<EmailIcon />}
            label={t("cas.email")}
            name="email"
            type="email"
            autoComplete="username"
            autoFocus={!email}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            data-testid="username-text-input"
          />
          <TextInput
            icon={<PasswordIcon />}
            label={t("cas.password")}
            name="password"
            type="password"
            autoComplete="current-password"
            autoFocus={!!email}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            data-testid="password-text-input"
          />
        </div>

        <Button
          variant={ButtonVariants.Primary}
          type="submit"
          disabled={loading || !email.trim() || !password}
          data-testid="submit-button"
        >
          {t("cas.submit")}
        </Button>
      </form>
    </div>
  );
}
