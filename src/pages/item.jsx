import { useEffect, useState } from "react";
import axios from "axios";
import { Card, CardContent, Typography, Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Item() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then((res) => setData(res.data));
  }, []);

  return (
    <Grid container spacing={2} sx={{ p: 3 }}>
      {data.slice(0, 20).map((item) => (
        <Grid xs={12} md={4} key={item.id}>
          <Card
            onClick={() => navigate(`/item/${item.id}`)}
            sx={{ cursor: "pointer" }}
          >
            <CardContent>
              <Typography variant="h6">{item.title}</Typography>
              <Typography>{item.body}</Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}