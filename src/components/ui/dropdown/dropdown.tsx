import { Dropdown as DropdownPrime, type DropdownProps } from 'primereact/dropdown'; // PrimeRecat
import { Dropdown as DropdownHero, Button, Label, Autocomplete, SearchField, ListBox, EmptyState, Virtualizer, ListLayout } from '@heroui/react'; // HeroUI
import { useState } from 'react';

//export const Dropdown = (data:DropdownProps) => // PrimeReact
interface DropdownChangeEvent {
    value: any;
}
interface DropdownHeroUI {
    value?: any;
    onChange?(event: DropdownChangeEvent): void;
    options?: any[] | undefined;
    optionLabel?: string | undefined;
    filter?: boolean;
    placeholder?: string | undefined;
    className?: string | undefined;
    showClear?:boolean;
}
export const Dropdown = (data:DropdownHeroUI) => // HeroUI
//export const Dropdown = (_data:any) => // None
{
     // PrimeReact
    //return <DropdownPrime {...data} />

    // HeroUI
    // return <DropdownHero>
    //     <Button aria-label="Open" variant="secondary">
    //         {data.value ? data.value[data.optionLabel || "name"] : data.placeholder}
    //     </Button>
    //     <DropdownHero.Popover className="min-w-[256px]">
    //         <DropdownHero.Menu
    //             //selectedKeys={data.value.name}
    //             selectionMode="single"
    //             //onSelectionChange={data.onChange}
    //         >
    //             {data.options?.map(d => (
    //                 <DropdownHero.Item key={d.name} id={d.name} textValue={d[data.optionLabel || "name"]}>
    //                     <Label>{d[data.optionLabel || "name"]}</Label>
    //                 </DropdownHero.Item>
    //             ))}
    //         </DropdownHero.Menu>
    //     </DropdownHero.Popover>
    // </DropdownHero> 
    const [isLoading, setIsLoading] = useState(false);
    const customFilter = (text: string, inputValue: string) => {
        if (!inputValue) return true;
        setIsLoading(true);
        setTimeout(() => setIsLoading(false), 300);
        return text.includes(inputValue);
    };
    const nameLabel = data.optionLabel || "name";
    const getDataText = (data:any) => {
      if(typeof(data) == "object")
      {
        return data[nameLabel];
      }
      return data;
    }
    return <Autocomplete
        className="w-[256px] not-content"
        placeholder={data.placeholder}
        selectionMode='single'
        value={getDataText(data.value || "")}
        onChange={(d) => { console.log(d); data.onChange?.({value:data.options?.find((e) => getDataText(e) == d)}) }}
    >
        <Autocomplete.Trigger>
            <Autocomplete.Value />
            <Autocomplete.ClearButton />
            <Autocomplete.Indicator />
        </Autocomplete.Trigger>
        <Autocomplete.Popover>
        <Autocomplete.Filter filter={customFilter}>
          <SearchField autoFocus name="search" variant="secondary" aria-label='search'>
            <SearchField.Group>
              <SearchField.SearchIcon />
              <SearchField.Input placeholder="Search..." />
              <SearchField.ClearButton />
            </SearchField.Group>
          </SearchField>
          {/* <Virtualizer layout={ListLayout} layoutOptions={{rowHeight: 50}}> */}
          <ListBox
            renderEmptyState={() => (
              <EmptyState>{isLoading ? "Searching..." : "No version found"}</EmptyState>
            )}
          >
            {data.options?.map((version) => (
              <ListBox.Item key={getDataText(version)} id={getDataText(version)} textValue={getDataText(version)}>
                
                  {getDataText(version)}
                
                {/* <ListBox.ItemIndicator /> */}
              </ListBox.Item>
            ))}
          </ListBox>
          {/* </Virtualizer> */}
        </Autocomplete.Filter>
      </Autocomplete.Popover>
    </Autocomplete>

    // None
    //return "";
}