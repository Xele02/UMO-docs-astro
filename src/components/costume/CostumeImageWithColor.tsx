import { CostumeImage } from "./CostumeImage/Component";
import type { CostumeImageCompProps } from "./CostumeImage/helpers_client";
import { costumeHasColor } from "./helpers_client";

export const CostumeImageWithColor = (props:CostumeImageCompProps) =>
{
  const hasColor = costumeHasColor(props, props.pageData);
  if(hasColor)
    return <><div style={{maxWidth:'50%', display:'inline-block'}}><CostumeImage {...props} /></div><div style={{maxWidth:'50%', display:'inline-block'}}><CostumeImage {...props} color={1} /></div></>
  return <><CostumeImage {...props} /></>
}
