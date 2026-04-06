
export function getItemId(type:number, name:string, value:number):number
{
    switch(type)
    {
        case 0:
            if(value > 9999)
            {
                return value;
            }
            switch(name)
            {
                case "grow_item": return 70000+value;
                case "scene":return 40000+value;
                case "uc":
                case "uc_item":return 30000+value;
                case "gacha_ticket":return 20000+value;
                case "event_item":return 100000+value;
                case "epi_item":return 80000+value;
                case "costume":return 50000+value;
                case "diva_item":return 120000+value;
                case "emblem":return 90000+value;
                case "valkyrie":return 60000+value;
                case "compo":return 130000+value;
                case "sns_item":return 140000+value;
                case "energy_item":return 150000+value;
                case "event_ticket":return 110000+value;
                case "medal":return 170000+value;
                case "mv_ticket":return 160000+value;
                case "event_gacha_ticket":return 190000+value;
                case "present_item":return 200000+value;
                case "sp_item":return 210000+value;
                case "cos_item":return 220000+value;
                case "rareup_item":return 230000+value;
                case "limited_item":return 240000+value;
                case "monthly_pass":return 250000+value;
                case "deco_bg":return 260000+value;
                case "deco_obj":return 270000+value;
                case "deco_chara":return 280000+value;
                case "deco_serif":return 290000+value;
                case "deco_sp":return 300000+value;
                case "deco_poster":return 330000+value;
                case "val_item":return 310000+value;
                case "deco_set_item":return 390000+value;
                case "raid_item":
                case "event_raid_item":return 360000+value;
                case "limited_compo_item":return 420000+value;
                case "home_bg_item":return 430000+value;
            }
            break;
        case 1:
            if(value < 4000 && value >= 3001)
                return 180000+(value - 3000);
            if(value < 3000 && value >= 2001)
            {
                //if(!database.gachaTicket.DHIACJMOEBH.contains(value))
                // return 180000 + value - 1996
                return 20000+(value - 2000);
            }
            if(value == 5001)
                return 180000 + 9;
            return 10000;
        case 2:
            return value;
    }
    return -1;
}
