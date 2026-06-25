import { Card, CardContent, Chip, Typography } from "@mui/material";

export function NotificationCard({ notification }) {
  const getColor = (type) => {
    switch (type) {
      case "Placement":
        return "success";
      case "Result":
        return "warning";
      case "Event":
        return "info";
      default:
        return "default";
    }
  };

  return (
    <Card>
      <CardContent>
        <Typography variant="h6">
          {notification.title}
        </Typography>

        <Chip
          label={notification.type}
          color={getColor(notification.type)}
          size="small"
          sx={{ mt: 1 }}
        />

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 1 }}
        >
          {notification.createdAt}
        </Typography>
      </CardContent>
    </Card>
  );
}