# Base UI Components

This directory contains base UI components for forms and layout, built with Radix UI primitives and styled with Tailwind CSS.

## Component Categories

### Form Components

#### Input Elements
- **Button** (`button.tsx`) - Customizable button with variants (default, destructive, outline, secondary, ghost, link) and sizes
- **Input** (`input.tsx`) - Text input field with focus states
- **Textarea** (`textarea.tsx`) - Multi-line text input
- **Checkbox** (`checkbox.tsx`) - Checkbox with custom styling
- **Radio Group** (`radio-group.tsx`) - Radio button group
- **Select** (`select.tsx`) - Dropdown select with search capability
- **Switch** (`switch.tsx`) - Toggle switch component

#### Form Management
- **Form** (`form.tsx`) - Form wrapper with react-hook-form integration and validation support
- **Label** (`label.tsx`) - Label component for form fields

### Layout Components

- **Card** (`card.tsx`) - Card container with header, content, and footer sections
- **Container** (`container.tsx`) - Responsive container with size variants
- **Separator** (`separator.tsx`) - Horizontal or vertical divider
- **Badge** (`badge.tsx`) - Badge/tag component with variants
- **Avatar** (`avatar.tsx`) - User avatar with image and fallback support

### Feedback Components

- **Alert** (`alert.tsx`) - Alert/notification component with variants (default, destructive, success, warning)
- **Dialog** (`dialog.tsx`) - Modal dialog component
- **Alert Dialog** (`alert-dialog.tsx`) - Confirmation dialog for destructive actions
- **Toast** (`toast.tsx`) & **Toaster** (`toaster.tsx`) - Toast notification system
- **Skeleton** (`skeleton.tsx`) - Loading placeholder

### Navigation Components

- **Tabs** (`tabs.tsx`) - Tabbed interface component
- **Dropdown Menu** (`dropdown-menu.tsx`) - Dropdown menu with items and groups
- **Popover** (`popover.tsx`) - Popover/card component

## Usage

### Importing Components

Import components individually:

```tsx
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
```

Or import multiple components from the barrel export:

```tsx
import { Button, Input, Card, CardHeader } from '@/components/ui'
```

### Example Form

```tsx
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

const formSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  content: z.string().min(10, 'Content must be at least 10 characters'),
})

export function PostForm() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      content: '',
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input placeholder="Post title" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Submit</Button>
      </form>
    </Form>
  )
}
```

## Styling

All components use:
- **Tailwind CSS** for styling
- **class-variance-authority** for component variants
- **clsx** and **tailwind-merge** for class name merging via the `cn()` utility

The design system follows LinkedIn's brand colors:
- Primary: `#0077B5` (LinkedIn Blue)
- Secondary: `#00A0DC` (Lighter Blue)
- Accent: `#057642` (Green)
- Error: `#D0021B` (Red)
- Warning: `#F6B93B` (Yellow)
- Success: `#057642` (Green)

Customize theme colors in `tailwind.config.ts`.

## Dependencies

- `@radix-ui/react-*` - Primitive UI components
- `react-hook-form` - Form state management
- `@hookform/resolvers` - Form validation resolvers
- `zod` - Schema validation
- `lucide-react` - Icon library
- `class-variance-authority` - Component variant management
- `clsx` - Conditional class names
- `tailwind-merge` - Merge Tailwind classes
- `tailwindcss-animate` - Animation utilities

## Notes

- All components are built with accessibility in mind using Radix UI primitives
- Components follow the compound component pattern where applicable
- The `cn()` utility function merges class names intelligently to avoid conflicts