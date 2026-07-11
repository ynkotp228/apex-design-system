import type { Meta, StoryObj } from "@storybook/react-vite";
import { SelectField } from "../components/SelectField";

const services = [
  { value: "polishing", label: "Комплексне полірування кузова" },
  { value: "ceramics", label: "Нанесення нанокераміки 9H" },
  { value: "ppf-full", label: "Антигравійна плівка (Повний захист)" },
  { value: "interior", label: "Глибока хімчистка салону" },
];

const meta = {
  title: "Components/Forms/SelectField",
  component: SelectField,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-md">
        <Story />
      </div>
    ),
  ],
  args: {
    label: "Що саме вас цікавить?",
    name: "option",
    placeholder: "Оберіть послугу з списку",
    options: services,
  },
} satisfies Meta<typeof SelectField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Preselected: Story = { args: { defaultValue: "ceramics" } };

export const WithError: Story = { args: { error: "Будь ласка, оберіть послугу зі списку." } };
