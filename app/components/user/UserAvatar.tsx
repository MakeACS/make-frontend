import { Avatar } from "@mui/material";

interface UserAvatarProps {
  email: string
}

function stringToColor(str: string) {
  let hash = 0;

  let i;
  for (i = 0; i < str.length; i += 1) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }

  let color = '#';
  for (i = 0; i < 3; i += 1) {
    const value = (hash >> (i * 8)) & 0xff;
    color += `00${value.toString(16)}`.slice(-2);
  }


  return color;
}

export default function UserAvatar(props: UserAvatarProps) {
  return <Avatar
    sx={{ bgcolor: stringToColor(props.email) }}
  >
    {props.email.at(0)?.toUpperCase()}
  </Avatar>
}