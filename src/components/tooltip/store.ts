import type { ComponentType, FC } from "react";
import type { DOMStringMapTooltip } from './types';
import { map, atom } from 'nanostores';

export type TooltipComponentProps = {targetDataset:DOMStringMapTooltip}

export interface TooltipComponentType {
    [key:string]:FC<TooltipComponentProps>
}

export type FactoryComponent<T extends DOMStringMapTooltip> = ComponentType<T>;

class ComponentFactory {
  private map: Record<string, ComponentType<any>> = {};

  register<T extends DOMStringMapTooltip>(
    key: string,
    component: FactoryComponent<T>
  ) {
    this.map[key] = component;
  }

  get<T extends DOMStringMapTooltip>(key: string): FactoryComponent<T> | undefined {
    return this.map[key];
  }
}

export const $tv = atom(0);
export const $tooltipContext = map<Record<string, any>>({});
//export const $tooltipComponents = map<Record<string, FC<TooltipComponentProps>>>({});
export const $tooltipComponents = atom(new ComponentFactory());
export const $tooltipPageData = atom<any|undefined>();
