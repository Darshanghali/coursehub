import { Card, CardActionArea, CardContent, CardMedia, Chip, Typography } from "@mui/material";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";

function CourseCard({ course }) {
  const navigate = useNavigate();
  return <Card elevation={0} sx={{ height: "100%", border: "1px solid #e5e7eb", borderRadius: 4, transition: "transform .2s, box-shadow .2s", "&:hover": { transform: "translateY(-5px)", boxShadow: "0 18px 32px rgba(15,23,42,.14)" } }}>
    <CardActionArea onClick={() => navigate(`/courses/${course._id}`)} sx={{ height: "100%", display: "flex", alignItems: "stretch", flexDirection: "column" }}>
      <CardMedia component="img" height="154" image={course.imageLink} alt={course.title} sx={{ objectFit: "cover" }} />
      <CardContent sx={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 1, flexGrow: 1, p: 2.25 }}>
        <Chip label="Course" size="small" color="secondary" variant="outlined" />
        <Typography variant="h6" fontWeight={700} sx={{ lineHeight: 1.25 }}>{course.title}</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{course.description}</Typography>
        <Typography variant="subtitle1" fontWeight={800} color="primary" sx={{ mt: "auto", pt: 1 }}>${Number(course.price).toFixed(2)}</Typography>
      </CardContent>
    </CardActionArea>
  </Card>;
}
CourseCard.propTypes = { course: PropTypes.shape({ _id: PropTypes.string.isRequired, imageLink: PropTypes.string.isRequired, title: PropTypes.string.isRequired, description: PropTypes.string.isRequired, price: PropTypes.number.isRequired }).isRequired };
export default CourseCard;
