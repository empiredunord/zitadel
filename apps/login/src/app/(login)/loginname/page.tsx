import { CasLoginForm } from "@/components/cas-login-form";
import { DynamicTheme } from "@/components/dynamic-theme";
import { SignInWithIdp } from "@/components/sign-in-with-idp";
import { getServiceConfig } from "@/lib/server/service-url";
import { getActiveIdentityProviders, getBrandingSettings, getDefaultOrg, getLoginSettings } from "@/lib/server/zitadel";
import { Organization } from "@zitadel/proto/zitadel/org/v2/org_pb";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { headers } from "next/headers";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("loginname");
  return { title: t("title") };
}

export default async function Page(props: { searchParams: Promise<Record<string | number | symbol, string | undefined>> }) {
  const searchParams = await props.searchParams;

  const loginName = searchParams?.loginName;
  const requestId = searchParams?.requestId;
  const organization = searchParams?.organization;
  const orgDomain = searchParams?.orgDomain;

  // With an org domain suffix the login name may only be the local part (the
  // form shows the suffix separately), so put it back together for the IdP
  // login hint the same way sendLoginname does for the username form.
  const idpLoginHint = loginName && orgDomain && !loginName.includes("@") ? `${loginName}@${orgDomain}` : loginName;

  const _headers = await headers();
  const { serviceConfig } = getServiceConfig(_headers);

  let defaultOrganization;
  if (!organization) {
    const org: Organization | null = await getDefaultOrg({ serviceConfig });
    if (org) {
      defaultOrganization = org.id;
    }
  }

  const loginSettings = await getLoginSettings({ serviceConfig, organization: organization ?? defaultOrganization });

  const identityProviders = await getActiveIdentityProviders({
    serviceConfig,
    orgId: organization ?? defaultOrganization,
  }).then((resp) => {
    return resp.identityProviders;
  });

  const branding = await getBrandingSettings({ serviceConfig, organization: organization ?? defaultOrganization });

  // Come and Stay: one card with email, password and Login, as cas-fe's sign-in
  // page. External identity providers, if any are set up, are listed below it.
  return (
    <DynamicTheme branding={branding}>
      <div className="cas-form">
        {loginSettings?.allowLocalAuthentication && (
          <CasLoginForm
            loginName={loginName}
            requestId={requestId}
            organization={organization}
            defaultOrganization={defaultOrganization}
          />
        )}

        {loginSettings?.allowExternalIdp && !!identityProviders?.length && (
          <SignInWithIdp
            identityProviders={identityProviders}
            requestId={requestId}
            organization={organization}
            postErrorRedirectUrl="/loginname"
            loginHint={idpLoginHint}
            showLabel={loginSettings?.allowLocalAuthentication}
          ></SignInWithIdp>
        )}
      </div>
    </DynamicTheme>
  );
}
