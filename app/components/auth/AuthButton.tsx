import { gql } from "@apollo/client";
import { Button } from "@mui/material";
import { useNavigate } from "react-router";
import type { AuthButtonFieldsFragment } from "~/types/__generated__/graphql";

export const AUTH_BUTTON_FIELDS = gql`
  fragment AuthButtonFields on AuthProvider {
    Name
    ImageURL
    PluginId
  }
`;

export interface AuthProviderButtonProps {
  provider: AuthButtonFieldsFragment
}

export default function AuthProviderButton(props: AuthProviderButtonProps) {

  const navigate = useNavigate()

  const originURL = import.meta.env.VITE_ORIGIN_URL;

  return (
    <Button
      variant="contained"
      startIcon={
        <img
          src={props.provider.ImageURL}
          height={"25em"}
        />
      }
      onClick={() => window.location.assign(`${originURL}/login?plugin=${props.provider.PluginId}`)}
    >
      {props.provider.Name}
    </Button>
  )
}