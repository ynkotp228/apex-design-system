import type { Meta, StoryObj } from "@storybook/react-vite";
import { SiteHeader } from "../components/SiteHeader";

const meta = {
  title: "Sections/SiteHeader",
  component: SiteHeader,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta<typeof SiteHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const CustomBrand: Story = {
  args: { brand: "Detailing Pro", tagline: "Якість у кожній деталі", ctaLabel: "Записатися" },
};
