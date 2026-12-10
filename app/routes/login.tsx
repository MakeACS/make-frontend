import { Button, Card, Divider, Skeleton, Stack, TextField } from "@mui/material";
import type { Route } from "./+types/login";

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "Make" },
        { name: "description", content: "Welcome to React Router!" },
    ];
}

export default function Login() {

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
                    <Stack sx={{ height: "100%" }}>
                        <Skeleton sx={{ width: "20em", height: "4em" }} />
                        <Skeleton sx={{ width: "20em", height: "4em" }} />
                        <Skeleton sx={{ width: "20em", height: "4em" }} />
                        <Skeleton sx={{ width: "20em", height: "4em" }} />

                    </Stack>
                </Stack>
            </Card >
        </Stack >
    );
}