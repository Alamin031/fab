import { forwardRef } from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '@/lib/utils';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'md', asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    
    return (
      <Comp
        className={cn(
          'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
          {
            // Variant styles
            'bg-primary text-primary-foreground hover:bg-primary/90 focus:ring-primary btn-hover-lift':
              variant === 'default',
            'bg-secondary text-secondary-foreground hover:bg-secondary/90 focus:ring-secondary btn-hover-lift':
              variant === 'secondary',
            'border border-input bg-background hover:bg-accent hover:text-accent-foreground focus:ring-ring':
              variant === 'outline',
            'hover:bg-accent hover:text-accent-foreground focus:ring-ring':
              variant === 'ghost',
            'bg-destructive text-destructive-foreground hover:bg-destructive/90 focus:ring-destructive btn-hover-lift':
              variant === 'destructive',
          },
          {
            // Size styles
            'h-8 px-3 text-sm': size === 'sm',
            'h-10 px-4 text-sm': size === 'md',
            'h-12 px-6 text-base': size === 'lg',
            'h-14 px-8 text-lg': size === 'xl',
          },
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';

export { Button };
