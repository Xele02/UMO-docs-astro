import DateDisplay from '@components/date/DateDisplay';
import { getGameVersionData, type GameVersionCompProps } from './helpers_client';
import { getUrl } from '@components/route_helpers_client';

export const GameVersion = (props:GameVersionCompProps) =>
{
  const { version, pageData } = props;
  const {versionData} = getGameVersionData(props);
  if(!versionData)
    return <></>
  return <>[<a href={getUrl("version", version, pageData) || ""}>{version}</a>] {versionData && versionData.IBDFJIDNDJH && <DateDisplay date={versionData.IBDFJIDNDJH} />} : {versionData && versionData.IIDCFMHCPLJ}</>;
}
