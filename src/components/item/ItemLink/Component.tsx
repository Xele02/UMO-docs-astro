import GrowItemLink from "@components/growitem/GrowItemLink/Component";
import { type ItemLinkCompProps } from "./helpers_client";
import EmblemLink from "@components/emblem/EmblemLink/Component";
import VcItemLink from "@components/vcitem/VcItemLink/Component";
import UcItemLink from "@components/ucitem/UcItemLink/Component";
import CompoLink from "@components/compo/CompoLink/Component";
import EnergyItemLink from "@components/energyitem/EnergyItemLink/Component";
import { SceneLink } from "@components/scene/SceneLink/Component";
import SpItemLink from "@components/spitem/SpItemLink/Component";
import GachaTicketLink from "@components/gachaticket/GachaTicketLink/Component";
import { SceneItemLink } from "@components/scene/SceneItemLink/Component";
import MedalLink from "@components/medal/MedalLink/Component";
import EventItemLink from "@components/eventitem/EventItemLink/Component";
import EventTicketLink from "@components/eventticket/EventTicketLink/Component";
import EventGachaTicketLink from "@components/eventgachaticket/EventGachaTicketLink/Component";
import EpisodeItemLink from "@components/episodeitem/EpisodeItemLink/Component";
import { SnsTalkLink } from "@components/sns/SnsTalkLink";
import { CostumeLink } from "@components/costume/CostumeLink/Component";
import MvTicketLink from "@components/mvticket/MvTicketLink/Component";
import PresentItemLink from "@components/presentitem/PresentItemLink/Component";
import RaidItemLink from "@components/raiditem/RaidItemLink/Component";
    
export default function ItemLink(props:ItemLinkCompProps)
{
    const {id} = props;
    const innerId = id % 10000;
    const cat = (id - innerId) / 10000;
    const newProps = {...props, id:innerId};
    switch(cat)
    {
        case 1:
            return <VcItemLink {...newProps} />
        case 2:
            return <GachaTicketLink {...newProps} />
        case 3:
            return <UcItemLink {...newProps} />
        case 4:
            if(innerId == 0)
                return <SceneItemLink {...newProps} />
            else
                return <><SceneItemLink {...newProps} /><SceneLink {...newProps} /></>
        case 5: // costume
            return <CostumeLink {...newProps}  />
        case 7: // GrowItem
            return <GrowItemLink {...newProps} />
        case 8:
            return <EpisodeItemLink {...newProps} />
        case 9: // Emblem
            return <EmblemLink {...newProps} />
        case 10:
            return <EventItemLink {...newProps} />
        case 11:
            return <EventTicketLink {...newProps} />
        case 13:
            return <CompoLink {...newProps} />
        case 14:
            return <SnsTalkLink talkId={innerId} {...props} />
        case 15:
            return <EnergyItemLink {...newProps} />
        case 16:
            return <MvTicketLink {...newProps} />
        case 17:
            return <MedalLink {...newProps} />
        case 19:
            return <EventGachaTicketLink {...newProps} />
        case 20:
            return <PresentItemLink {...newProps} />
        case 21:
            return <SpItemLink {...newProps} />
        case 36:
            return <RaidItemLink {...newProps} />
    }
    return id.toString();
};
