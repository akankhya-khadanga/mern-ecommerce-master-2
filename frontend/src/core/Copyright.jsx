import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

export default function Copyright() {
  return (
    <Box mt={8} mb={4}>
      <Typography variant='body2' color='text.secondary' align='center'>
        {'Copyright © '}
        Ashraf Kabir{' '}
        {new Date().getFullYear()}
        {'.'}
      </Typography>
    </Box>
  );
}
