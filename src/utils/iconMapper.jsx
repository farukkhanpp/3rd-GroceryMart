import React from "react";
import BakeryDiningIcon from "@mui/icons-material/BakeryDining";
import KebabDiningIcon from "@mui/icons-material/KebabDining";
import LocalDrinkIcon from "@mui/icons-material/LocalDrink";
import EggIcon from "@mui/icons-material/Egg";
import GrainIcon from "@mui/icons-material/Grain";
import LunchDiningIcon from "@mui/icons-material/LunchDining";
import CookieIcon from "@mui/icons-material/Cookie";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import AgricultureIcon from "@mui/icons-material/Agriculture";
import SpaIcon from "@mui/icons-material/Spa";
import GrassIcon from "@mui/icons-material/Grass";
import AppleIcon from "@mui/icons-material/Apple";
import EmojiFoodBeverageIcon from "@mui/icons-material/EmojiFoodBeverage";
import LocalCafeIcon from "@mui/icons-material/LocalCafe";
import OilBarrelIcon from "@mui/icons-material/OilBarrel";




export const getProductIcon = (iconName, style) => {
    const iconProps = { style };
    switch (iconName) {
        case "bakery": return <BakeryDiningIcon {...iconProps} />;
        case "bread": return <KebabDiningIcon {...iconProps} />;
        case "milk": return <LocalDrinkIcon {...iconProps} />;
        case "egg": return <EggIcon {...iconProps} />;
        case "grain": return <GrainIcon {...iconProps} />;
        case "lunch": return <LunchDiningIcon {...iconProps} />;
        case "cake": return <CookieIcon {...iconProps} />;
        case "cheese": return <RestaurantIcon {...iconProps} />;
        case "agriculture": return <AgricultureIcon {...iconProps} />;
        case "broccoli": return <SpaIcon {...iconProps} />;
        case "banana": return <GrassIcon {...iconProps} />;
        case "apple": return <AppleIcon {...iconProps} />;
        case "drink": return <EmojiFoodBeverageIcon {...iconProps} />;
        case "tea": return <LocalCafeIcon {...iconProps} />;
        case "oil": return <OilBarrelIcon {...iconProps} />;
        default: return <GrassIcon {...iconProps} />;
    }
};