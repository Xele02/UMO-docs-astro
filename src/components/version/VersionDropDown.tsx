import { navigate } from "astro:transitions/client";
//import { Dropdown } from "primereact/dropdown";
import { Dropdown } from "@components/ui/dropdown/dropdown.tsx";

export default function VersionDropDown({versionList}:{versionList:{id:number, name:string, url:string, date:number}[]})
{
    const newList = versionList.map(c => ({
        ...c,
        name:new Date(c.date * 1000).toLocaleDateString(undefined, {dateStyle:'short'}) + " - " + c.name
    }))
    const selectedVersion = null;
    return (
    <div className="card flex justify-content-center">
        <Dropdown value={selectedVersion} onChange={(e) => navigate(e.value.url)} options={newList} optionLabel="name" filter
            placeholder="Select a Version" className="w-full md:w-14rem" />
    </div>);
}