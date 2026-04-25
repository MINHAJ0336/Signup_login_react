import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { Typography, Box } from "@mui/material";

export default function ItemDetail() {
  const { id } = useParams();
  const [item, setItem] = useState({});

  useEffect(() => {
    axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then(res => setItem(res.data));
  }, [id]);

  return (
    <Box sx={{p:5}}>
      <Typography variant="h4">{item.title}</Typography>
      <Typography sx={{mt:2}}>{item.body}</Typography>
    </Box>
  );
}