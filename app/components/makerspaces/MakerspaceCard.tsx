import { gql } from "@apollo/client";
import { Card, CardContent, CardMedia, Typography } from "@mui/material";
import { MakerspaceCardFieldsFragmentDoc, type MakerspaceCardFieldsFragment } from "~/types/__generated__/graphql";

export const MAKERSPACE_CARD_FIELDS = gql`
  fragment MakerspaceCardFields on Makerspace {
    id
    name
    hidden
    subtitle
  }
`;

interface MakerspaceCardProps {
  makerspace: MakerspaceCardFieldsFragment,
}

export default function MakerspaceCard(props: MakerspaceCardProps) {

  return (
    <Card>
      <CardMedia
        component={"img"}
        src="https://emoji.slack-edge.com/T018A0NHZNY/thinkingreally/e8a315720e47b53c.gif"
        sx={{
          height: "200px",
          width: "400px"
        }}
      />
      <CardContent>
        <Typography variant="h4">{props.makerspace.name}</Typography>
        <Typography variant="h5">{props.makerspace.subtitle} [{props.makerspace.id}]</Typography>
      </CardContent>
    </Card>
  );
}