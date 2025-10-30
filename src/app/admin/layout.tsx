import {Box} from '@mui/material';
import {ReactNode} from 'react';
import AdminSidebar from '@/entities/adminPanel/AdminSidebar';

export default function AdminLayout({
                                        children,
                                    }: Readonly<{
    children: ReactNode;
}>) {
    return (
        <Box
            sx={{
                display: 'grid',
                minHeight: '100dvh',
                gridTemplateRows: {xs: '1fr auto', md: '1fr'},
                gridTemplateColumns: {xs: '1fr', md: 'auto 1fr'},
                gridTemplateAreas: {
                    xs: '"content" "bottomnav"',
                    md: '"sidebar content"',
                },
            }}
        >
            <Box sx={{gridArea: 'sidebar', display: {xs: 'none', md: 'block'}, height: '100%', overflow: 'hidden'}}>
                <AdminSidebar/>
            </Box>
            <Box sx={{gridArea: 'content', p: {xs: 2, sm: 3}, overflow: 'auto'}}>
                {children}
            </Box>

            {/* BottomNav (только xs–sm) */}
            <Box sx={{gridArea: 'bottomnav', display: {xs: 'block', md: 'none'}}}>
                MobileNav
            </Box>
        </Box>
    );
}
