import AdminSidebarMenu from '@/widgets/adminSidebar/adminSidebarMenu/AdminSidebarMenu';
import { Box } from '@mui/material';

function AdminSidebar() {
    return (
        <Box sx={{
            hieght: '100%',
        }}>
            <AdminSidebarMenu/>
        </Box>

    );
}

export default AdminSidebar;
