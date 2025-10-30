import { Menu, MenuItem, MenuList, Paper } from '@mui/material';

function AdminSidebarMenu() {
    return (
       <Paper>
           <MenuList>
               <MenuItem>
                   Повышение квалификации
               </MenuItem>
               <MenuItem>
                   Профессиональная переподготовка
               </MenuItem>
               <MenuItem>
                   Профессиональное обучение
               </MenuItem>

           </MenuList>
       </Paper>
    );
}

export default AdminSidebarMenu;
