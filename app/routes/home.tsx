import { gql } from "@apollo/client";
import type { Route } from "./+types/home";
import { Grid, Paper, Skeleton, Stack, TextField, Typography } from "@mui/material";
import { useQuery } from "@apollo/client/react";
import { GetMakerspacesDocument } from "~/types/__generated__/graphql";
import MakerspaceCard from "~/components/makerspaces/MakerspaceCard";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Make" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

const GET_MAKERSPACES = gql(`
  query getMakerspaces {
    makerspaces {
      ...MakerspaceCardFields
    }
  }
`);

export default function Home() {

  const makerspaces = useQuery(GetMakerspacesDocument)

  return (
    <Stack>
      <Paper square sx={{ bgcolor: "primary.light", padding: "3em", height: "max" }}>
        <Stack spacing={2} sx={{ justifyContent: "center", alignItems: "center" }}>
          <Typography variant="h2" sx={{ textAlign: "center", color: "primary.contrastText" }}>
            What can we help you find?
          </Typography>
          <TextField sx={{ bgcolor: "white", width: "80%" }} />
        </Stack>
      </Paper>
      <Stack>
        <Typography variant="h4">Makerspaces</Typography>
        <Grid container spacing={2} sx={{ justifyContent: "center", alignItems: "center" }}>
          {
            makerspaces.loading
              ? (
                <>
                  <Grid size={{ xs: 12, sm: 6, md: 3 }}><Skeleton width={"100%"} height={"300px"} /></Grid>
                  <Grid size={{ xs: 12, sm: 6, md: 3 }}><Skeleton width={"100%"} height={"300px"} /></Grid>
                  <Grid size={{ xs: 12, sm: 6, md: 3 }}><Skeleton width={"100%"} height={"300px"} /></Grid>
                </>
              )
              : (
                makerspaces.data?.makerspaces?.map((makerspace) => <MakerspaceCard makerspace={makerspace} />)
              )
          }

        </Grid>
      </Stack>
      <Stack>
        <Typography variant="h4">Announcements</Typography>
        <Grid container spacing={2} sx={{ justifyContent: "center", alignItems: "center" }}>
          <Grid size={{ xs: 12, sm: 3 }}><Skeleton width={"100%"} height={"300px"} /></Grid>
          <Grid size={{ xs: 12, sm: 3 }}><Skeleton width={"100%"} height={"300px"} /></Grid>
          <Grid size={{ xs: 12, sm: 3 }}><Skeleton width={"100%"} height={"300px"} /></Grid>
        </Grid>
      </Stack>
    </Stack>
  );
}
