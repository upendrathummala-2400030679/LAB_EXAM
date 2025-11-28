import React, { useState } from 'react';
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Chip,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledCard = styled(Card)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  cursor: 'pointer',
  transition: 'all 0.3s ease-in-out',
  borderRadius: '12px',
  overflow: 'hidden',
  backgroundColor: '#ffffff',
  boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
  
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 12px 30px rgba(0, 0, 0, 0.2)',
    
    '& .card-image': {
      transform: 'scale(1.05)',
    },
  },
}));

const ImageWrapper = styled(Box)({
  position: 'relative',
  overflow: 'hidden',
  height: '250px',
  
  '& .card-image': {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.3s ease-in-out',
  },
});

const TagsContainer = styled(Box)({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '8px',
  marginTop: '8px',
});

function ProjectCard({ project, onClick }) {
  const [isHovered, setIsHovered] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <StyledCard
      onClick={onClick}
      onMouseEnter={() => !isMobile && setIsHovered(true)}
      onMouseLeave={() => !isMobile && setIsHovered(false)}
      sx={{
        width: '100%',
      }}
    >
      <ImageWrapper>
        <img
          className="card-image"
          src={project.image}
          alt={project.title}
          loading="lazy"
        />
      </ImageWrapper>

      <CardContent
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          pb: 2,
        }}
      >
        <Box>
          <Typography
            variant="h6"
            component="h2"
            sx={{
              fontWeight: 600,
              mb: 1,
              color: '#333',
              fontSize: { xs: '1rem', md: '1.1rem' },
              lineHeight: 1.3,
              minHeight: { xs: '2.2rem', md: '2.4rem' },
            }}
          >
            {project.title}
          </Typography>

          <Typography
            variant="body2"
            color="textSecondary"
            sx={{
              mb: 2,
              fontSize: { xs: '0.85rem', md: '0.9rem' },
              lineHeight: 1.5,
              minHeight: '2.5rem',
            }}
          >
            {project.description}
          </Typography>
        </Box>

        <Box>
          <Typography
            variant="caption"
            sx={{
              fontWeight: 600,
              color: '#667eea',
              display: 'block',
              mb: 0.5,
            }}
          >
            Student: {project.student}
          </Typography>

          <TagsContainer>
            {project.technologies.map((tech, index) => (
              <Chip
                key={index}
                label={tech}
                size="small"
                sx={{
                  height: '24px',
                  fontSize: '0.75rem',
                  backgroundColor: '#f0f0f0',
                  color: '#667eea',
                  fontWeight: 500,
                  
                  '&:hover': {
                    backgroundColor: '#e8e8ff',
                  },
                }}
              />
            ))}
          </TagsContainer>
        </Box>
      </CardContent>
    </StyledCard>
  );
}

export default ProjectCard;
