import { Container, Typography } from "@mui/material";
import { NotificationsPage } from "./pages/NotificationsPage";

function App() {
  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Notifications App
      </Typography>

      <Typography>
        Affordmed Campus Evaluation
      </Typography>
      <NotificationsPage />
    </Container>
  );
}

export default App;