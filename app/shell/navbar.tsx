import { AppBar, Button, Skeleton, Stack, Toolbar, Typography } from "@mui/material";
import { useNavigate } from "react-router";


export default function Navbar() {

    const navigate = useNavigate()

    return (
        <AppBar position="static" sx={{ height: "4.5em" }}>
            <Stack direction={"row"} sx={{ height: "100%", alignItems: "center", margin: "0 1em", justifyContent: "space-between" }}>
                <img
                    alt="Site Logo"
                    style={{ maxHeight: "60%" }}
                    src={"https://d1msoab4sbdxmc.cloudfront.net/user-uploads/1777508319336"}
                    onClick={() => navigate("/")}
                />
                <Skeleton><Typography variant="subtitle2">Dynamic Link 1</Typography></Skeleton>
                <Skeleton><Typography variant="subtitle2">Dynamic Link 1</Typography></Skeleton>
                <Skeleton><Typography variant="subtitle2">Dynamic Link 1</Typography></Skeleton>
                <Button
                    variant="contained"
                    color="secondary"
                    onClick={() => navigate("/login")}
                >
                    Login
                </Button>
            </Stack>
        </AppBar>
    )
}