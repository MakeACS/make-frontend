import { Button, Card, Divider, Skeleton, Stack, TextField } from "@mui/material";
import type { Route } from "./+types/login";
import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import { AuthProvidersDocument } from "~/types/__generated__/graphql";
import AuthProviderButton from "~/components/auth/AuthButton";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Make" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

const GET_AUTH_PROVIDERS = gql`
    query AuthProviders {
        authProviders {
            ...AuthButtonFields
        }
    }
`;

export default function Login() {

  const authProviders = useQuery(AuthProvidersDocument)

  return (
    <Stack sx={{ height: "100%", width: "100%", justifyContent: "center", alignItems: "center", flexGrow: 1 }}>
      <Card sx={{ padding: "1em" }}>
        <Stack direction={"row"} spacing={2}>
          <Stack>
            <TextField />
            <TextField />
            <Button>Login</Button>
          </Stack>
          <Divider orientation="vertical">OR</Divider>

          {
            authProviders.loading
              ? <Stack sx={{ height: "100%" }}>
                <Skeleton sx={{ width: "20em", height: "4em" }} />
                <Skeleton sx={{ width: "20em", height: "4em" }} />
                <Skeleton sx={{ width: "20em", height: "4em" }} />
                <Skeleton sx={{ width: "20em", height: "4em" }} />

              </Stack>
              : <Stack sx={{ height: "100%" }}>
                {
                  authProviders.data?.authProviders.map((provider) => (
                    <AuthProviderButton provider={provider} />
                  ))
                }
              </Stack>
          }

        </Stack>
      </Card >
    </Stack >
  );
}