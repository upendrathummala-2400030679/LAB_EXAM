import React, { useState } from 'react';
import {
  Container,
  Grid,
  Box,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import ProjectCard from './ProjectCard';
import ImageModal from './ImageModal';
import { projectsData } from '../data/projectsData';

function Gallery() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [openModal, setOpenModal] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));

  const handleCardClick = (project) => {
    setSelectedProject(project);
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setTimeout(() => setSelectedProject(null), 300);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        py: { xs: 3, md: 6 },
      }}
    >
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: { xs: 4, md: 6 }, textAlign: 'center' }}>
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: 700,
              color: 'white',
              mb: 2,
              fontSize: { xs: '1.8rem', md: '2.5rem' },
            }}
          >
            Student Projects Gallery
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: 'rgba(255, 255, 255, 0.9)',
              fontWeight: 300,
              fontSize: { xs: '0.95rem', md: '1.1rem' },
            }}
          >
            Showcase of amazing student projects and creative work
          </Typography>
        </Box>

        {/* Gallery Grid */}
        <Grid
          container
          spacing={{ xs: 2, sm: 2.5, md: 3 }}
          sx={{
            justifyContent: 'center',
          }}
        >
          {projectsData.map((project) => (
            <Grid
              item
              xs={12}
              sm={6}
              md={4}
              lg={3}
              key={project.id}
              sx={{
                display: 'flex',
              }}
            >
              <ProjectCard
                project={project}
                onClick={() => handleCardClick(project)}
              />
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Image Modal */}
      <ImageModal
        open={openModal}
        project={selectedProject}
        onClose={handleCloseModal}
      />
    </Box>
  );
}

export default Gallery;
