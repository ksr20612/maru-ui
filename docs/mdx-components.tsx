import { ClockTimePickerBasicDemo } from '@/content/docs/react/components/clock-time-picker-basic-demo';
import { ClockTimePickerCustomPanelDemo } from '@/content/docs/react/components/clock-time-picker-custom-panel-demo';
import { ClockTimePickerHiddenPanelDemo } from '@/content/docs/react/components/clock-time-picker-hidden-panel-demo';
import { ClockTimePickerHour24Demo } from '@/content/docs/react/components/clock-time-picker-hour24-demo';
import { PickerViewBasicDemo } from '@/content/docs/react/components/picker-view-basic-demo';
import { PickerViewCustomRenderDemo } from '@/content/docs/react/components/picker-view-custom-render-demo';
import { PickerViewProgrammaticScrollDemo } from '@/content/docs/react/components/picker-view-programmatic-scroll-demo';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import * as TabsComponents from 'fumadocs-ui/components/tabs';
import type { MDXComponents } from 'mdx/types';

export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultMdxComponents,
    ...TabsComponents,
    ClockTimePickerBasicDemo,
    ClockTimePickerCustomPanelDemo,
    ClockTimePickerHiddenPanelDemo,
    ClockTimePickerHour24Demo,
    PickerViewBasicDemo,
    PickerViewCustomRenderDemo,
    PickerViewProgrammaticScrollDemo,
    ...components,
  };
}
