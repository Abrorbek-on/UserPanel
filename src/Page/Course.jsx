import React, { useEffect, useState } from "react";
import {
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Avatar,
    IconButton,
    Tooltip,
    Menu,
    MenuItem,
    Divider,
    Box,
    Typography,
    Popover,
    Button
} from "@mui/material";
import {
    Dashboard,
    School,
    ExitToApp,
    DarkMode,
    Notifications
} from "@mui/icons-material";
import { Settings } from "lucide-react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Course() {
    const [darkMode, setDarkMode] = useState(false);
    const navigate = useNavigate();

    const [anchorElProfile, setAnchorElProfile] = useState(null);
    const menuOpen = Boolean(anchorElProfile);

    const [anchorElNotif, setAnchorElNotif] = useState(null);
    const notificationsOpen = Boolean(anchorElNotif);

    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);

    const notifications = [
        { id: 1, text: "Yangi dars yuklandi", time: "5 daqiqa oldin", img: "/avatar.png" },
        { id: 2, text: "Sizning izohingizga javob berildi", time: "20 daqiqa oldin", img: "/avatar.png" },
        { id: 3, text: "Yangi mentor qo‘shildi", time: "1 soat oldin", img: "/avatar.png" }
    ];
    const [categories, setCategories] = useState([]);
    const [active, setActive] = useState(null);
    const [courses, setCourses] = useState([]);

    useEffect(() => {
        const loadCategories = async () => {
            try {
                const res = await axios.get("https://fn3.fixoo.uz/course-category/getAll");
                setCategories([{ id: null, name: "Barcha kurslar" }, ...res.data]);
            } catch (err) {
                console.error("Categories fetch error:", err);
            }
        };
        loadCategories();
    }, []);

    useEffect(() => {
        axios.get("https://fn3.fixoo.uz/courses")
            .then(res => setCourses(res.data.data))
            .catch(err => console.error(err));
    }, []);

    const filteredCourses = active === null
        ? courses
        : courses.filter(course => course.category?.id === active);

    const handleProfileClick = (event) => setAnchorElProfile(event.currentTarget);
    const handleProfileClose = () => setAnchorElProfile(null);

    const handleNotifClick = (event) => setAnchorElNotif(event.currentTarget);
    const handleNotifClose = () => setAnchorElNotif(null);

    const handleSettingsOpen = (event) => setAnchorEl(event.currentTarget);
    const handleSettingsClose = () => setAnchorEl(null);

    return (
        <div className={`flex h-screen ${darkMode ? "bg-gray-900 text-white" : ""}`}>
            <Drawer
                variant="permanent"
                className="w-64"
                PaperProps={{
                    className: `text-white w-64 ${darkMode ? "bg-gray-900" : "bg-[#0a1930]"}`,
                }}
            >
                <div
                    className={`flex items-center justify-center py-5 border-b border-gray-700 ${darkMode ? "bg-gray-800" : "bg-white"}`}
                >
                    <img src="/assets/logo-dark.svg" alt="Logo" className="w-32" />
                </div>
                <List className={`${darkMode ? "bg-gray-800 text-white" : "bg-white text-black"} h-full`}>
                    <ListItem disablePadding>
                        <ListItemButton component={Link} to="/">
                            <ListItemIcon>
                                <Dashboard className={darkMode ? "text-white" : "text-black"} />
                            </ListItemIcon>
                            <ListItemText primary="Mening kurslarim" />
                        </ListItemButton>
                    </ListItem>



                    <ListItem disablePadding>
                        <ListItemButton component={Link} to="/course">
                            <ListItemIcon>
                                <School className={darkMode ? "text-white" : "text-black"} />
                            </ListItemIcon>
                            <ListItemText primary="Barcha kurslar" />
                        </ListItemButton>
                    </ListItem>

                    <ListItem disablePadding>
                        <ListItemButton component={Link} to="/login">
                            <ListItemIcon>
                                <ExitToApp className={darkMode ? "text-white" : "text-black"} />
                            </ListItemIcon>
                            <ListItemText primary="Chiqish" />
                        </ListItemButton>
                    </ListItem>
                </List>
            </Drawer>

            <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", px: 3, py: 2, background: darkMode ? "#1f2937" : "#f3f4f6" }}>
                    <Typography variant="h6" sx={{ fontWeight: "bold" }}></Typography>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                        <Tooltip title="Bildirishnomalar">
                            <IconButton onClick={handleNotifClick}>
                                <Notifications sx={{ color: darkMode ? "#fff" : "#000" }} />
                            </IconButton>
                        </Tooltip>
                        <Menu
                            anchorEl={anchorElNotif}
                            open={notificationsOpen}
                            onClose={handleNotifClose}
                            PaperProps={{ sx: { mt: 1.5, borderRadius: 2, width: 300, maxHeight: 300 } }}
                        >
                            {notifications.length === 0 ? (
                                <MenuItem><Typography>Bildirishnoma yo‘q</Typography></MenuItem>
                            ) : (
                                notifications.map((notif) => (
                                    <MenuItem key={notif.id} sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                                        <Avatar src={notif.img} sx={{ width: 40, height: 40 }} />
                                        <Box>
                                            <Typography variant="body2">{notif.text}</Typography>
                                            <Typography variant="caption" sx={{ color: "#666" }}>{notif.time}</Typography>
                                        </Box>
                                    </MenuItem>
                                ))
                            )}
                        </Menu>

                        <Tooltip title="Sozlamalar">
                            <IconButton onClick={handleSettingsOpen}>
                                <Settings className={darkMode ? "text-white" : "text-black"} />
                            </IconButton>
                        </Tooltip>

                        <Popover
                            open={open}
                            anchorEl={anchorEl}
                            onClose={handleSettingsClose}
                            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                            transformOrigin={{ vertical: "top", horizontal: "right" }}
                        >
                            <Box p={2} sx={{ minWidth: 180 }}>
                                <Typography variant="h6" sx={{ mb: 1 }}>Sozlamalar</Typography>
                                <Divider />
                                <MenuItem>Hammasi joyida</MenuItem>
                                <Divider />
                            </Box>
                        </Popover>

                        <Tooltip title="Dark Mode">
                            <IconButton onClick={() => setDarkMode(!darkMode)}>
                                <DarkMode sx={{ color: darkMode ? "#fff" : "#000" }} />
                            </IconButton>
                        </Tooltip>

                        <Box sx={{ display: "flex", alignItems: "center", gap: 2, cursor: "pointer" }} onClick={handleProfileClick}>
                            <Avatar alt="Mentor" src="/avatar.png" />
                            <Box>
                                <Typography sx={{ fontWeight: "medium" }}>Abrorbek Karimov</Typography>
                                <Typography variant="body2" sx={{ color: "#666" }}>Student</Typography>
                            </Box>
                        </Box>
                        <Menu
                            anchorEl={anchorElProfile}
                            open={menuOpen}
                            onClose={handleProfileClose}
                            PaperProps={{ sx: { mt: 1.5, borderRadius: 2, minWidth: 180 } }}
                        >
                            <MenuItem onClick={() => { handleProfileClose(); navigate("/profile"); }}>
                                <Typography>Mening profilim</Typography>
                            </MenuItem>
                            <Divider />
                            <MenuItem onClick={handleProfileClose}>
                                <Typography color="error">↳ Chiqish</Typography>
                            </MenuItem>
                        </Menu>
                    </Box>
                </Box>

                <strong className="text-[30px] pl-6">Kurslar</strong>

                <Box sx={{ px: 3, py: 2, borderBottom: "1px solid #ddd", display: "flex", justifyContent: "center", gap: 2, flexWrap: "wrap" }}>
                    {categories.map((cat) => (
                        <Button
                            key={cat.id ?? "all"}
                            variant={active === cat.id ? "contained" : "outlined"}
                            onClick={() => setActive(cat.id)}
                        >
                            {cat.name}
                        </Button>
                    ))}
                </Box>

                <Box sx={{ flex: 1, p: 3, overflowY: "auto" }}>
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
                        {filteredCourses.map((course) => (
                            <Box key={course.id} sx={{ width: 380, borderRadius: 2, boxShadow: 3, overflow: "hidden" }}>
                                <Box sx={{ position: "relative" }}>
                                    <img
                                        src={`https://fn3.fixoo.uz/uploads/banner/${course.banner}`}
                                        alt={course.name}
                                        style={{ width: "100%", height: "240px", objectFit: "cover" }}
                                    />
                                    <span style={{ position: "absolute", top: 12, left: 12, background: "#990", padding: "4px 10px", borderRadius: "12px", fontSize: "14px" }}>
                                        {course.category?.name}
                                    </span>
                                </Box>
                                <Box sx={{ p: 2 }}>
                                    <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
                                        <img
                                            src={course.mentor?.image ? `https://fn3.fixoo.uz/uploads/mentors/${course.mentor.image}` : "/avatar.png"}
                                            alt={course.mentor?.fullName}
                                            style={{ width: "40px", height: "40px", borderRadius: "50%" }}
                                        />
                                        <Typography sx={{ fontWeight: "600" }}>{course.mentor?.fullName}</Typography>
                                    </Box>
                                    <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1 }}>{course.name}</Typography>
                                    <Typography>Daraja: {course.level}</Typography>
                                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                        <Typography>Narxi:</Typography>
                                        <Typography sx={{ fontWeight: "bold", fontSize: "20px" }}>${course.price}</Typography>
                                    </Box>
                                </Box>
                            </Box>
                        ))}
                    </Box>

                </Box>
            </Box>
        </div>
    );
}
