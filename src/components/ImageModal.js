import React from 'react';
import {
  Dialog,
  Box,
  IconButton,
  Typography,
  Divider,
  useMediaQuery,
  useTheme,
  DialogContent,
  Chip,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { styled } from '@mui/material/styles';

const StyledDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialog-paper': {
    borderRadius: '16px',
    maxWidth: '90vw',
    [theme.breakpoints.down('md')]: {
      maxWidth: '100vw',
      height: 'auto',
    },
  },
}));

const ModalHeader = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: theme.spacing(3),
  backgroundColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: 'white',
  borderRadius: '16px 16px 0 0',
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(2),
  },
}));

const ImageContainer = styled(Box)(({ theme }) => ({
  position: 'relative',
  backgroundColor: '#f5f5f5',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  minHeight: '300px',
  padding: theme.spacing(2),
  [theme.breakpoints.down('sm')]: {
    minHeight: '250px',
    padding: theme.spacing(1),
  },
  
  '& img': {
    maxWidth: '100%',
    maxHeight: '70vh',
    objectFit: 'contain',
    borderRadius: '8px',
  },
}));

const DetailsContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(2),
  },
}));

const TagsContainer = styled(Box)({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '8px',
  marginTop: '16px',
});

function ImageModal({ open, project, onClose }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  if (!project) return null;

  return (
    <StyledDialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: '16px',
        },
      }}
    >
      {/* Header */}
      <ModalHeader>
        <Box sx={{ flex: 1 }}>
          <Typography
            variant={isMobile ? 'h6' : 'h5'}
            sx={{
              fontWeight: 700,
              mb: 0.5,
            }}
          >
            {project.title}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              opacity: 0.9,
              fontSize: isMobile ? '0.8rem' : '0.9rem',
            }}
          >
            By {project.student}
          </Typography>
        </Box>
        <IconButton
          onClick={onClose}
          sx={{
            color: 'white',
            ml: 2,
            
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
            },
          }}
        >
          <CloseIcon />
        </IconButton>
      </ModalHeader>

      {/* Image Section */}
      <ImageContainer>
        <img src={project.image} alt={project.title} />
      </ImageContainer>

      {/* Details Section */}
      <DetailsContainer>
        <Typography
          variant="subtitle2"
          sx={{
            fontWeight: 600,
            color: '#667eea',
            mb: 1,
          }}
        >
          Project Description
        </Typography>
        <Typography
          variant="body1"
          sx={{
            color: '#555',
            lineHeight: 1.7,
            mb: 2,
            fontSize: { xs: '0.95rem', md: '1rem' },
          }}
        >
          {project.description}
        </Typography>

        {project.details && (
          <>
            <Divider sx={{ my: 2 }} />
            <Typography
              variant="subtitle2"
              sx={{
                fontWeight: 600,
                color: '#667eea',
                mb: 1,
              }}
            >
              Project Details
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: '#666',
                lineHeight: 1.8,
                fontSize: { xs: '0.9rem', md: '0.95rem' },
              }}
            >
              {project.details}
            </Typography>
          </>
        )}

        <Divider sx={{ my: 2 }} />

        {/* Technologies */}
        <Typography
          variant="subtitle2"
          sx={{
            fontWeight: 600,
            color: '#667eea',
            mb: 1,
          }}
        >
          Technologies Used
        </Typography>
        <TagsContainer>
          {project.technologies.map((tech, index) => (
            <Chip
              key={index}
              label={tech}
              sx={{
                backgroundColor: '#667eea',
                color: 'white',
                fontWeight: 500,
                fontSize: { xs: '0.75rem', md: '0.8rem' },
              }}
            />
          ))}
        </TagsContainer>

        {/* Date */}
        {project.date && (
          <>
            <Divider sx={{ my: 2 }} />
            <Typography
              variant="caption"
              sx={{
                color: '#999',
                display: 'block',
              }}
            >
              Project Date: {project.date}
            </Typography>
          </>
        )}
      </DetailsContainer>
    </StyledDialog>
  );
}

export default ImageModal;
