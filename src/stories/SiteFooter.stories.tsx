import type { Meta, StoryObj } from "@storybook/react-vite";
import { SiteFooter } from "../components/SiteFooter";

const meta = {
  title: "Sections/SiteFooter",
  component: SiteFooter,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta<typeof SiteFooter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
