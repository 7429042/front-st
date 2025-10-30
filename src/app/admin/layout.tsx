import {Box, Grid} from '@mui/material';
import {ReactNode} from 'react';

export default function AdminLayout({
                                        children,
                                    }: Readonly<{
    children: ReactNode;
}>) {
    return (
        <Grid container sx={{
            minHeight: '100dvh',
            gridTemplateRows: {xs: '1fr auto', md: '1fr'},
            gridTemplateColumns: {xs: '1fr', md: 'auto 1fr'},
            gridTemplateAreas: {
                xs: '"content" "bottomnav"',
                md: '"sidebar content"',
            },
        }}>
            <Grid>
                <Box sx={{
                    gridArea: 'sidebar',
                    display: {xs: 'none', md: 'block'},
                }}>
                    Sidebar
                </Box>
            </Grid>
            <Grid sx={{
                gridArea: 'content',
                p: {xs: 2, sm: 3},
                overflow: 'auto',
            }}>
                {children}
            </Grid>
            <Grid sx={{
                gridArea: 'bottomnav',
                display: {xs: 'block', md: 'none'},
            }}>
                MobileNav
            </Grid>

        </Grid>
    );
}
